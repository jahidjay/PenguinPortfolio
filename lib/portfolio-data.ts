// ponytail: single typed data module instead of a CMS so new public projects are a one-object append

export const profile = {
  name: 'Jahid Ahsan',
  initials: 'JA',
  handle: 'PenguinStream',
  role: 'Gameplay Programmer & AI Engineer',
  currentBadge: 'Gameplay Programmer & AI Engineer @ Neo Dimension',
  statusText: 'Open to projects',
  tagline: 'Real-Time C++ Systems · Unreal Engine 4/5 · Local AI & LLM Tooling',
  summary:
    'Software engineer with 4+ years building real-time C++ systems, networking architecture, and interactive simulation in Unreal Engine. Proven track record in CPU/GPU profiling, modular C++ frameworks, low-latency VR interactions, and local AI developer tooling.',
  background:
    'Grounded in a Civil Engineering background in spatial design and structural optimization—now architecting high-performance 3D runtime pipelines and local AI developer tools.',
  email: 'jahidyasin2010@gmail.com',
  telegram: 'https://t.me/penguinstream',
  telegramHandle: '@penguinstream',
  github: 'https://github.com/jahidjay',
  linkedin: 'https://www.linkedin.com/in/penguinstream/',
  youtube: 'https://www.youtube.com/channel/UCuCZ43hPPIRAxShDywqYFCg',
} as const

export type AccentTone = 'ice' | 'amber'

export interface ImpactStat {
  index: string
  value: string
  label: string
  accent: AccentTone
}

export const impactStats: ImpactStat[] = [
  { index: '01', value: '04+', label: 'Years in C++ & Unreal', accent: 'ice' },
  { index: '02', value: '50+', label: 'VR & VFX Systems', accent: 'amber' },
  { index: '03', value: '25–30%', label: 'CPU/GPU & Iteration Cuts', accent: 'ice' },
  { index: '04', value: '~1B', label: 'Local Rust LLM Core', accent: 'amber' },
]

export type ProjectCategory = 'AI Engineering' | 'Unreal & Systems' | 'Tools & Web'

export const PROJECT_CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'AI Engineering',
  'Unreal & Systems',
  'Tools & Web',
] as const

export interface Project {
  id: string
  title: string
  role: string
  platform: string
  period?: string
  status: string
  statusTone: AccentTone
  featured?: boolean
  categories: ProjectCategory[]
  description: string
  technologies: string[]
  achievements: string[]
  telemetry?: string[]
  links?: {
    github?: string
    demo?: string
    video?: string
  }
}

