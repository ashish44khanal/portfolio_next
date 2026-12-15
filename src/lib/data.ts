export interface MetricItem {
  id: string;
  value: string;
  label: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  status: "current" | "past";
  domain: string;
  summary: string;
  highlights: {
    text: string;
    metric?: string;
    featured?: boolean;
  }[];
  stack: string[];
  skillRefs: string[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
  layer: "client" | "gateway" | "worker" | "ai" | "data";
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  category: "fullstack" | "ai" | "web";
  categoryLabel: string;
  impactMetric: string;
  impactDetail: string;
  overview: string;
  problem: string;
  solution: string;
  architectureSummary: string;
  pipeline: ArchitectureNode[];
  highlights: string[];
  technologies: string[];
  skillRefs: string[];
  githubUrl: string;
  githubLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const PROFILE = {
  name: "Aashish Khanal",
  initials: "AK",
  title: "Full Stack Software Engineer",
  currentRole: "Sr. Software Engineer",
  currentCompany: "Metalogic Pvt. Ltd.",
  location: "Kathmandu, Nepal",
  phone: "+977-9867842300",
  email: "ashish24khanal@gmail.com",
  linkedin: "https://www.linkedin.com/in/aashish-khanal-44902a179",
  github: "https://github.com/ashish44khanal",
  cvPath: "/Aashish_Khanal_CV.pdf",
  yearsExperience: "5+ Years",
  headline: "Architecting Full-Stack Systems & AI Products That Scale.",
  subheadline:
    "Full Stack Software Engineer with 5+ years delivering TypeScript, React, and Next.js interfaces backed by Go, NestJS, and FastAPI microservices, RAG pipelines, and AWS.",
  summary:
    "Full Stack Software Engineer with 5+ years of experience designing and delivering end-to-end web and AI-powered solutions across travel ticketing, e-commerce, digital media, and AI platforms. Specialized in TypeScript, React, and Next.js frontends backed by NestJS, Go, FastAPI, and PostgreSQL microservices on AWS.",
  languages: [
    { name: "Nepali", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "Hindi", level: "Fluent" },
  ],
  education: [
    {
      degree: "Bachelor of Computer Information Systems",
      institution: "Pokhara University, Nepal",
      period: "2015 – 2022",
    },
    {
      degree: "+2 in Science",
      institution: "Tilottama Campus, Butwal, Nepal",
      period: "2012 – 2024",
    },
  ] satisfies EducationItem[],
  personality: {
    eyebrow: "04 // Mindset",
    headline: "High Ambitions. Low Ego.",
    bio: "Beyond architecture and production deployments, I'm a friendly, sports-minded, tech-savvy engineer—humble in how I listen, collaborative in how I build, and ambitious about the craft and impact of what we ship.",
    traits: [
      {
        title: "Low Ego & Humble",
        description:
          "Strong ideas held loosely—open to feedback, eager to learn from peers, and quick to share credit.",
      },
      {
        title: "Collaborative & Friendly",
        description:
          "Approachable teammate who enjoys mentoring, pairing, and bridging engineering with design and product.",
      },
      {
        title: "Sports-Minded",
        description:
          "Brings team-sport discipline, composure under pressure, and steady positive energy from the pitch to the codebase.",
      },
      {
        title: "Tech-Savvy & Ambitious",
        description:
          "Driven by genuine curiosity and high standards—constantly exploring AI tooling, clean systems, and sharper craft.",
      },
    ],
  },
} as const;

export const HERO_METRICS: MetricItem[] = [
  {
    id: "years",
    value: "5+ Yrs",
    label: "Full-Stack & AI Delivery",
  },
  {
    id: "traffic",
    value: "4K+ / Day",
    label: "Unique Visitors (GaadiNepal)",
  },
  {
    id: "design-system",
    value: "~70%",
    label: "UI Dev Time Saved",
  },
  {
    id: "aws-cost",
    value: "30%",
    label: "AWS Billing Reduction",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "metalogic",
    role: "Sr. Software Engineer",
    company: "Metalogic Pvt. Ltd.",
    period: "May 2026 – Present",
    location: "Nepal",
    status: "current",
    domain: "Travel Tech · FinOps · Microservices",
    summary:
      "Technical owner of backend microservices, production flight booking, payout automation, AWS cost reduction, observability, and a multi-portal design system.",
    highlights: [
      {
        text: "Built and launched a full-fledged flight booking system, live in production handling 20+ reservations daily.",
        metric: "20+ daily bookings",
        featured: true,
      },
      {
        text: "Reduced AWS billing by 30% via Amazon EventBridge UAT/dev server scheduling, AWS Lambda, and ECS Auto Scaling Groups.",
        metric: "30% AWS cut",
        featured: true,
      },
      {
        text: "Designed a shared design system & component library across portals, reducing component dev and maintenance time by almost 70%.",
        metric: "~70% faster UI",
        featured: true,
      },
      {
        text: "Took technical ownership of backend microservices architecture and delegated heavy workloads via event-driven workers.",
      },
      {
        text: "Built financial payout management automating owner and platform commissions for each ticket.",
      },
      {
        text: "Implemented a production observability stack (Grafana Loki, Prometheus, Grafana Tempo).",
      },
      {
        text: "Partnered with product design and business development to simplify UX and plan engineering delivery.",
      },
    ],
    stack: ["TypeScript", "Next.js", "Microservices", "PostgreSQL", "AWS ECS/Lambda", "Grafana"],
    skillRefs: [
      "TypeScript",
      "React.js",
      "Next.js",
      "Microservices",
      "Event-Driven Architecture",
      "PostgreSQL",
      "AWS (EC2, ECS, ECR, ALB, VPC, S3, CloudFront, Lambda, RDS, IAM, Route 53)",
      "Grafana Loki",
      "Prometheus",
      "Grafana Tempo",
      "Design Systems",
      "Component Libraries",
      "Stakeholder Management",
    ],
  },
  {
    id: "fusemachines",
    role: "Software Engineer III – Senior Software Engineer I",
    company: "Fusemachines Nepal Pvt. Ltd.",
    companyUrl: "https://fusemachines.com",
    period: "May 2023 – April 2026",
    location: "Kathmandu, Nepal",
    status: "past",
    domain: "AI Studio · RAG · Visualization",
    summary:
      "Frontend engineer on AI Studio—a unified platform for managing diverse AI engines—and internal RAG knowledge-sharing facilitator.",
    highlights: [
      {
        text: "Delivered AI Studio features end to end with React, Jest, TanStack Query & Table, Tailwind CSS, ECharts, and SSE.",
        metric: "AI Studio UI",
        featured: true,
      },
      {
        text: "Ran internal knowledge-sharing sessions on Retrieval-Augmented Generation (RAG) and built hands-on RAG projects.",
        metric: "RAG Enablement",
        featured: true,
      },
    ],
    stack: ["React.js", "Jest", "TanStack Query", "TanStack Table", "Tailwind CSS", "ECharts", "SSE"],
    skillRefs: [
      "TypeScript",
      "React.js",
      "Jest",
      "Tailwind CSS",
      "TanStack Query",
      "TanStack Table",
      "ECharts",
      "Server-Sent Events (SSE)",
      "Retrieval-Augmented Generation (RAG)",
      "LangChain",
      "Technical Mentorship",
    ],
  },
  {
    id: "coding-mountain",
    role: "Software Engineer I",
    company: "Coding Mountain",
    period: "November 2022 – April 2023",
    location: "Nepal",
    status: "past",
    domain: "Web Engineering",
    summary:
      "Collaborated with senior engineers on production web applications including SALT and MILAP.",
    highlights: [
      {
        text: "Contributed to production-ready products SALT and MILAP alongside senior engineers.",
        metric: "SALT & MILAP",
        featured: true,
      },
    ],
    stack: ["JavaScript", "TypeScript", "React.js", "HTML", "CSS"],
    skillRefs: ["JavaScript", "TypeScript", "React.js", "Code Reviews", "Agile/Scrum"],
  },
  {
    id: "vip-group",
    role: "Associate Software Engineer",
    company: "VIP Group Nepal Pvt. Ltd.",
    period: "January 2022 – November 2023",
    location: "Nepal",
    status: "past",
    domain: "EdTech · Full-Stack",
    summary:
      "Full-stack contributor across frontend and backend features for Sikkai, an e-learning platform.",
    highlights: [
      {
        text: "Built full-stack frontend and backend features for the Sikkai e-learning platform.",
        metric: "Sikkai",
        featured: true,
      },
    ],
    stack: ["JavaScript", "React.js", "Node.js", "Express.js", "PostgreSQL"],
    skillRefs: ["JavaScript", "React.js", "Node.js", "Express.js", "SQL", "PostgreSQL"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "eyaatri",
    title: "Eyaatri",
    subtitle: "Bus & Flight Booking Platform (Nepal)",
    role: "Sr. Developer & End-to-End Owner",
    category: "fullstack",
    categoryLabel: "Full-Stack & Cloud",
    impactMetric: "Go + Redis Microservices",
    impactDetail:
      "Owned product design, microservices architecture, AWS infrastructure, CI/CD, and engineering delivery.",
    overview:
      "End-to-end travel platform handling booking, organization management, dynamic fares & schedules, ticketing, and billing.",
    problem:
      "Unified multi-operator bus and flight inventory, dynamic fare rules, organizational portals, and automated billing required low-latency search paired with fault-tolerant transactional ticketing.",
    solution:
      "Architected Go microservices backed by Redis caching, PostgreSQL transactional integrity, and Next.js / React portals deployed via GitHub Actions on AWS.",
    architectureSummary:
      "Next.js client portals communicate with Go microservices backed by Redis caching and PostgreSQL relational modules across booking, organization management, fare/schedule engines, ticketing, and billing.",
    pipeline: [
      {
        id: "client",
        label: "Next.js & React Portals",
        detail: "Customer booking & operator org dashboards",
        layer: "client",
      },
      {
        id: "gateway",
        label: "Go Microservices",
        detail: "Fare, schedule, ticketing & billing domains",
        layer: "gateway",
      },
      {
        id: "cache",
        label: "Redis Cache Layer",
        detail: "Low-latency route & seat availability state",
        layer: "worker",
      },
      {
        id: "db",
        label: "PostgreSQL + AWS",
        detail: "Transactional ledger & CI/CD via GitHub Actions",
        layer: "data",
      },
    ],
    highlights: [
      "Owned end-to-end delivery from product design and system architecture through AWS deployment and team coordination.",
      "Built booking engine, organization management, fare & schedule management, ticketing, and billing modules.",
      "Automated CI/CD deployment pipelines via GitHub Actions onto AWS.",
    ],
    technologies: ["Go", "Redis", "Next.js", "PostgreSQL", "AWS", "GitHub Actions"],
    skillRefs: [
      "Go",
      "Redis",
      "Next.js",
      "React.js",
      "PostgreSQL",
      "Microservices",
      "GitHub Actions (CI/CD)",
      "AWS (EC2, ECS, ECR, ALB, VPC, S3, CloudFront, Lambda, RDS, IAM, Route 53)",
    ],
    githubUrl: "https://github.com/ashish44khanal",
    liveUrl: "https://www.eyaatri.com",
    liveLabel: "Live Site",
  },
  {
    id: "gaadinepal",
    title: "GaadiNepal",
    subtitle: "High-Traffic Platform on AWS",
    role: "CTO & Product Owner",
    category: "fullstack",
    categoryLabel: "Full-Stack & AWS",
    impactMetric: "4K+ Daily Unique Visitors",
    impactDetail:
      "Architected and deployed end-to-end on AWS, scaling to 4,000+ unique visitors every day while guiding team growth and product strategy.",
    overview:
      "Architected and deployed end-to-end on AWS serving 4,000+ daily unique visitors while steering product roadmap, business alignment, and engineering team growth.",
    problem:
      "Scaling consumer web traffic to 4,000+ daily unique visitors while keeping a small engineering team aligned across business priorities, product ownership, and feature velocity.",
    solution:
      "Owned system architecture, AWS cloud deployment, and product roadmap planning as CTO—empowering engineers with clear technical ownership to design, ship, and grow.",
    architectureSummary:
      "End-to-end AWS production architecture built for reliable high-traffic delivery (4K+ daily unique visitors), paired with structured business-engineering planning and delegated feature architecture.",
    pipeline: [
      {
        id: "product",
        label: "Product & Business Plan",
        detail: "Roadmapping features aligned with business and user growth",
        layer: "client",
      },
      {
        id: "arch",
        label: "System Architecture",
        detail: "End-to-end architectural design & modular feature ownership",
        layer: "gateway",
      },
      {
        id: "aws",
        label: "AWS Deployment",
        detail: "Production cloud infrastructure serving 4K+ unique visitors daily",
        layer: "data",
      },
      {
        id: "team",
        label: "Engineering Mentorship",
        detail: "Guiding progress, motivation, and autonomous feature architecture",
        layer: "worker",
      },
    ],
    highlights: [
      "Working as CTO & Product Owner to drive system architecture, design, and combined business/development planning.",
      "Architected and deployed the entire platform on AWS, serving 4,000+ unique visitors every day.",
      "Mentoring a small engineering team—tracking growth, sustaining motivation, and granting ownership to architect new features.",
    ],
    technologies: ["AWS", "System Architecture", "Product Ownership", "Team Mentorship"],
    skillRefs: [
      "AWS (EC2, ECS, ECR, ALB, VPC, S3, CloudFront, Lambda, RDS, IAM, Route 53)",
      "Technical Mentorship",
      "Stakeholder Management",
      "Cross-functional Collaboration",
      "Agile/Scrum",
    ],
    githubUrl: "https://github.com/ashish44khanal",
    liveUrl: "https://gaadinepal.com",
    liveLabel: "Live Site",
  },
  {
    id: "time-magazine",
    title: "Time Magazine",
    subtitle: "Digital Publishing Platform",
    role: "Frontend Architect & GraphQL Integrator",
    category: "web",
    categoryLabel: "Digital Media",
    impactMetric: "Next.js 14 + Parse.ly AI",
    impactDetail:
      "Revamped customer-facing app with Next.js 14 & GraphQL and independently architected Parse.ly recommendations.",
    overview:
      "High-scale publishing platform built with Next.js 14, GraphQL, Apollo Client, WordPress VIP, and Parse.ly personalized discovery.",
    problem:
      "High-traffic editorial publishing requires instant rendering, seamless CMS editorial workflows, and personalized discovery without degrading core web vitals.",
    solution:
      "Revamped the customer-facing Next.js 14 + GraphQL (Apollo Client) experience, published WordPress VIP collections, and independently architected user-specific Parse.ly recommendations.",
    architectureSummary:
      "WordPress VIP editorial content flows through GraphQL & Apollo Client into a revamped Next.js 14 frontend enriched by an independently architected Parse.ly AI recommendation engine.",
    pipeline: [
      {
        id: "cms",
        label: "WordPress VIP",
        detail: "Editorial collections & headless content publishing",
        layer: "data",
      },
      {
        id: "graphql",
        label: "GraphQL + Apollo Client",
        detail: "Typed schema querying & normalized client cache",
        layer: "gateway",
      },
      {
        id: "nextjs",
        label: "Next.js 14 App",
        detail: "Revamped high-performance reader experience",
        layer: "client",
      },
      {
        id: "parsely",
        label: "Parse.ly AI Engine",
        detail: "Independently architected user-specific recommendations",
        layer: "ai",
      },
    ],
    highlights: [
      "Revamped the customer-facing publishing application using Next.js 14 and GraphQL with Apollo Client.",
      "Independently architected and implemented the AI-driven article recommendation system with Parse.ly.",
      "Delivered new editorial collections powered by WordPress VIP.",
    ],
    technologies: ["Next.js 14", "GraphQL", "Apollo Client", "WordPress VIP", "Parse.ly"],
    skillRefs: ["TypeScript", "Next.js", "React.js", "GraphQL"],
    githubUrl: "https://github.com/ashish44khanal",
    liveUrl: "https://time.com",
    liveLabel: "Live Site",
  },
  {
    id: "sellish",
    title: "Sellish",
    subtitle: "AI-Powered Product Listing Mobile App",
    role: "Sr. Backend & ML Engineer",
    category: "ai",
    categoryLabel: "AI / ML Backend",
    impactMetric: "Gemini 2.5 Flash + SSE",
    impactDetail:
      "Extracts image metadata with Gemini 2.5 Flash, benchmarks pricing via SerpAPI, and publishes to eBay & Amazon.",
    overview:
      "FastAPI & LangChain ML pipeline extracting product specs from photos, pricing via SerpAPI, and streaming real-time SSE status.",
    problem:
      "Creating accurate marketplace listings manually from product photos—including pricing research and multi-channel publishing—creates heavy friction for sellers.",
    solution:
      "Built a FastAPI + LangChain + Pydantic pipeline using Gemini 2.5 Flash for vision extraction, Google SERP API for competitive pricing, RabbitMQ queues, AWS S3, and SSE live updates.",
    architectureSummary:
      "Media uploads land in AWS S3 and trigger FastAPI/RabbitMQ pipelines where Gemini 2.5 Flash + LangChain/Pydantic extract structured specs, SerpAPI benchmarks pricing, and SSE streams live status before publishing to eBay & Amazon.",
    pipeline: [
      {
        id: "upload",
        label: "AWS S3 + FastAPI",
        detail: "Product image ingestion & schema validation",
        layer: "client",
      },
      {
        id: "vision",
        label: "Gemini 2.5 Flash + LangChain",
        detail: "Multimodal image extraction into strict Pydantic models",
        layer: "ai",
      },
      {
        id: "pricing",
        label: "SerpAPI + RabbitMQ",
        detail: "Async competitive pricing & marketplace task workers",
        layer: "worker",
      },
      {
        id: "publish",
        label: "SSE Stream → eBay & Amazon",
        detail: "Real-time mobile progress updates & multi-channel publishing",
        layer: "data",
      },
    ],
    highlights: [
      "Used Gemini 2.5 Flash with LangChain and Pydantic schemas for reliable structured extraction from photos.",
      "Integrated Google SERP API (SerpAPI) to compute competitive marketplace pricing automatically.",
      "Streamed live pipeline progress via SSE while orchestrating RabbitMQ workers for eBay & Amazon publishing.",
    ],
    technologies: ["FastAPI", "LangChain", "Gemini 2.5 Flash", "RabbitMQ", "SSE", "AWS S3"],
    skillRefs: [
      "Python",
      "FastAPI",
      "LangChain",
      "Pydantic",
      "LLM Integration (Gemini)",
      "RabbitMQ",
      "Server-Sent Events (SSE)",
      "AWS (EC2, ECS, ECR, ALB, VPC, S3, CloudFront, Lambda, RDS, IAM, Route 53)",
    ],
    githubUrl: "https://github.com/ashish44khanal",
    liveUrl: "https://sellish.ai",
    liveLabel: "Live Site",
  },
  {
    id: "ai-studio",
    title: "AI Studio",
    subtitle: "Unified AI Engine Management Platform",
    role: "Frontend Developer",
    category: "ai",
    categoryLabel: "AI Platform",
    impactMetric: "Enterprise AI Studio",
    impactDetail:
      "Developed, tested, and delivered core frontend capabilities for integrating and managing diverse AI engines at Fusemachines.",
    overview:
      "Collaborated within the Frontend team to build and scale AI Studio—a unified platform for integrating and managing diverse AI engines.",
    problem:
      "Integrating, configuring, and monitoring diverse AI engines in a single enterprise interface demanded responsive data grids, real-time streaming telemetry, and reliable test coverage.",
    solution:
      "Developed, tested, and shipped core frontend modules using React, TanStack Query, TanStack Table, Tailwind CSS, ECharts, SSE streaming, and Jest.",
    architectureSummary:
      "React & Tailwind CSS modules coordinate server state with TanStack Query, render high-density tables and ECharts telemetry, stream live engine status via SSE, and verify quality with Jest.",
    pipeline: [
      {
        id: "ui",
        label: "React + Tailwind CSS",
        detail: "Core workspace views for managing diverse AI engines",
        layer: "client",
      },
      {
        id: "state",
        label: "TanStack Query & Table",
        detail: "Server-state caching and structured engine/dataset grids",
        layer: "gateway",
      },
      {
        id: "stream",
        label: "ECharts + SSE",
        detail: "Real-time server-sent telemetry and interactive charts",
        layer: "ai",
      },
      {
        id: "qa",
        label: "Jest Test Suite",
        detail: "Automated testing for core frontend features",
        layer: "worker",
      },
    ],
    highlights: [
      "Collaborated within the Frontend development team to build and scale AI Studio across diverse AI engines.",
      "Served as Frontend Developer responsible for developing, testing, and delivering core platform features.",
      "Built reliable UI workflows with React, Jest, TanStack Query, TanStack Table, Tailwind CSS, ECharts, and SSE.",
    ],
    technologies: [
      "React",
      "Jest",
      "TanStack Query",
      "TanStack Table",
      "Tailwind CSS",
      "ECharts",
      "SSE",
    ],
    skillRefs: [
      "React.js",
      "TypeScript",
      "Jest",
      "TanStack Query",
      "TanStack Table",
      "Tailwind CSS",
      "ECharts",
      "Server-Sent Events (SSE)",
    ],
    githubUrl: "https://github.com/ashish44khanal",
    liveUrl: "https://fusemachines.com/ai-products/ai-studio/",
    liveLabel: "Platform Details",
  },
  {
    id: "upwork-scraper",
    title: "Upwork Scraper",
    subtitle: "Open-Source Job Scraper & Chrome Extension",
    role: "Creator & Open-Source Author",
    category: "ai",
    categoryLabel: "Open Source · AI",
    impactMetric: "1,000+ Jobs / Day",
    impactDetail:
      "Fully open-source system scraping 1,000+ Upwork jobs daily via Nodriver CDP automation, FastAPI, Gemini extraction, and a React Manifest V3 Chrome extension.",
    overview:
      "Open-source scraper extracting 1,000+ Upwork jobs daily—combining a React + Vite Manifest V3 Chrome extension with a Dockerized FastAPI, Nodriver CDP, and Gemini extraction API.",
    problem:
      "Collecting 1,000+ structured Upwork jobs daily requires authenticated login automation, Cloudflare handling, GraphQL/DOM multi-page pagination, and clean HTML-to-JSON extraction.",
    solution:
      "Architected an open-source monorepo with extension_react (React 19, TypeScript, Tailwind CSS v4 Manifest V3 extension) and scraper_api (Dockerized FastAPI, Nodriver CDP network interception, and Gemini + Pydantic parsing).",
    architectureSummary:
      "The Manifest V3 React extension extracts/minifies DOM context while scraper_api orchestrates humanized Nodriver login, intercepts userJobSearch GraphQL paging (with DOM fallback), cleans modal HTML, and runs Gemini extraction into Pydantic schemas.",
    pipeline: [
      {
        id: "extension",
        label: "MV3 Chrome Extension",
        detail: "React 19, TypeScript, Vite & Tailwind v4 popup + DOM minifier",
        layer: "client",
      },
      {
        id: "api",
        label: "FastAPI + Docker API",
        detail: "POST /api/v1/scrape/upwork endpoint with Pydantic schemas",
        layer: "gateway",
      },
      {
        id: "cdp",
        label: "Nodriver CDP Engine",
        detail: "Humanized login, Cloudflare wait & GraphQL userJobSearch paging",
        layer: "worker",
      },
      {
        id: "gemini",
        label: "Gemini + Pydantic",
        detail: "Cleans job modal HTML & extracts 1,000+ structured jobs daily",
        layer: "ai",
      },
    ],
    highlights: [
      "Scrapes 1,000+ Upwork jobs daily with Nodriver CDP network interception (userJobSearch GraphQL pagination + DOM fallback) and humanized login automation.",
      "Combines a React 19 + TypeScript + Tailwind CSS v4 Manifest V3 Chrome extension (extension_react) with a Dockerized FastAPI backend (scraper_api).",
      "Cleans job tile modal HTML server-side and parses structured job details into Pydantic schemas via Google Gemini.",
    ],
    technologies: [
      "FastAPI",
      "Nodriver (CDP)",
      "Gemini",
      "Pydantic",
      "React",
      "Chrome Extension (MV3)",
      "Docker",
    ],
    skillRefs: [
      "Python",
      "FastAPI",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Pydantic",
      "LLM Integration (Gemini)",
      "Docker",
      "GraphQL",
      "Vite",
    ],
    githubUrl: "https://github.com/ashish44khanal/upwork_scraper_extension",
    githubLabel: "GitHub Repo",
  },
  {
    id: "ecomm-scraper",
    title: "E-Comm Scraper",
    subtitle: "High-Performance Data Extraction Engine",
    role: "Sr. Engineer & Systems Architect",
    category: "ai",
    categoryLabel: "AI & Data Pipelines",
    impactMetric: "800+ Records / <4h",
    impactDetail:
      "Processes authenticated marketplace data across Amazon, Wayfair, and Upwork with OTP & anti-bot resilience.",
    overview:
      "Distributed Redis Streams pipeline with LLM dynamic parsing, OTP automation, residential proxies, and anti-bot mitigation.",
    problem:
      "Extracting structured records behind authenticated, bot-protected marketplaces (Amazon, Wayfair, Upwork) breaks brittle CSS selectors and fails under rate limits or OTP challenges.",
    solution:
      "Designed an event-driven Redis Streams microservice pipeline combining nodriver, rnet, residential proxies, fingerprint rotation, OTP automation, and dynamic LLM parsing.",
    architectureSummary:
      "Redis Streams coordinates distributed extraction workers equipped with anti-bot transport, residential proxies, and OTP automation, feeding payloads into dynamic LLM parsers.",
    pipeline: [
      {
        id: "session",
        label: "Auth & OTP Automation",
        detail: "Session management, residential proxies & fingerprint control",
        layer: "client",
      },
      {
        id: "extract",
        label: "nodriver & rnet Workers",
        detail: "Resilient multi-target browser & HTTP extraction",
        layer: "gateway",
      },
      {
        id: "stream",
        label: "Redis Streams Bus",
        detail: "Backpressure-safe job queuing & worker orchestration",
        layer: "worker",
      },
      {
        id: "llm",
        label: "LLM Dynamic Parsing",
        detail: "800+ structured records in <4h across 3 marketplaces",
        layer: "ai",
      },
    ],
    highlights: [
      "Designed resilient microservices architecture with Redis Streams for decoupled worker execution.",
      "Implemented LLM-driven dynamic parsing adapting cleanly across Amazon, Wayfair, and Upwork page mutations.",
      "Solved authenticated session lifecycles with automated OTP handling, residential proxies, and fingerprinting mitigation.",
    ],
    technologies: ["Redis Streams", "LLMs", "nodriver", "rnet", "OTP Automation"],
    skillRefs: [
      "Python",
      "Redis Streams",
      "Microservices",
      "Event-Driven Architecture",
      "LLM Integration (Gemini)",
    ],
    githubUrl: "https://github.com/ashish44khanal",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Languages & Frontend",
    code: "01 // UI",
    items: [
      { name: "TypeScript", context: "Primary full-stack & frontend language" },
      { name: "JavaScript", context: "ESNext web & Node.js runtime" },
      { name: "React.js", context: "Complex SPAs & AI Studio" },
      { name: "Next.js", context: "App Router SSR/SSG & Time Magazine" },
      { name: "Tailwind CSS", context: "Token-driven UI styling" },
      { name: "TanStack Query", context: "Server-state synchronization" },
      { name: "TanStack Table", context: "Data grids in AI Studio" },
      { name: "Redux Toolkit", context: "Predictable client state" },
      { name: "React Hook Form", context: "Performant form management" },
      { name: "Zod", context: "Runtime schema validation" },
      { name: "shadcn/ui", context: "Composable UI primitives" },
      { name: "Headless UI", context: "Accessible interactive primitives" },
      { name: "ECharts", context: "Telemetry & AI visualizations" },
      { name: "Design Systems", context: "~70% component dev/maintenance reduction" },
      { name: "Component Libraries", context: "Shared multi-portal UI packages" },
      { name: "HTML", context: "Semantic WCAG-compliant markup" },
      { name: "CSS", context: "Modern layout & tokens" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Data Systems",
    code: "02 // SYS",
    items: [
      { name: "Go", context: "High-concurrency microservices (Eyaatri)" },
      { name: "Python", context: "FastAPI, AI/RAG & extraction pipelines" },
      { name: "NestJS", context: "Modular TypeScript microservices" },
      { name: "FastAPI", context: "High-throughput Python APIs (Sellish & Upwork Scraper)" },
      { name: "Node.js", context: "Backend & BFF services" },
      { name: "Express.js", context: "RESTful API services" },
      { name: "Microservices", context: "Domain decomposition & worker isolation" },
      { name: "Event-Driven Architecture", context: "Async worker delegation" },
      { name: "PostgreSQL", context: "Transactional booking & financial ledgers" },
      { name: "SQL", context: "Relational schema & query design" },
      { name: "Redis", context: "Low-latency caching & session state" },
      { name: "Redis Streams", context: "800+ record extraction bus" },
      { name: "RabbitMQ", context: "Async marketplace task queues" },
      { name: "Server-Sent Events (SSE)", context: "Real-time AI & listing streams" },
      { name: "GraphQL", context: "Typed queries with Apollo Client & CDP interception" },
    ],
  },
  {
    id: "ai",
    title: "AI, RAG & LLM Pipelines",
    code: "03 // AI",
    items: [
      { name: "LangChain", context: "Orchestrated LLM chains & tools" },
      { name: "Retrieval-Augmented Generation (RAG)", context: "RAG systems & team workshops" },
      { name: "LLM Integration (Gemini)", context: "Gemini 2.5 Flash vision & structured scraping" },
      { name: "Vector Embeddings", context: "Semantic retrieval indexing" },
      { name: "Vector Databases", context: "Knowledge base storage" },
      { name: "Hugging Face", context: "Open-weights models & embeddings" },
      { name: "Pydantic", context: "Structured LLM output schemas" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud, Observability & Craft",
    code: "04 // OPS",
    items: [
      {
        name: "AWS (EC2, ECS, ECR, ALB, VPC, S3, CloudFront, Lambda, RDS, IAM, Route 53)",
        context: "Production infra, GaadiNepal (4K+ daily) & 30% FinOps cut",
      },
      { name: "Docker", context: "Containerized microservices & Scraper API" },
      { name: "GitHub Actions (CI/CD)", context: "Automated test & deployment pipelines" },
      { name: "Cloudflare Pages", context: "Edge deployment" },
      { name: "Grafana Loki", context: "Centralized log aggregation" },
      { name: "Prometheus", context: "Service metrics & alerts" },
      { name: "Grafana Tempo", context: "Distributed request tracing" },
      { name: "Monorepos", context: "Shared multi-app workspaces" },
      { name: "Vite", context: "Fast ESM tooling & MV3 extension build" },
      { name: "Webpack", context: "Custom module bundling" },
      { name: "pnpm", context: "Workspace package management" },
      { name: "npm", context: "Package lifecycle tooling" },
      { name: "Jest", context: "Unit & integration testing (AI Studio)" },
      { name: "Technical Mentorship", context: "RAG workshops & team growth" },
      { name: "Code Reviews", context: "Architecture & quality bars" },
      { name: "Agile/Scrum", context: "Iterative engineering delivery" },
      { name: "Technical Documentation", context: "System specs & onboarding" },
      { name: "Stakeholder Management", context: "Product & business alignment" },
      { name: "Cross-functional Collaboration", context: "Design-to-engineering execution" },
    ],
  },
];

const projectSkills = (id: string) =>
  PROJECTS.find((p) => p.id === id)?.skillRefs ?? [];

export const STACK_FILTERS = [
  { id: "all", label: "All", skillRefs: [] as string[] },
  { id: "metalogic", label: "Metalogic", skillRefs: EXPERIENCES[0].skillRefs },
  { id: "eyaatri", label: "Eyaatri", skillRefs: projectSkills("eyaatri") },
  { id: "gaadinepal", label: "GaadiNepal", skillRefs: projectSkills("gaadinepal") },
  { id: "time", label: "Time Magazine", skillRefs: projectSkills("time-magazine") },
  { id: "sellish", label: "Sellish", skillRefs: projectSkills("sellish") },
  { id: "ai-studio", label: "AI Studio", skillRefs: projectSkills("ai-studio") },
  { id: "upwork-scraper", label: "Upwork Scraper", skillRefs: projectSkills("upwork-scraper") },
  { id: "ecomm", label: "E-Comm Scraper", skillRefs: projectSkills("ecomm-scraper") },
];
