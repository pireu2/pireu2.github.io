export type ProjectCategory =
  | 'Quant & Data'
  | 'Applied AI & Agents'
  | 'Full-Stack & GIS'
  | 'Graphics & Systems';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface CardAccent {
  src: string;
  variant: 'tr' | 'br' | 'metrics';
}

export interface FlagshipProject {
  id: string;
  title: string;
  category: ProjectCategory;
  badge: string;
  isHonour?: boolean;
  date: string;
  summary: string;
  metrics: string[];
  stack: string;
  featured: boolean;
  lead?: boolean;
  accent?: CardAccent;
  links: ProjectLink[];
}

export interface SupportingProject {
  id: string;
  title: string;
  category: ProjectCategory;
  date: string;
  summary: string;
  stack: string;
  links: ProjectLink[];
}

export const CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Quant & Data',
  'Applied AI & Agents',
  'Full-Stack & GIS',
  'Graphics & Systems',
] as const;

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'hrt-muniquant',
    title: 'HRT × muniQuant: Aluminium Bot & Algo Arena',
    category: 'Quant & Data',
    badge: '1st Trading · 2nd Algo · HRT × muniQuant',
    isHonour: true,
    date: 'Dec 2026',
    featured: true,
    lead: true,
    accent: { src: '/art/plates/portolan-plate.webp', variant: 'metrics' },
    summary:
      'Causal commodity trading state machine trained on 22 years of hourly aluminium bars and 45,937 news headlines, paired with a synthetic market prediction engine forecasting 10-bar market-adjusted returns via Garman–Klass volatility and Bayesian latent-state inference.',
    metrics: ['3.5236 CV Sharpe', '+9.14% ann. return', '93.8% H2 win rate'],
    stack: 'Python, NumPy, Pandas, Scikit-learn',
    links: [
      { label: 'Algo Arena', url: 'https://github.com/OnlyChuds/hrt-algo-arena' },
      { label: 'Aluminium Bot', url: 'https://github.com/OnlyChuds/aluminium-trading-bot' },
    ],
  },
  {
    id: 'chronolux',
    title: 'ChronoLux Digital Twin',
    category: 'Graphics & Systems',
    badge: 'B.Sc. Thesis · Grade 9.70',
    isHonour: true,
    date: 'Feb – Jul 2026',
    featured: true,
    accent: { src: '/art/plates/compass-rose-plate.webp', variant: 'tr' },
    summary:
      'DirectX 12 and Unity HDRP texture-space Monte Carlo path tracer simulating 8,760 hourly solar intervals to quantify cumulative Lux-Hour light damage on cultural heritage artifacts.',
    metrics: ['60 FPS DXR', '8,760 solar hrs', '−97.7% contrast stress'],
    stack: 'Unity HDRP, DirectX 12 / DXR, HLSL, C#',
    links: [{ label: 'Repository', url: 'https://github.com/pireu2/chronolux' }],
  },
  {
    id: 'takt-engine',
    title: 'Takt: Agentic Procurement Engine',
    category: 'Applied AI & Agents',
    badge: 'OpenAI × CSEE Hackathon · ERP Agents',
    date: 'Dec 2026',
    featured: true,
    accent: { src: '/art/plates/printing-press-plate.webp', variant: 'br' },
    summary:
      'Autonomous procurement agents reconciling ERP exports against multilingual delivery slips and contracts, running 18 deterministic and agentic detectors over SQLite WAL + Hybrid FTS.',
    metrics: ['18 detectors', '5 languages', 'SQLite WAL + FTS'],
    stack: 'Python, FastAPI, Gemini, Next.js',
    links: [{ label: 'Repository', url: 'https://github.com/OnlyChuds/takt-engine' }],
  },
  {
    id: 'agentic-social-honeypot',
    title: 'Agentic Social Honeypot',
    category: 'Applied AI & Agents',
    badge: '3rd Place · START Hack Munich',
    isHonour: true,
    date: 'Nov 2026',
    featured: true,
    accent: { src: '/art/plates/durer-skull-plate.webp', variant: 'tr' },
    summary:
      'Six-agent social-engineering simulation platform with 3-burst multi-provider OSINT, ComfyUI identity fabrication, Playwright QA auditing, and a live SSE Target Intelligence Monitor.',
    metrics: ['6 agents', '22 channels', 'Qwen3.8-27B · vLLM'],
    stack: 'Python, FastAPI, vLLM, Playwright',
    links: [
      { label: 'Repository', url: 'https://github.com/OnlyChuds/agentic-social-honey-pot' },
      { label: 'Video Demo', url: 'https://www.youtube.com/watch?v=31mLhBaz1e4' },
    ],
  },
  {
    id: 'buildstack',
    title: 'BuildStack',
    category: 'Applied AI & Agents',
    badge: 'Split Microservices · Hybrid RAG',
    date: 'Aug – Sep 2026',
    featured: true,
    accent: { src: '/art/plates/astrolabe-plate.webp', variant: 'tr' },
    summary:
      'AI Solution Architect for building materials combining split Node.js/FastAPI microservices, 3-tier LangGraph agents, deterministic DIN/EN calculators, and local pgvector + FastEmbed ONNX hybrid search.',
    metrics: ['~5 ms ONNX embed', '3-tier LangGraph', 'AWS EC2 + Docker'],
    stack: 'Next.js 16, FastAPI, LangGraph, pgvector',
    links: [
      { label: 'Live App', url: 'https://buildstack-delta.vercel.app' },
      { label: 'Repository', url: 'https://github.com/pireu2/buildstack' },
    ],
  },
  {
    id: 'megagis',
    title: 'Megagis — Topography & GIS',
    category: 'Full-Stack & GIS',
    badge: 'Shipped Client Platform · GIS & Cadastral',
    date: 'Nov 2025 – Dec 2026',
    featured: false,
    accent: { src: '/art/plates/blaeu-transylvania-plate.webp', variant: 'tr' },
    summary:
      'Official bilingual (RO/EN) production platform for SC MEGAGIS SRL showcasing precision cadastral engineering, GIS mapping, and green space registries.',
    metrics: ['Bilingual RO / EN', 'SMTP Lead Pipeline', 'Playwright E2E'],
    stack: 'Next.js 16, React 19, TypeScript, Tailwind v4',
    links: [
      { label: 'Live Site', url: 'https://megagis.ro' },
      { label: 'Repository', url: 'https://github.com/pireu2/megagis' },
    ],
  },
  {
    id: 'spotyfire',
    title: 'Spotyfire',
    category: 'Full-Stack & GIS',
    badge: '1st Place · Polihack v.18',
    isHonour: true,
    date: 'Dec 2025 – Mar 2026',
    featured: false,
    accent: { src: '/art/plates/portolan-plate.webp', variant: 'tr' },
    summary:
      'AI disaster response and property platform fusing Sentinel-1 SAR satellite change detection via Google Earth Engine, PostGIS parcel geometry, and automated insurance claim PDFs.',
    metrics: ['Sentinel-1 SAR', 'PostGIS', 'Auto claim PDFs'],
    stack: 'FastAPI, PostGIS, Google Earth Engine, Next.js 16',
    links: [
      { label: 'Live App', url: 'https://spotyfire-frontend.vercel.app/' },
      { label: 'Repository', url: 'https://github.com/pireu2/spotyfire' },
    ],
  },
  {
    id: 'siren-net',
    title: 'Siren-Net',
    category: 'Applied AI & Agents',
    badge: 'Local GPU Inference · Multi-Modal',
    date: 'Feb – Jun 2025',
    featured: false,
    accent: { src: '/art/plates/foundry-plate.webp', variant: 'br' },
    summary:
      'Multi-modal AI social agent platform built with a Go priority-queue scheduler multiplexing DeepSeek R1-7B via Ollama and ComfyUI/Stable Diffusion character pipelines.',
    metrics: ['< 2s GPU gen', 'Go priority queue', 'IP-Adapters'],
    stack: 'Go (Gin), React 18, Ollama, ComfyUI',
    links: [{ label: 'Repository', url: 'https://github.com/pireu2/siren-net' }],
  },
];