// To add a new public project later, append one object matching the Project interface below.
// Optional links (github, demo, video) render automatically when provided.
export const projects: Project[] = [
  {
    id: 'penguin-extension',
    title: 'Penguin Extension (VS Code / Visual Studio)',
    role: 'Creator & Systems/AI Engineer',
    platform: 'VS Code · Visual Studio',
    period: 'Oct 2026 – Present',
    status: 'Active',
    statusTone: 'ice',
    featured: true,
    categories: ['AI Engineering', 'Tools & Web'],
    description:
      'Local ~1B-parameter AI code and text suggestion extension powered by a shared Rust core with zero cloud dependency.',
    technologies: [
      'Rust',
      'Local LLM Inference',
      'SQL',
      'VS Code',
      'Visual Studio',
      'Unreal Engine',
      'RAG',
    ],
    achievements: [
      'Generates text and code suggestions locally from a ~1B-parameter model with zero cloud dependency',
      'Built a shared Rust core for inference orchestration and prompt/context assembly behind thin VS Code and Visual Studio clients',
      'Indexed Unreal Engine reflected symbols (UCLASS, UPROPERTY, UFUNCTION) in a SQL database so suggestions use real project context instead of guessing',
    ],
    telemetry: [
      'CORE // Shared Rust Inference Engine',
      'INDEX // SQL Reflected UE Symbols (UCLASS/UFUNCTION)',
      'MODEL // ~1B Local LLM · Zero Cloud',
    ],
  },
  {
    id: 'celestial',
    title: 'Celestial',
    role: 'Gameplay & Networking Programmer',
    platform: 'Unreal Engine 5 · PC / VR',
    period: 'Oct 2025 – Present',
    status: 'In Development',
    statusTone: 'amber',
    featured: true,
    categories: ['Unreal & Systems'],
    description:
      'Multiplayer Unreal Engine game where robot astronauts repair a damaged Moon base after a cargo explosion.',
    technologies: [
      'Unreal Engine 5',
      'C++',
      'Networking / Replication',
      'AI Enemies',
      'Blueprints',
      'PC / VR',
    ],
    achievements: [
      'Responsible for multiplayer replication, network prediction loops, gameplay systems, AI enemies, and interactive tools',
      'Implemented level and rendering optimization strategies to keep frame rates stable across PC and VR',
    ],
    telemetry: [
      'NET // Replication & Prediction Loops',
      'AI // Enemy Behaviors & Co-op Repair Tools',
      'PERF // PC & VR Frame-Rate Optimization',
    ],
  },
  {
    id: 'sanam',
    title: 'Sanam',
    role: 'AI Systems Developer',
    platform: 'Unity · Cloud AI',
    status: 'AI Pipeline',
    statusTone: 'amber',
    categories: ['AI Engineering', 'Unreal & Systems'],
    description:
      'AI-powered game architecture generation and full-stack automation platform.',
    technologies: ['Unity', 'Claude 3.5 / 4.5', 'MongoDB', 'Firebase', 'LLM Agents'],
    achievements: [
      'Automated generation pipeline leveraging Claude models to program complete game architectures',
      'Integrated asynchronous full-stack data architecture using Firebase and MongoDB for low-latency cross-talk',
      'Delivered AI-generated frontend scripts paired with secure backend integration',
    ],
    telemetry: [
      'AGENTS // Claude 3.5/4.5 Architecture Gen',
      'DATA // Async MongoDB + Firebase',
    ],
  },
  {
    id: 'portfolio-site',
    title: 'PortfolioSite',
    role: 'Creator',
    platform: 'Web · Next.js',
    period: 'Oct 2026 – Present',
    status: 'Public',
    statusTone: 'ice',
    categories: ['Tools & Web'],
    description:
      'Technical portfolio demonstrating C++ gameplay programming, systems-oriented engineering, performance optimization, and scalable real-time interactive systems.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React'],
    achievements: [
      'Structured around systems-oriented engineering, real-time optimization metrics, and AI engineering work',
      'Single-file typed data architecture built for rapid public project updates and static export',
    ],
    telemetry: ['STACK // Next.js 16 + Tailwind v4 Static Export'],
  },
  {
    id: 'cryptex',
    title: 'Cryptex',
    role: 'Gameplay Programmer',
    platform: 'Unreal Engine · PC',
    period: '2022',
    status: 'Shipped',
    statusTone: 'ice',
    categories: ['Unreal & Systems'],
    description:
      'Time-travel narrative adventure with branching quest progression and text-parsing mechanics.',
    technologies: ['Unreal Engine', 'C++', 'Git', 'PC'],
    achievements: [
      'Engineered branching quest progression logic and custom text-parsing mechanics',
      'Implemented historical milestone tracking and string-validation systems',
    ],
    telemetry: ['SYS // Branching Quests & Custom Text Parser'],
  },
]

export interface ServiceItem {
  index: string
  title: string
  description: string
  tag: string
  accent: AccentTone
}

export const services: ServiceItem[] = [
  {
    index: '01',
    title: 'Unreal Engine C++ Systems',
    description:
      'Modular runtime architecture, core gameplay frameworks, and maintainable C++/Blueprint hybrids built for scale.',
    tag: 'UE4 / UE5 · C++',
    accent: 'ice',
  },
  {
    index: '02',
    title: 'Multiplayer & Replication',
    description:
      'Authoritative netcode, network prediction loops, state serialization, and responsive co-op/multiplayer systems.',
    tag: 'NETCODE · REPLICATION',
    accent: 'ice',
  },
  {
    index: '03',
    title: 'VR / Meta Quest & PCVR',
    description:
      'Low-latency VR interaction frameworks, 50+ optimized VFX/gameplay mechanics, and comfortable headset frame budgets.',
    tag: 'QUEST 2 · PCVR',
    accent: 'ice',
  },
  {
    index: '04',
    title: 'CPU/GPU Profiling & 60+ FPS',
    description:
      'Deep draw-call profiling, C++ tick refactoring, World Partition, HLODs, custom LODs, and texture streaming fixes.',
    tag: 'OPTIMIZATION · PROFILING',
    accent: 'ice',
  },
  {
    index: '05',
    title: 'Local AI & LLM Engineering',
    description:
      'Zero-cloud local LLM inference pipelines (~1B+ models), Rust orchestration cores, and SQL-indexed RAG context engines.',
    tag: 'RUST · LOCAL LLM · RAG',
    accent: 'amber',
  },
  {
    index: '06',
    title: 'AI Agents & Asset Pipelines',
    description:
      'Local AI/ML workflow automation for asset pipelines, prompt engineering, and faster team iteration loops.',
    tag: 'AGENTS · AUTOMATION',
    accent: 'amber',
  },
  {
    index: '07',
    title: 'Modular Frameworks & Tools',
    description:
      'Reusable cross-platform pipelines, IDE extensions (VS Code / Visual Studio), and CI/CD via GitHub & Azure DevOps.',
    tag: 'TOOLING · CI/CD',
    accent: 'ice',
  },
]

