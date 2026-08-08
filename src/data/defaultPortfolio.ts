import { Profile, Project, SkillCategory, Experience, Education, Testimonial } from '../types';

export const defaultProfile: Profile = {
  name: "Alex Chen",
  title: "Senior Full Stack & AI Systems Engineer",
  tagline: "Building resilient distributed systems, intuitive modern Web apps, and intelligent LLM-powered workflows.",
  location: "San Francisco, CA (Open to Remote)",
  email: "alex.chen.dev@example.com",
  phone: "+1 (555) 234-5678",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://x.com",
  website: "https://alexchen.dev",
  bio: "Full Stack Engineer with 7+ years of experience crafting high-performance Web applications, scalable cloud infrastructure, and practical AI tools. Passionate about clean code, developer experience, and delightful UI/UX.",
  aboutLong: "I specialize in bridging the gap between cutting-edge AI models and production web architectures. Over the past 7 years, I've scaled SaaS products from zero to hundreds of thousands of active users, architected real-time WebSocket pipelines, and built generative AI agents that automate complex enterprise tasks.",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=500",
  availableForWork: true,
  yearsOfExperience: 7,
  projectsCompleted: 34,
  clientsSatisfied: 28,
};

export const defaultProjects: Project[] = [
  {
    id: "proj-1",
    title: "Synthflow AI Studio",
    subtitle: "Real-time Multimodal Canvas & AI Workflow Orchestrator",
    description: "An interactive node-based visual studio for chaining LLM prompts, image generation pipelines, and webhooks in real time with collaborative live presence.",
    fullDetails: "Synthflow AI Studio allows creators and engineers to visually construct complex generative workflows. Built with React, Tailwind, Canvas API, WebSocket server, and Gemini API integration. Features node auto-layout, streaming outputs, custom tool execution, and instantaneous workflow publishing.",
    category: "AI & ML",
    tags: ["React", "TypeScript", "Node.js", "Gemini API", "WebSockets", "Tailwind CSS"],
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    demoUrl: "https://example.com/synthflow",
    githubUrl: "https://github.com/example/synthflow",
    featured: true,
    metrics: ["15,000+ Active Users", "4.9/5 Rating", "99.9% Uptime"],
    architectureNotes: "Server-side Express proxy handles secure API key delegation and streaming response chunks via SSE. State synchronized across client tabs with Zustand and IndexedDB local caching.",
    keyFeatures: [
      "Visual drag-and-drop node graph editor with auto-layout engine",
      "Real-time streaming text, image, and speech generation pipeline",
      "Multi-user collaborative editing via WebSockets and CRDTs",
      "One-click deployment of canvas workflows into REST API webhooks"
    ],
    date: "2025 - Present"
  },
  {
    id: "proj-2",
    title: "Nexus Analytics Platform",
    subtitle: "High-Throughput Enterprise Metric & Telemetry Dashboard",
    description: "A lightning-fast real-time dashboard monitoring microservice telemetry, error rates, and API latencies with customizable widget grids and anomaly alerts.",
    fullDetails: "Nexus Analytics aggregates over 50,000 events per second with sub-second dashboard updates. Built for high reliability, it incorporates virtualized data tables, interactive Recharts graphs, custom alert triggers, and dark/light mode themes.",
    category: "Fullstack",
    tags: ["React 19", "Express", "D3.js", "Recharts", "Tailwind CSS", "Redis"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    demoUrl: "https://example.com/nexus",
    githubUrl: "https://github.com/example/nexus",
    featured: true,
    metrics: ["50k events/sec processed", "35% reduction in MTTR", "Used by 12 Enterprises"],
    architectureNotes: "Decoupled frontend architecture with virtualized windowing for 100k+ rows. Express backend utilizes Redis pub/sub for real-time websocket broadcasting.",
    keyFeatures: [
      "Customizable drag-and-drop dashboard widget grid",
      "Real-time log filtering and automated anomaly detection alerts",
      "Exportable PDF/CSV compliance report generator",
      "Granular role-based access control (RBAC) and team workspaces"
    ],
    date: "2024"
  },
  {
    id: "proj-3",
    title: "Aetheria Commerce",
    subtitle: "Headless E-Commerce Suite with Instant Search & AI Recommendations",
    description: "Ultra-fast Next-gen e-commerce storefront with instantaneous vector search, dynamic cart state, stripe payments, and personalized product recommendations.",
    fullDetails: "Engineered to achieve a 100/100 Google Lighthouse performance score. Aetheria features sub-100ms page transitions, optimistic cart UI updates, multi-currency support, and AI-driven cross-selling suggestions.",
    category: "Frontend",
    tags: ["React", "TypeScript", "Tailwind CSS", "Stripe API", "Framer Motion"],
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    demoUrl: "https://example.com/aetheria",
    githubUrl: "https://github.com/example/aetheria",
    featured: true,
    metrics: ["100/100 Lighthouse", "+24% Conversion Lift", "1.2s Page Load Time"],
    architectureNotes: "Client-side state optimized with micro-bundles, optimistic UI mutations, and pre-rendered static shells.",
    keyFeatures: [
      "Sub-100ms search filtering across 50,000 SKU catalog",
      "AI-powered 'Complete the Look' recommendation slider",
      "Seamless Stripe Checkout and Apple Pay / Google Pay integrations",
      "Accessible WCAG AA compliant design system"
    ],
    date: "2024"
  },
  {
    id: "proj-4",
    title: "DevPulse CLI & Web Inspector",
    subtitle: "Developer Tooling for API Debugging & Latency Profiling",
    description: "An open-source developer suite featuring a CLI tool and web-based request visualizer for inspecting HTTP headers, payload diffs, and database query timings.",
    fullDetails: "DevPulse simplifies local microservice debugging by capturing HTTP traffic and rendering clear visual diffs between environment responses. Includes mock server generation and load testing capabilities.",
    category: "Backend",
    tags: ["Node.js", "TypeScript", "Express", "WebSocket", "CLI"],
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    demoUrl: "https://example.com/devpulse",
    githubUrl: "https://github.com/example/devpulse",
    featured: false,
    metrics: ["2.4k GitHub Stars", "10k+ Monthly NPM Downloads"],
    architectureNotes: "Zero-dependency lightweight node inspector daemon with local browser dashboard UI.",
    keyFeatures: [
      "Automatic OpenAPI spec generation from live HTTP traffic",
      "Interactive payload diff viewer with syntax highlighting",
      "Simulated network throttling and latency injection tool"
    ],
    date: "2023"
  }
];

export const defaultSkillCategories: SkillCategory[] = [
  {
    name: "Frontend Engineering",
    skills: [
      { name: "React 18/19 & Next.js", level: 95, years: 7, highlight: true },
      { name: "TypeScript", level: 92, years: 6, highlight: true },
      { name: "Tailwind CSS & Design Systems", level: 95, years: 5, highlight: true },
      { name: "State Management (Zustand/Redux)", level: 90, years: 6 },
      { name: "Web Performance & Lighthouse", level: 88, years: 5 },
      { name: "Motion & UI Animations", level: 85, years: 4 }
    ]
  },
  {
    name: "Backend & Systems",
    skills: [
      { name: "Node.js & Express", level: 92, years: 7, highlight: true },
      { name: "RESTful & GraphQL APIs", level: 90, years: 6 },
      { name: "PostgreSQL & Prisma/Drizzle ORM", level: 88, years: 5, highlight: true },
      { name: "Redis Caching & PubSub", level: 85, years: 4 },
      { name: "WebSockets & Real-time Sync", level: 88, years: 5 }
    ]
  },
  {
    name: "AI & Modern Stack",
    skills: [
      { name: "Gemini API & LLM Prompting", level: 90, years: 2, highlight: true },
      { name: "RAG & Vector Databases (Pinecone/pgvector)", level: 85, years: 2 },
      { name: "Agentic AI & Tool Calling", level: 88, years: 2, highlight: true },
      { name: "Python & FastAPI", level: 80, years: 3 }
    ]
  },
  {
    name: "Cloud, DevOps & Tools",
    skills: [
      { name: "Docker & Containerization", level: 85, years: 5 },
      { name: "GCP / Cloud Run & AWS", level: 82, years: 4 },
      { name: "CI/CD (GitHub Actions)", level: 88, years: 5 },
      { name: "Git, Vite, Vitest, Jest", level: 92, years: 7 }
    ]
  }
];

export const defaultExperiences: Experience[] = [
  {
    id: "exp-1",
    role: "Lead Full Stack & AI Systems Engineer",
    company: "Vanguard Tech Labs",
    companyUrl: "https://example.com",
    location: "San Francisco, CA",
    startDate: "2023",
    endDate: "Present",
    type: "Full-time",
    highlights: [
      "Spearheaded the development of AI-powered workflow automation engines serving over 150,000 enterprise users.",
      "Architected serverless Express and Cloud Run microservices reducing API response times by 42%.",
      "Mentored a team of 8 frontend and fullstack engineers, introducing automated testing and CI/CD pipelines."
    ],
    skillsUsed: ["React", "TypeScript", "Node.js", "Gemini API", "GCP", "Tailwind CSS"]
  },
  {
    id: "exp-2",
    role: "Senior Frontend Engineer",
    company: "Pulse Analytics Inc.",
    companyUrl: "https://example.com",
    location: "San Jose, CA (Remote)",
    startDate: "2021",
    endDate: "2023",
    type: "Full-time",
    highlights: [
      "Built real-time telemetry dashboards utilizing WebSocket data streams and D3 visualization charts.",
      "Refactored legacy React codebase to TypeScript and modern functional hooks, eliminating 80% of runtime state bugs.",
      "Optimized web app bundle size by 60%, reducing initial time-to-interactive from 3.8s to 1.1s."
    ],
    skillsUsed: ["React", "TypeScript", "Recharts", "D3.js", "WebSockets", "CSS Modules"]
  },
  {
    id: "exp-3",
    role: "Full Stack Web Developer",
    company: "Hyperion Digital Agency",
    companyUrl: "https://example.com",
    location: "Austin, TX",
    startDate: "2019",
    endDate: "2021",
    type: "Full-time",
    highlights: [
      "Designed and developed 20+ custom web applications for high-growth startups and e-commerce brands.",
      "Integrated secure payment gateways (Stripe, PayPal) and headless CMS integrations (Sanity, Contentful).",
      "Collaborated directly with product managers and UX designers to craft responsive, accessible interfaces."
    ],
    skillsUsed: ["JavaScript", "React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"]
  }
];

export const defaultEducations: Education[] = [
  {
    id: "edu-1",
    degree: "B.S. in Computer Science & Software Engineering",
    institution: "University of California, Berkeley",
    year: "2015 - 2019",
    description: "Focused on Distributed Systems, Algorithms & Data Structures, Computer Graphics, and Human-Computer Interaction.",
    honors: "Dean's Honor List (Top 5%), Association for Computing Machinery (ACM) VP"
  }
];

export const defaultTestimonials: Testimonial[] = [
  {
    id: "test-1",
    authorName: "Sarah Jenkins",
    authorTitle: "VP of Product",
    authorCompany: "Vanguard Tech",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    content: "Alex is one of those rare engineers who possesses both deep technical rigor and an extraordinary eye for UI design. He delivered our core AI feature two weeks ahead of schedule and transformed our user engagement metrics overnight.",
    rating: 5,
    relationship: "Managed Alex directly"
  },
  {
    id: "test-2",
    authorName: "Marcus Vance",
    authorTitle: "Co-Founder & CTO",
    authorCompany: "Pulse Analytics",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    content: "Working with Alex was a highlight of my engineering career. His ability to break down high-level business goals into clean, modular code architectures is unmatched.",
    rating: 5,
    relationship: "Colleague & Technical Co-Lead"
  },
  {
    id: "test-3",
    authorName: "Elena Rostova",
    authorTitle: "Head of Design",
    authorCompany: "Hyperion Digital",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    content: "Alex makes designers' dreams come true. He treats design specs with exact precision while bringing creative micro-interactions and smooth animations to life.",
    rating: 5,
    relationship: "Design Partner"
  }
];
