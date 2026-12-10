import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { PATHS } from '../paths.js'
import { slug } from '../lib/slug.js'
import {
  PASS_PERCENT, emptyAttempt, loadAttempt, loadTest, rubricKey, saveAttempt, scoreAttempt,
} from '../lib/tests.js'

// A course test: about an hour, closed-book, taken in two passes. First the
// reader answers; then the page shows the reference answers and the reader
// marks the written ones against a rubric. Nothing is sent anywhere. The
// verdict is for the reader, which is why the written questions are
// self-marked: the honest reading of one's own answer is the exercise.

const VERDICT_TEXT = {
  pass: 'You hold the theory of this course.',
  borderline: 'Close. Restudy the concepts below, then take it again.',
  fail: 'Not yet. Go back to the study approach and the resources, then take it again.',
}

// Question text is plain except for `inline code`.
function Rich({ text }) {
  return text.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))
}

function formatClock(seconds) {
  const clamped = Math.max(0, seconds)
  const minutes = Math.floor(clamped / 60)
  return `${String(minutes).padStart(2, '0')}:${String(clamped % 60).padStart(2, '0')}`
}

// Counts down from the start time kept in the attempt, so a reload does not
// reset the clock. Running out of time changes nothing: the hour is a guide
// to how fluent the knowledge is, not a gate.
function Clock({ startedAt, minutes }) {
  const [elapsed, setElapsed] = useState(0)
  useEffect(() => {
    const tick = () => setElapsed(Math.floor((Date.now() - startedAt) / 1000))
    const timer = window.setInterval(tick, 500)
    return () => window.clearInterval(timer)
  }, [startedAt])
  const remaining = minutes * 60 - elapsed
  return (
    <span className={`test-clock ${remaining <= 0 ? 'is-over' : ''}`} role="timer">
      {remaining > 0 ? `${formatClock(remaining)} left` : 'time is up; finish when ready'}
    </span>
  )
}

function ChoiceQuestion({ index, item, choice, onChoose, marked }) {
  const answered = choice !== undefined
  return (
    <fieldset className="test-question">
      <legend>
        <span className="test-number">{index + 1}.</span> <Rich text={item.q} />
      </legend>
      <ul className="test-options">
        {item.options.map((option, i) => {
          const state = !marked ? '' : i === item.answer ? 'is-correct' : i === choice ? 'is-wrong' : ''
          return (
            <li key={i} className={state}>
              <label>
                <input
                  type="radio"
                  name={`mcq-${index}`}
                  checked={choice === i}
                  disabled={marked}
                  onChange={() => onChoose(index, i)}
                />
                <span><Rich text={option} /></span>
                {marked && i === item.answer && <em className="test-flag">correct</em>}
                {marked && i === choice && i !== item.answer && <em className="test-flag">your answer</em>}
              </label>
            </li>
          )
        })}
      </ul>
      {marked && (
        <p className="test-why">
          {!answered && <strong>Not answered. </strong>}
          <Rich text={item.why} />
        </p>
      )}
    </fieldset>
  )
}