export const aboutProfile = {
  specs: [
    { label: 'FOCUS', value: 'Real-time C++, Networking, Local AI' },
    { label: 'ENGINE', value: 'Unreal Engine 4/5 (C++ · Blueprint)' },
    { label: 'AI STACK', value: 'Rust · Local LLMs · RAG · SQL Indexing' },
    { label: 'PLATFORMS', value: 'Open-World PC · Meta Quest · PCVR · Mobile' },
    { label: 'CURRENT', value: 'Neo Dimension · Saudi Arabia' },
    { label: 'BACKGROUND', value: 'Civil Engineering (Spatial & Structural)' },
  ],
  paragraphs: [
    'I’m Jahid Ahsan (PenguinStream), a Gameplay Programmer and AI Engineer with 4+ years building real-time C++ systems, networking architecture, and interactive simulations in Unreal Engine 4/5.',
    'Across studios in Saudi Arabia, Singapore, South Korea, the UK, Germany, Rome, Croatia, and Bangladesh, teams have leaned on me for modular C++ frameworks, low-latency VR interactions, and aggressive CPU/GPU profiling—cutting overhead by 25%, speeding up feature iteration by 30%, and holding 60+ FPS in dense open-world cities.',
    'Alongside game engineering, I build local-first AI developer tooling. My flagship project, Penguin Extension, pairs a shared Rust inference core with a SQL database of reflected Unreal Engine symbols (UCLASS, UPROPERTY, UFUNCTION) so a ~1B local LLM understands real project context with zero cloud dependency.',
    'My foundation in Civil Engineering shaped how I think about systems: spatial structure, load distribution, and clean optimization before complexity creeps in.',
  ],
} as const

export const marqueeSkills: string[] = [
  'Unreal Engine 5',
  'C++',
  'Rust',
  'Local LLMs',
  'Meta Quest / PCVR',
  'Networking & Replication',
  'RAG & SQL Indexing',
  'World Partition & HLODs',
  'Python',
  'Go',
  'Azure DevOps',
  'CI/CD',
]

export interface SkillCategory {
  index: string
  title: string
  summary: string
  accent: AccentTone
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    index: '01',
    title: 'Unreal Engine & Real-Time',
    summary:
      'Gameplay architecture, Blueprint/C++ hybrids, authoritative replication, and frame-rate profiling across PC, mobile, and VR.',
    accent: 'ice',
    skills: [
      'UE4/UE5',
      'C++ Gameplay',
      'Blueprints',
      'Replication',
      'World Partition',
      'HLODs',
    ],
  },
  {
    index: '02',
    title: 'AI Engineering & Local LLMs',
    summary:
      'Zero-cloud local model inference, prompt assembly, RAG symbol indexing, and agentic pipelines that accelerate production.',
    accent: 'amber',
    skills: [
      'Local LLM',
      'LLM Agents',
      'RAG',
      'Prompt Engineering',
      'Claude 3.5/4.5',
    ],
  },
  {
    index: '03',
    title: 'Programming Languages',
    summary:
      'Systems-first performance in C++ and Rust, paired with Python, Go, C#, and TypeScript for tooling and web pipelines.',
    accent: 'amber',
    skills: ['C++', 'Rust', 'Python', 'Go', 'C#', 'TypeScript'],
  },
  {
    index: '04',
    title: 'Tools, DevOps & CI/CD',
    summary:
      'Source control, automated build pipelines, and local SQL databases powering fast, repeatable team workflows.',
    accent: 'ice',
    skills: ['GitHub', 'Git', 'Azure DevOps', 'CI/CD', 'Perforce', 'SQL Indexing'],
  },
  {
    index: '05',
    title: 'Backend & Game Services',
    summary:
      'Async data stores, live-ops game backends, and internal web tooling supporting multiplayer and AI-generated titles.',
    accent: 'ice',
    skills: ['MongoDB', 'Firebase', 'PlayFab', 'Python Django'],
  },
  {
    index: '06',
    title: 'Platforms & Craft',
    summary:
      'Shipping and optimizing across open-world PC and standalone VR headsets, backed by clear technical documentation.',
    accent: 'amber',
    skills: [
      'Open-World PC',
      'Meta Quest',
      'PCVR',
      'Mobile',
      'Tech Docs',
      'Video Editing',
    ],
  },
]

