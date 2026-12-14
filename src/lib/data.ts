export interface MetricItem {
  id: string;
  value: string;
  label: string;
  context: string;
  accent: "cyan" | "emerald" | "amber" | "neutral";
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
    category: "architecture" | "finops" | "frontend" | "ai" | "leadership";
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
  problem: string;
  solution: string;
  architectureSummary: string;
  pipeline: ArchitectureNode[];
  highlights: string[];
  technologies: string[];
  skillRefs: string[];
  githubUrl: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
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

export const PROFILE = {
  name: "Aashish Khanal",
  initials: "AK",
  brand: "askcanvas.site",
  siteUrl: "https://askcanvas.site",
  title: "Full Stack Software Engineer",
  currentRole: "Lead Software Engineer",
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
    "Full Stack Software Engineer with 5+ years delivering TypeScript, React, and Next.js interfaces backed by Go, NestJS, and FastAPI microservices, event-driven workers, and production LLM/RAG pipelines on AWS.",
  summary:
    "Versatile and adaptive Full Stack Software Engineer with 5+ years of experience designing and delivering end-to-end web and AI-powered solutions across travel ticketing, e-commerce, digital media, and AI platforms. Specialized in high-performance frontend architecture using TypeScript, React, and Next.js, backed by microservices architectures built with NestJS, FastAPI, and PostgreSQL and cloud deployment on AWS and Docker. Experienced in event-driven design, observability, and cost-efficient cloud infrastructure—owning projects from product design through deployment while mentoring engineers and collaborating closely with cross-functional stakeholders.",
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
} as const;

export const HERO_METRICS: MetricItem[] = [
  {
    id: "years",
    value: "5+ Yrs",
    label: "Full-Stack & AI Delivery",
    context: "Travel ticketing, e-commerce, digital media & AI platforms",
    accent: "cyan",
  },
  {
    id: "design-system",
    value: "~70%",
    label: "Faster UI Maintenance",
    context: "Shared design system & component library across portals",
    accent: "emerald",
  },
  {
    id: "aws-cost",
    value: "30%",
    label: "AWS Billing Reduction",
    context: "EventBridge UAT/dev schedules, Lambda & ECS Auto Scaling",
    accent: "amber",
  },
  {
    id: "scraper-scale",
    value: "800+ / <4h",
    label: "Authenticated Records",
    context: "Resilient Redis Streams + LLM parsing pipeline at scale",
    accent: "cyan",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "metalogic",
    role: "Lead Software Engineer",
    company: "Metalogic Pvt. Ltd.",
    period: "May 2026 – Present",
    location: "Nepal",
    status: "current",
    domain: "Travel Tech • FinOps • Microservices",
    summary:
      "Technical owner of backend microservices, production flight booking infrastructure, financial payout automation, AWS cost optimization, observability, and a multi-portal design system.",
    highlights: [
      {
        text: "Took technical ownership of the backend, designing and implementing a microservices architecture.",
        category: "architecture",
      },
      {
        text: "Built and launched a full-fledged flight booking system, now live in production and handling 20+ reservations daily.",
        metric: "20+ daily live bookings",
        category: "architecture",
      },
      {
        text: "Improved performance of notifications and heavy computations by implementing an event-driven microservices architecture delegating work to separate workers.",
        category: "architecture",
      },
      {
        text: "Implemented an observability stack (Grafana Loki, Prometheus, Grafana Tempo) to make the application production-ready.",
        category: "architecture",
      },
      {
        text: "Built key financial features, including payout management that calculates, distributes, and automates owner and platform commissions for each ticket.",
        metric: "Automated ticket payouts",
        category: "architecture",
      },
      {
        text: "Reduced AWS billing by 30% by scheduling UAT and development servers to shut down via Amazon EventBridge and shifting services onto AWS Lambda and ECS Auto Scaling Groups.",
        metric: "30% AWS cost cut",
        category: "finops",
      },
      {
        text: "Designed and built a design system and shared component library used across multiple portals, reducing development and maintenance time for common components by almost 70%.",
        metric: "~70% dev time saved",
        category: "frontend",
      },
      {
        text: "Worked closely with the product designer on the frontend to simplify user flows and partnered with business development to scope features and plan engineering delivery.",
        category: "leadership",
      },
    ],
    stack: [
      "Microservices",
      "Event-Driven Architecture",
      "TypeScript",
      "React.js",
      "Next.js",
      "PostgreSQL",
      "AWS Lambda",
      "AWS ECS",
      "Amazon EventBridge",
      "Grafana Loki",
      "Prometheus",
      "Grafana Tempo",
      "Design Systems",
    ],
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
    domain: "Enterprise AI Studio • RAG • Data Visualization",
    summary:
      "Core frontend engineer on AI Studio—a unified platform for integrating and managing diverse AI engines—while leading internal RAG research and knowledge-sharing.",
    highlights: [
      {
        text: "Frontend developer on AI Studio, a unified platform for integrating and managing diverse AI engines; delivered core features end to end with React, TanStack Query and Table, Tailwind CSS, ECharts, and SSE.",
        metric: "End-to-end AI Studio UI",
        category: "frontend",
      },
      {
        text: "Ran internal knowledge-sharing sessions on Retrieval-Augmented Generation (RAG), enabling the engineering team to build RAG-based solutions and improving team efficiency.",
        metric: "RAG enablement lead",
        category: "ai",
      },
      {
        text: "Researched AI and emerging technologies, mastering RAG architectures and building hands-on LLM projects.",
        category: "ai",
      },
    ],
    stack: [
      "React.js",
      "TypeScript",
      "TanStack Query",
      "TanStack Table",
      "Tailwind CSS",
      "ECharts",
      "Server-Sent Events (SSE)",
      "RAG",
      "LangChain",
    ],
    skillRefs: [
      "TypeScript",
      "React.js",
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
    domain: "Production Web Engineering",
    summary:
      "Contributed to production software delivery while collaborating closely with senior engineering mentors.",
    highlights: [
      {
        text: "Learned from senior engineers while contributing to production-ready products, including SALT and MILAP.",
        metric: "SALT & MILAP",
        category: "frontend",
      },
    ],
    stack: ["JavaScript", "TypeScript", "React.js", "HTML", "CSS", "Git"],
    skillRefs: ["JavaScript", "TypeScript", "React.js", "Code Reviews", "Agile/Scrum"],
  },
  {
    id: "vip-group",
    role: "Associate Software Engineer",
    company: "VIP Group Nepal Pvt. Ltd.",
    period: "January 2022 – November 2023",
    location: "Nepal",
    status: "past",
    domain: "EdTech • Full-Stack Engineering",
    summary:
      "Full-stack contributor across frontend interfaces and backend application features for an e-learning platform.",
    highlights: [
      {
        text: "Contributed at the full-stack level to Sikkai, an e-learning platform, across both frontend and backend features.",
        metric: "Sikkai E-Learning",
        category: "architecture",
      },
    ],
    stack: ["JavaScript", "Node.js", "Express.js", "React.js", "PostgreSQL", "SQL"],
    skillRefs: ["JavaScript", "React.js", "Node.js", "Express.js", "SQL", "PostgreSQL"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "eyaatri",
    title: "Eyaatri",
    subtitle: "End-to-End Bus & Flight Booking Platform (Nepal)",
    role: "Lead Developer & End-to-End Owner",
    category: "fullstack",
    categoryLabel: "Full-Stack & Cloud",
    impactMetric: "Multi-Module Ticketing + Go Microservices",
    impactDetail:
      "Owned product design, Go/Redis microservices architecture, AWS infrastructure, CI/CD, and engineering delivery.",
    problem:
      "Unified multi-operator bus and flight inventory, dynamic fare rules, organizational portals, and automated billing required low-latency search paired with fault-tolerant transactional ticketing.",
    solution:
      "Architected a Go-backed microservices platform with Redis caching, PostgreSQL transactional integrity, and a Next.js / React frontend deployed cleanly via GitHub Actions on AWS.",
    architectureSummary:
      "Next.js client interfaces communicate with Go microservices backed by Redis caching and PostgreSQL relational modules across booking, organization management, fare/schedule engines, ticketing, and billing.",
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
      "Built core modules: booking engine, organization management, fare & schedule management, ticketing, and billing.",
      "Automated CI/CD deployment pipelines via GitHub Actions onto AWS cloud infrastructure.",
    ],
    technologies: [
      "Go",
      "Redis",
      "Next.js",
      "React.js",
      "PostgreSQL",
      "AWS",
      "GitHub Actions",
      "Claude Code",
    ],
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
  },
  {
    id: "ecomm-scraper",
    title: "E-Comm Scraper",
    subtitle: "High-Performance Data Extraction Engine",
    role: "Lead Developer & Systems Architect",
    category: "ai",
    categoryLabel: "AI & Distributed Pipelines",
    impactMetric: "800+ Authenticated Records in < 4 Hours",
    impactDetail:
      "Processes authenticated multi-marketplace data across Amazon, Wayfair, and Upwork with automated OTP & anti-bot resilience.",
    problem:
      "Extracting structured records behind authenticated, bot-protected marketplaces (Amazon, Wayfair, Upwork) breaks brittle CSS selectors and fails under rate limits or OTP challenges.",
    solution:
      "Designed an event-driven Redis Streams microservice pipeline combining `nodriver`, `rnet`, residential proxies, browser fingerprint rotation, OTP automation, and LLM-based dynamic parsing.",
    architectureSummary:
      "Redis Streams coordinates distributed extraction workers equipped with anti-bot transport (`nodriver` / `rnet` + residential proxies + OTP automation), feeding raw DOM payloads into dynamic LLM parsers.",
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
      "Designed resilient microservices architecture with Redis Streams for high-throughput decoupled worker execution.",
      "Implemented LLM-driven dynamic parsing so extraction adapts cleanly across Amazon, Wayfair, and Upwork page mutations.",
      "Solved authenticated session lifecycles using automated OTP handling, residential proxies, and browser fingerprinting mitigation.",
    ],
    technologies: [
      "Redis Streams",
      "LLMs (dynamic parsing)",
      "Residential Proxies",
      "Browser Fingerprinting",
      "nodriver",
      "rnet",
      "OTP Automation",
    ],
    skillRefs: [
      "Python",
      "Redis Streams",
      "Microservices",
      "Event-Driven Architecture",
      "LLM Integration (Gemini)",
    ],
    githubUrl: "https://github.com/ashish44khanal",
  },
  {
    id: "sellish",
    title: "Sellish",
    subtitle: "AI-Powered Product Listing Mobile Application",
    role: "Backend & ML Pipeline Lead",
    category: "ai",
    categoryLabel: "AI / ML & Async Backend",
    impactMetric: "Real-Time SSE + Multi-Marketplace Sync",
    impactDetail:
      "Extracts structured product metadata from images via Gemini 2.5 Flash, benchmarks competitive prices via SerpAPI, and publishes to eBay & Amazon.",
    problem:
      "Creating accurate marketplace listings manually from product photos—including pricing research and multi-channel publishing—creates heavy friction for sellers.",
    solution:
      "Led FastAPI + LangChain + Pydantic backend & ML pipeline architecture using Gemini 2.5 Flash for vision extraction, Google SERP API for live pricing intelligence, RabbitMQ async queues, S3 media storage, and SSE progress streaming.",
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
      "Used Gemini 2.5 Flash with LangChain and Pydantic schemas for reliable structured product extraction from photos.",
      "Integrated Google SERP API (SerpAPI) to compute competitive marketplace pricing automatically.",
      "Streamed live pipeline progress to mobile clients via Server-Sent Events (SSE) while orchestrating RabbitMQ workers for eBay & Amazon publishing.",
    ],
    technologies: [
      "FastAPI",
      "LangChain",
      "Pydantic",
      "SerpAPI",
      "SSE",
      "RabbitMQ",
      "AWS S3",
      "Gemini 2.5 Flash",
    ],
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
  },
  {
    id: "time-magazine",
    title: "Time Magazine",
    subtitle: "Digital Publishing Platform & AI Recommendations",
    role: "Frontend Architect & GraphQL Integrator",
    category: "web",
    categoryLabel: "High-Scale Digital Media",
    impactMetric: "Next.js 14 + Parse.ly AI Personalization",
    impactDetail:
      "Revamped customer-facing publishing experience with Next.js 14, GraphQL/Apollo, WordPress VIP, and Parse.ly personalized recommendations.",
    problem:
      "High-traffic editorial publishing requires instant page rendering, seamless CMS editorial workflows, and personalized content discovery without degrading core web performance.",
    solution:
      "Revamped the customer-facing Next.js 14 + GraphQL (Apollo Client) experience, integrated WordPress VIP editorial collections, and independently architected user-specific article recommendations in partnership with the Parse.ly team.",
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
      "Independently architected and implemented the AI-driven, user-specific article recommendation system in collaboration with the Parse.ly team.",
      "Delivered new editorial collections powered by WordPress VIP.",
    ],
    technologies: ["Next.js 14", "GraphQL", "Apollo Client", "WordPress VIP", "Parse.ly AI"],
    skillRefs: ["TypeScript", "Next.js", "React.js", "GraphQL"],
    githubUrl: "https://github.com/ashish44khanal",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    code: "LANG // 01",
    description: "Strongly typed application, systems, data, and query languages.",
    items: [
      { name: "TypeScript", context: "Primary full-stack & frontend architecture" },
      { name: "JavaScript", context: "ESNext web & Node.js ecosystems" },
      { name: "Python", context: "FastAPI, AI/RAG pipelines & extraction" },
      { name: "Go", context: "High-concurrency microservices (Eyaatri)" },
      { name: "SQL", context: "Relational schema & transactional queries" },
      { name: "HTML", context: "Semantic WCAG-compliant document markup" },
      { name: "CSS", context: "Modern layout, custom tokens & animations" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Design Systems",
    code: "UI // 02",
    description: "Accessible component libraries, state orchestration, and real-time visualization.",
    items: [
      { name: "React.js", context: "Complex enterprise SPAs & AI Studio" },
      { name: "Next.js", context: "App Router SSR/SSG & Time Magazine revamp" },
      { name: "Tailwind CSS", context: "Token-driven scalable UI styling" },
      { name: "TanStack Query", context: "Server-state caching & synchronization" },
      { name: "TanStack Table", context: "High-density data grids in AI Studio" },
      { name: "Redux Toolkit", context: "Predictable client state containers" },
      { name: "React Hook Form", context: "Performant controlled & uncontrolled forms" },
      { name: "Zod", context: "Runtime schema validation & type inference" },
      { name: "shadcn/ui", context: "Composable accessible UI primitives" },
      { name: "Headless UI", context: "Unstyled accessible interactive widgets" },
      { name: "ECharts", context: "Interactive telemetry & AI metrics charts" },
      { name: "Design Systems", context: "~70% component dev/maintenance reduction" },
      { name: "Component Libraries", context: "Shared multi-portal UI packages" },
    ],
  },
  {
    id: "backend",
    title: "Backend, Messaging & Data",
    code: "SYS // 03",
    description: "Event-driven microservices, real-time streams, and relational persistence.",
    items: [
      { name: "Microservices", context: "Domain decomposition & worker isolation" },
      { name: "Event-Driven Architecture", context: "Async worker delegation & decoupling" },
      { name: "NestJS", context: "Modular TypeScript backend services" },
      { name: "FastAPI", context: "High-throughput Python APIs & ML services" },
      { name: "Node.js", context: "Runtime for APIs & BFF layers" },
      { name: "Express.js", context: "RESTful API routing & middleware" },
      { name: "PostgreSQL", context: "Transactional booking & financial ledgers" },
      { name: "Redis", context: "Low-latency caching & session state" },
      { name: "Redis Streams", context: "800+ record distributed extraction bus" },
      { name: "RabbitMQ", context: "Reliable async task & marketplace queues" },
      { name: "Server-Sent Events (SSE)", context: "Live AI Studio & Sellish progress streams" },
      { name: "GraphQL", context: "Typed federated queries (Apollo Client)" },
    ],
  },
  {
    id: "ai",
    title: "AI, RAG & LLM Engineering",
    code: "AI // 04",
    description: "Production multimodal extraction, retrieval pipelines, and team enablement.",
    items: [
      { name: "LangChain", context: "Orchestrated LLM chains & tool calling" },
      { name: "Retrieval-Augmented Generation (RAG)", context: "End-to-end RAG apps & team workshops" },
      { name: "LLM Integration (Gemini)", context: "Gemini 2.5 Flash vision & dynamic parsing" },
      { name: "Vector Embeddings", context: "Semantic retrieval & similarity indexing" },
      { name: "Vector Databases", context: "High-recall knowledge base storage" },
      { name: "Hugging Face", context: "Open-weights models & embeddings" },
      { name: "Pydantic", context: "Deterministic structured LLM output schemas" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud, DevOps & Observability",
    code: "OPS // 05",
    description: "Cost-efficient AWS infrastructure, CI/CD pipelines, and full-stack telemetry.",
    items: [
      {
        name: "AWS (EC2, ECS, ECR, ALB, VPC, S3, CloudFront, Lambda, RDS, IAM, Route 53)",
        context: "Production cloud infra & 30% FinOps savings",
      },
      { name: "Docker", context: "Containerized microservices & reproducible builds" },
      { name: "GitHub Actions (CI/CD)", context: "Automated test, build & cloud deployment" },
      { name: "Cloudflare Pages", context: "Edge static & full-stack hosting" },
      { name: "Grafana Loki", context: "Centralized structured log aggregation" },
      { name: "Prometheus", context: "Service metrics & alerting instrumentation" },
      { name: "Grafana Tempo", context: "Distributed request tracing across workers" },
    ],
  },
  {
    id: "craft",
    title: "Tooling, Testing & Leadership",
    code: "LEAD // 06",
    description: "Monorepo tooling, quality gates, mentorship, and cross-functional ownership.",
    items: [
      { name: "Monorepos", context: "Shared packages across apps & portals" },
      { name: "Vite", context: "Fast ESM bundling & dev tooling" },
      { name: "Webpack", context: "Custom module bundling & optimization" },
      { name: "pnpm", context: "Workspace dependency management" },
      { name: "npm", context: "Package lifecycle & registry tooling" },
      { name: "Jest", context: "Unit & integration test suites" },
      { name: "Technical Mentorship", context: "RAG sessions & engineering growth" },
      { name: "Code Reviews", context: "Architectural consistency & quality bars" },
      { name: "Agile/Scrum", context: "Iterative sprint planning & delivery" },
      { name: "Technical Documentation", context: "ADRs, system specs & onboarding docs" },
      { name: "Stakeholder Management", context: "Partnering with product & business dev" },
      { name: "Cross-functional Collaboration", context: "Design-to-engineering execution" },
    ],
  },
];

export const STACK_FILTERS = [
  {
    id: "all",
    label: "All Capabilities",
    skillRefs: [] as string[],
  },
  {
    id: "metalogic",
    label: "Metalogic Flight & FinOps",
    skillRefs: EXPERIENCES[0].skillRefs,
  },
  {
    id: "fusemachines",
    label: "AI Studio & RAG",
    skillRefs: EXPERIENCES[1].skillRefs,
  },
  {
    id: "eyaatri",
    label: "Eyaatri Platform",
    skillRefs: PROJECTS[0].skillRefs,
  },
  {
    id: "ecomm",
    label: "E-Comm Scraper",
    skillRefs: PROJECTS[1].skillRefs,
  },
  {
    id: "sellish",
    label: "Sellish AI Pipeline",
    skillRefs: PROJECTS[2].skillRefs,
  },
  {
    id: "time",
    label: "Time Magazine",
    skillRefs: PROJECTS[3].skillRefs,
  },
];
