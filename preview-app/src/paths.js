// The nine career paths, one entry each.
//
// Everything a path needs to appear on the site is here: its routes, its page
// copy, and how to fetch its graph and its document. The loaders are dynamic
// imports on purpose. The curriculum data and the long-form roadmaps are over
// a megabyte of text between them, and a reader opening the wide map should
// not download eight roadmaps they may never read. Each one arrives when its
// page is opened.
//
// `id` must equal the `id` the graph module exports: it keys saved progress
// and the personal overlay.

const ROADMAP_SUBTITLE = 'phases, priorities, resources, study approaches and projects. Companion to the curriculum graph.'

export const PATHS = [
  {
    id: 'edge-ai',
    name: 'Edge AI / Physical AI',
    short: 'Edge AI',
    graph: '/malla',
    roadmap: '/roadmap',
    loadGraph: () => import('../../edge_ai_malla_v3.js'),
    loadRoadmap: () => import('../../final_roadmap_reference.md?raw'),
    note: 'Putting perception and decision models on hardware that acts in the world: model export and optimization, edge inference, robotics, and the safety case for deploying them.',
    roadmapSubtitle: 'The complete reference document: phases, priorities, resources, costs and time allocation. Companion to the curriculum graph.',
  },
  {
    id: 'applied-ai',
    name: 'Applied AI / LLM',
    short: 'Applied AI',
    graph: '/applied-malla',
    roadmap: '/applied-roadmap',
    loadGraph: () => import('../../applied_ai_malla.js'),
    loadRoadmap: () => import('../../applied_ai_roadmap.md?raw'),
    note: 'Building products on foundation models: retrieval, agents, evaluation and serving, plus a full-stack product engineering specialization (the product engineer or full-stack AI engineer who ships a whole web product with coding agents). Its own path rather than an Edge AI track, because the spine is Python and backend services, not C++ and model export.',
    roadmapSubtitle: `The complete reference for the LLM application career: ${ROADMAP_SUBTITLE}`,
  },
  {
    id: 'data-platform',
    name: 'Data Engineering & Platforms',
    short: 'Data Engineering & Platforms',
    graph: '/data-malla',
    roadmap: '/data-roadmap',
    loadGraph: () => import('../../data_platform_malla.js'),
    loadRoadmap: () => import('../../data_platform_roadmap.md?raw'),
    note: 'Pipelines, modeling, lakehouse and streaming, data quality and governance, and the platforms analytics and ML teams build on. Split out of Edge AI, because its spine is data, not C++ and model export.',
    roadmapSubtitle: `The complete reference for the data engineering and data platform career: ${ROADMAP_SUBTITLE}`,
  },
  {
    id: 'fpga-hardware',
    name: 'FPGA & Digital Hardware',
    short: 'FPGA & Digital Hardware',
    graph: '/fpga-malla',
    roadmap: '/fpga-roadmap',
    loadGraph: () => import('../../fpga_hardware_malla.js'),
    loadRoadmap: () => import('../../fpga_hardware_roadmap.md?raw'),
    note: 'Digital design, HDL, timing closure and board bring-up. The supplier path: accelerators feed Edge AI, real-time execution feeds Control, and the converter and RF signal chain feeds the Quantum hardware track.',
    roadmapSubtitle: `The complete reference for the digital hardware career: ${ROADMAP_SUBTITLE}`,
  },
  {
    id: 'control-robotics',
    name: 'Control & Robotics',
    short: 'Control & Robotics',
    graph: '/control-malla',
    roadmap: '/control-roadmap',
    loadGraph: () => import('../../control_robotics_malla.js'),
    loadRoadmap: () => import('../../control_robotics_roadmap.md?raw'),
    note: 'The classical / model-based control discipline, sibling to the Edge AI path.',
    roadmapSubtitle: 'The complete reference for the control-systems and robotics-control career: phases, priorities, resources and projects. Companion to the curriculum graph.',
  },
  {
    id: 'ai-security',
    name: 'AI Security',
    short: 'AI Security',
    graph: '/security-malla',
    roadmap: '/security-roadmap',
    loadGraph: () => import('../../ai_security_malla.js'),
    loadRoadmap: () => import('../../ai_security_roadmap.md?raw'),
    note: 'Securing software that is increasingly written and run by models: application security, DevSecOps and the supply chain, cloud and infrastructure, and AI security and governance. The hedge that pairs with every other path, since each of them ships code that someone has to audit.',
    roadmapSubtitle: `The complete reference document: ${ROADMAP_SUBTITLE}`,
  },
  {
    id: 'quantum-ai',
    name: 'Quantum AI',
    short: 'Quantum AI',
    graph: '/quantum-malla',
    roadmap: '/quantum-roadmap',
    loadGraph: () => import('../../quantum_ai_malla.js'),
    loadRoadmap: () => import('../../quantum_ai_roadmap.md?raw'),
    note: 'Quantum mechanics and qubits, gates and SDKs, then four ways on: quantum machine learning, algorithms, error correction, and the hardware and control stack. A long-horizon bet, five to ten years or more, so the spine is the physics and mathematics that outlast any one device.',
    roadmapSubtitle: 'The complete reference document: phases, priorities, resources, costs and time allocation. Companion to the curriculum graph.',
  },
  {
    id: 'fintech',
    name: 'FinTech Engineering',
    short: 'FinTech Engineering',
    graph: '/fintech-malla',
    roadmap: '/fintech-roadmap',
    loadGraph: () => import('../../fintech_malla.js'),
    loadRoadmap: () => import('../../fintech_roadmap.md?raw'),
    note: 'Software that moves, records and polices money: ledgers, payment rails, reconciliation, regulation, market systems, credit and fraud models, and tokenized assets. The ledger sits in the spine, ahead of every specialization.',
    roadmapSubtitle: `The complete reference for the fintech engineering career: ${ROADMAP_SUBTITLE}`,
  },
  {
    id: 'ai-research',
    name: 'AI Research & ML Science',
    short: 'AI Research',
    graph: '/research-malla',
    roadmap: '/research-roadmap',
    loadGraph: () => import('../../ai_research_malla.js'),
    loadRoadmap: () => import('../../ai_research_roadmap.md?raw'),
    note: 'Producing new knowledge about models instead of products on top of them: the mathematics, training from scratch, the experimental method, and one research specialization that ends in a paper-style study. The most gated path here, and built for one GPU.',
    roadmapSubtitle: `The complete reference for the AI research career: ${ROADMAP_SUBTITLE}`,
  },
]