function WrittenQuestion({ index, number, item, text, onWrite, marked, ticks, onTick }) {
  const fieldId = `open-${index}`
  return (
    <div className="test-question">
      <label className="test-prompt" htmlFor={fieldId}>
        <span className="test-number">{number}.</span> <Rich text={item.q} />
      </label>
      <textarea
        id={fieldId}
        rows={8}
        value={text ?? ''}
        readOnly={marked}
        placeholder="Write your answer. A paragraph is enough."
        onChange={(event) => onWrite(index, event.target.value)}
      />
      {marked && (
        <div className="test-reference">
          <p className="test-reference-title">Reference answer</p>
          <p><Rich text={item.reference} /></p>
          <p className="test-reference-title">Does your answer cover each point?</p>
          <ul className="test-rubric">
            {item.rubric.map((point, j) => (
              <li key={j}>
                <label>
                  <input
                    type="checkbox"
                    checked={Boolean(ticks[rubricKey(index, j)])}
                    onChange={() => onTick(index, j)}
                  />
                  <span><Rich text={point} /></span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function ScoreCard({ score }) {
  return (
    <div className={`test-score test-score-${score.verdict}`} role="status">
      <p className="test-score-line">
        <strong>{score.percent}%</strong>
        <span>{Number(score.earned.toFixed(1))} of {score.total} points; {PASS_PERCENT}% passes</span>
      </p>
      <p>{VERDICT_TEXT[score.verdict]}</p>
      {score.missed.length > 0 && (
        <>
          <p className="test-reference-title">Concepts to restudy</p>
          <ul>
            {score.missed.map(concept => <li key={concept}>{concept}</li>)}
          </ul>
        </>
      )}
    </div>
  )
}

function TestRunner({ test, path, courseId }) {
  const [attempt, setAttempt] = useState(() => loadAttempt(path.id, courseId) ?? emptyAttempt())
  const marked = attempt.phase === 'review'
  const score = useMemo(() => (marked ? scoreAttempt(test, attempt) : null), [marked, test, attempt])

  // The percentage is stored with the attempt so the roadmap can show it next
  // to the course without loading the test to recompute it.
  useEffect(() => {
    if (attempt.phase === 'intro') return
    saveAttempt(path.id, courseId, score ? { ...attempt, percent: score.percent } : attempt)
  }, [attempt, score, path.id, courseId])

  const update = (patch) => setAttempt(prev => ({ ...prev, ...patch }))
  const choose = (question, option) => setAttempt(prev => ({ ...prev, choices: { ...prev.choices, [question]: option } }))
  const write = (question, text) => setAttempt(prev => ({ ...prev, texts: { ...prev.texts, [question]: text } }))
  const tick = (question, point) => setAttempt(prev => {
    const key = rubricKey(question, point)
    return { ...prev, ticks: { ...prev.ticks, [key]: !prev.ticks[key] } }
  })
  const start = () => update({ phase: 'taking', startedAt: Date.now() })
  const finish = () => {
    update({ phase: 'review', finishedAt: Date.now() })
    window.scrollTo({ top: 0 })
  }
  const retake = () => {
    setAttempt({ ...emptyAttempt(), phase: 'taking', startedAt: Date.now() })
    window.scrollTo({ top: 0 })
  }

  const courseHref = `#${path.roadmap}?course=${slug(test.label)}`
  const questionCount = test.mcq.length + test.open.length
  const unanswered = test.mcq.filter((_, i) => attempt.choices[i] === undefined).length
    + test.open.filter((_, i) => !(attempt.texts[i] ?? '').trim()).length

  return (
    <section className="test-page" aria-labelledby="test-title">
      <h1 id="test-title" className="page-title">Test: {test.label}</h1>
      <p className="page-subtitle">
        {path.name}. <a href={courseHref}>Back to the course</a>
      </p>

      {attempt.phase === 'intro' && (
        <div className="test-intro">
          <p>
            {questionCount} questions, about {test.minutes} minutes: {test.mcq.length} multiple choice
            and {test.open.length} short written answers. It tests the theory in the
            course&apos;s study approach, not the details of any one resource.
          </p>
          <ul>
            <li>Take it closed-book, in one sitting. The clock is a guide and never locks you out.</li>
            <li>When you finish, the page shows the correct options with their reasons, and a reference answer for each written question.</li>
            <li>You mark your own written answers against a short list of points. Be strict: the result is only for you.</li>
            <li>Your answers stay in this browser. Nothing is sent anywhere.</li>
          </ul>
          <button type="button" className="test-button" onClick={start}>Start the test</button>
        </div>
      )}

      {attempt.phase !== 'intro' && (
        <>
          <div className="test-bar">
            {marked
              ? <span>Marking: {score.percent}%. Tick the points your written answers cover.</span>
              : <Clock startedAt={attempt.startedAt} minutes={test.minutes} />}
            {!marked && <span>{questionCount - unanswered}/{questionCount} answered</span>}
          </div>

          {marked && <ScoreCard score={score} />}

          <h2 className="section-title">Multiple choice</h2>
          {test.mcq.map((item, i) => (
            <ChoiceQuestion key={i} index={i} item={item} choice={attempt.choices[i]} onChoose={choose} marked={marked} />
          ))}

          <h2 className="section-title">Written answers</h2>
          {test.open.map((item, i) => (
            <WrittenQuestion
              key={i}
              index={i}
              number={test.mcq.length + i + 1}
              item={item}
              text={attempt.texts[i]}
              onWrite={write}
              marked={marked}
              ticks={attempt.ticks}
              onTick={tick}
            />
          ))}

          {marked ? (
            <>
              <ScoreCard score={score} />
              <p className="test-actions">
                <button type="button" className="test-button" onClick={retake}>Take it again</button>
                <a href={courseHref}>Back to the course</a>
              </p>
            </>
          ) : (
            <p className="test-actions">
              <button type="button" className="test-button" onClick={finish}>Finish and see the answers</button>
              {unanswered > 0 && <span className="test-note">{unanswered} still unanswered</span>}
            </p>
          )}
        </>
      )}
    </section>
  )
}

export default function TestPage() {
  const { pathId, courseId } = useParams()
  const path = PATHS.find(p => p.id === pathId)
  const [loaded, setLoaded] = useState({ key: null, test: null })
  const key = `${pathId}/${courseId}`

  useEffect(() => {
    let current = true
    loadTest(pathId, courseId).then(test => {
      if (current) setLoaded({ key, test })
    })
    return () => { current = false }
  }, [pathId, courseId, key])

  if (loaded.key !== key) return <p className="page-loading" role="status">loading</p>
  if (!path || !loaded.test) {
    return <p className="overlay-status" role="status">There is no test for that course.</p>
  }
  return <TestRunner key={key} test={loaded.test} path={path} courseId={courseId} />
}