export const SUPPORTING_PROJECTS: SupportingProject[] = [
  {
    id: 'energy-management-system',
    title: 'Energy Management System',
    category: 'Full-Stack & GIS',
    date: 'Oct 2025 – Jan 2026',
    summary: 'Containerized microservices platform behind Nginx with auth, device, chat, WebSocket, load-balancer, and simulator services.',
    stack: 'Docker Compose, Nginx, Node.js, PostgreSQL',
    links: [
      { label: 'Live', url: 'https://energy-management-system-mu.vercel.app' },
      { label: 'Repo', url: 'https://github.com/pireu2/energy-management-system' },
    ],
  },
  {
    id: 'benchmark-app',
    title: 'BenchCraft',
    category: 'Graphics & Systems',
    date: 'Oct 2024 – Jan 2025',
    summary: 'Native Android benchmarking suite profiling single/multi-core CPU, OpenGL ES GPU rendering, RAM bandwidth, and storage I/O.',
    stack: 'Kotlin, C++ NDK, CMake, OpenGL ES',
    links: [{ label: 'Repo', url: 'https://github.com/pireu2/benchmark-app' }],
  },
  {
    id: 'opengl-project',
    title: 'OpenGL 3D Renderer',
    category: 'Graphics & Systems',
    date: 'Dec 2024 – Jan 2025',
    summary: 'Custom C++17 / GLSL 3D renderer featuring atmospheric scattering, water reflections, instanced grass, skybox, and camera tours.',
    stack: 'C++17, GLSL, GLFW, ImGui',
    links: [{ label: 'Repo', url: 'https://github.com/pireu2/opengl_project' }],
  },
  {
    id: 'rain-prediction',
    title: 'Rain Prediction (IoT + ML)',
    category: 'Quant & Data',
    date: 'Nov 2023 – Jan 2025',
    summary: 'ESP32 hardware client (BME280 + TSL2561 sensors) paired with a Flask/Keras neural predictor for 1/6/12/24h rainfall forecasts.',
    stack: 'C++ / ESP32, Python, Flask, Keras',
    links: [{ label: 'Repo', url: 'https://github.com/pireu2/rain-prediction' }],
  },
  {
    id: 'travel-guide',
    title: 'Travel Guide',
    category: 'Full-Stack & GIS',
    date: 'Jan 2026',
    summary: 'Interactive itinerary builder with drag-and-drop planning, weather forecasts, budget calculator, currency converter, and packing lists.',
    stack: 'React, TypeScript, Tailwind CSS',
    links: [{ label: 'Repo', url: 'https://github.com/pireu2/travel-guide' }],
  },
];