export interface Experience {
  company: string
  role: string
  location: string
  period: string
  type: 'Full-Time' | 'Contract' | 'Part-Time' | 'Seasonal'
  current?: boolean
  achievements: string[]
}

export const experiences: Experience[] = [
  {
    company: 'Neo Dimension',
    role: 'Gameplay Programmer & AI Engineer',
    location: 'Saudi Arabia',
    period: 'Nov 2025 – Present',
    type: 'Full-Time',
    current: true,
    achievements: [
      'Built scalable runtime architecture, network prediction, and low-latency interaction systems.',
      'Profiled CPU/GPU cost to keep frame rates stable on Meta Quest and open-world PC.',
    ],
  },
  {
    company: 'Artzee Animation',
    role: 'Unreal Engine Game Developer',
    location: 'Singapore · Remote',
    period: 'Jul 2024 – Nov 2025',
    type: 'Full-Time',
    achievements: [
      'Built 50+ optimized VFX and VR gameplay mechanics for Quest 2 and PCVR, cutting CPU/GPU overhead by 25%.',
      'Designed a modular C++ VR interaction framework that cut feature iteration time by 30%.',
      'Used local AI agents to automate asset-pipeline steps and gameplay logic loops.',
    ],
  },
  {
    company: 'Segritude Games',
    role: 'Gameplay Programmer',
    location: 'UK · Remote',
    period: '2024',
    type: 'Contract',
    achievements: [
      'Engineered core multiplayer PC mechanics natively in C++ for performance and memory efficiency.',
      'Developed native death/respawn state-machine handling player state serialization and pawn re-possession.',
      'Implemented dynamic map marker system translating 3D world coordinates into scalable UI space.',
    ],
  },
  {
    company: 'Vinacts',
    role: 'VR Developer (Unreal Engine)',
    location: 'South Korea',
    period: '2023',
    type: 'Full-Time',
    achievements: [
      'Designed modular C++ architecture and reusable asset pipelines for mobile and VR, lowering production costs by 20%.',
      'Implemented AI behaviors optimized for low-spec hardware.',
    ],
  },
  {
    company: 'Vidbrute',
    role: 'Game Developer (Unreal Engine)',
    location: 'Germany · Remote',
    period: '2022',
    type: 'Part-Time',
    achievements: [
      'Fixed mobile and VR draw call and texture streaming bottlenecks using World Partition, HLODs, and custom LODs.',
      'Built cross-platform compatibility layers and profiling checks for mobile/VR builds.',
    ],
  },
  {
    company: 'EnglishRights',
    role: 'Gameplay Programmer & QA Engineer',
    location: 'Rome · Remote',
    period: '2022',
    type: 'Contract',
    achievements: [
      'Programmed core educational PC mechanics centered on custom text parsing and string validation.',
      'Implemented root-word language progression system and QA validation for accuracy and gameplay balance.',
    ],
  },
  {
    company: 'Illusive',
    role: 'Game Developer (Unreal Engine)',
    location: 'Dhaka · Remote',
    period: '2021',
    type: 'Seasonal',
    achievements: [
      'Optimized a dense open-world city to a stable 60+ FPS by refactoring expensive C++ tick functions and profiling draw calls.',
      'Implemented culling and LOD strategies for seamless world streaming.',
    ],
  },
  {
    company: 'SoftTech with KaleidoSoft',
    role: 'Junior Game Developer (Unreal Engine)',
    location: 'Croatia · Remote',
    period: '2020',
    type: 'Full-Time',
    achievements: [
      'Gameplay programming and scripting for an untitled third-person game in Unreal Engine.',
    ],
  },
  {
    company: 'Spider Textile',
    role: 'IT Officer',
    location: 'Bangladesh',
    period: '2020',
    type: 'Full-Time',
    achievements: [
      'Web development and internal tooling using Python Django and WordPress.',
    ],
  },
]
