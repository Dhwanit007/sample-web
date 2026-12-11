export interface NavItem {
  label: string;
  href: string;
}

export interface TechItem {
  name: string;
  category: "Frontend" | "Backend" | "Data" | "Cloud" | "Motion";
  shortCode: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  deliverables: string[];
  stack: string[];
  featured?: boolean;
  visualType:
    | "fullstack"
    | "custom"
    | "backend"
    | "saas"
    | "uiux"
    | "ecommerce"
    | "cloud";
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  category: string;
  placeholderLabel: string;
  summary: string;
  challenge: string;
  architecture: string;
  deliverables: string[];
  stack: string[];
  liveUrl: string;
  caseStudyAnchor: string;
  previewTheme: "cobalt" | "violet" | "emerald";
  previewMetrics: {
    label: string;
    value: string;
  }[];
}

export interface WhyChooseUsItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlight: string;
}

export interface ProcessStep {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  artifacts: string[];
  cadence: string;
}

export interface TestimonialPlaceholder {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  projectScope: string;
  isPlaceholder: true;
}

/**
 * Central Agency Configuration & Editable Content Store
 * Replace placeholder domain, contact details, project case studies,
 * and client testimonials with verified production information.
 */
export const AGENCY_CONFIG = {
  brandName: "STRATA",
  brandFullName: "Strata Digital",
  tagline: "Full-Stack Web Engineering & Digital Product Studio",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://strata-digital.example",
  contact: {
    email: "hello@strata-digital.example",
    location: "Remote-First · Global Delivery (UTC-5 to UTC+5:30)",
    responseTime: "Replies within 1 business day",
    availability: "Booking Q1–Q2 product sprints",
  },
  social: [
    { label: "GitHub", href: "https://github.com", handle: "@strata-digital" },
    { label: "LinkedIn", href: "https://linkedin.com", handle: "Strata Digital" },
    { label: "X / Twitter", href: "https://x.com", handle: "@stratadigital" },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Standards", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const TECH_STACK_ROW_ONE: TechItem[] = [
  { name: "Next.js", category: "Frontend", shortCode: "NX" },
  { name: "TypeScript", category: "Frontend", shortCode: "TS" },
  { name: "React", category: "Frontend", shortCode: "RC" },
  { name: "Tailwind CSS", category: "Frontend", shortCode: "TW" },
  { name: "Motion", category: "Motion", shortCode: "MT" },
  { name: "GSAP", category: "Motion", shortCode: "GS" },
  { name: "Node.js", category: "Backend", shortCode: "ND" },
];

export const TECH_STACK_ROW_TWO: TechItem[] = [
  { name: "PostgreSQL", category: "Data", shortCode: "PG" },
  { name: "Prisma / Drizzle", category: "Data", shortCode: "DB" },
  { name: "Redis", category: "Data", shortCode: "RD" },
  { name: "GraphQL & REST", category: "Backend", shortCode: "API" },
  { name: "Stripe", category: "Backend", shortCode: "ST" },
  { name: "Docker", category: "Cloud", shortCode: "DK" },
  { name: "AWS & Vercel", category: "Cloud", shortCode: "CLD" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "full-stack",
    title: "Full-Stack Web Development",
    slug: "full-stack-web-development",
    tagline: "Unified frontend craft and resilient server architecture.",
    description:
      "End-to-end web applications engineered with strict TypeScript, React Server Components, relational data modeling, and edge-ready caching.",
    deliverables: [
      "App Router architecture & SSR/PPR",
      "Type-safe database & API layers",
      "Auth, RBAC & audit logging",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle"],
    featured: true,
    visualType: "fullstack",
  },
  {
    id: "saas",
    title: "SaaS Development",
    slug: "saas-development",
    tagline: "Multi-tenant products built for subscription scale.",
    description:
      "From MVP to enterprise readiness: tenant isolation, metered Stripe billing, workspace permissions, webhooks, and customer dashboards.",
    deliverables: [
      "Multi-tenant workspace & SSO",
      "Stripe subscriptions & usage billing",
      "Real-time collaboration & queues",
    ],
    stack: ["Next.js", "Stripe", "Redis", "PostgreSQL"],
    featured: true,
    visualType: "saas",
  },
  {
    id: "custom-web",
    title: "Custom Website Development",
    slug: "custom-website-development",
    tagline: "Editorial, conversion-engineered brand flagships.",
    description:
      "Bespoke marketing platforms and interactive brand experiences built from first principles—zero bloated themes, tuned for Core Web Vitals.",
    deliverables: [
      "Custom motion & interactive storytelling",
      "Headless CMS & localization",
      "Technical SEO & schema markup",
    ],
    stack: ["Next.js", "Motion", "GSAP", "Sanity"],
    visualType: "custom",
  },
  {
    id: "backend-api",
    title: "Backend & API Development",
    slug: "backend-api-development",
    tagline: "Predictable throughput, clean contracts, zero guesswork.",
    description:
      "High-reliability REST and GraphQL services, background job pipelines, third-party integrations, and hardened security boundaries.",
    deliverables: [
      "OpenAPI / tRPC schema contracts",
      "Async workers & webhook verification",
      "Rate limiting & observability",
    ],
    stack: ["Node.js", "PostgreSQL", "Redis", "OpenAPI"],
    visualType: "backend",
  },
  {
    id: "ui-ux",
    title: "UI/UX Implementation",
    slug: "ui-ux-implementation",
    tagline: "Pixel-exact design systems with accessible motion.",
    description:
      "Translating Figma systems into reusable React component libraries with Radix accessibility primitives, keyboard flows, and responsive ergonomics.",
    deliverables: [
      "Tokenized Tailwind & Shadcn systems",
      "WCAG AA keyboard & screen-reader QA",
      "Micro-interactions & reduced-motion",
    ],
    stack: ["Radix UI", "Tailwind CSS", "Motion", "Figma"],
    visualType: "uiux",
  },
  {
    id: "ecommerce",
    title: "E-Commerce Development",
    slug: "ecommerce-development",
    tagline: "Sub-second storefronts engineered for higher checkout completion.",
    description:
      "Headless commerce storefronts, custom configurators, inventory synchronization, and frictionless multi-currency checkout flows.",
    deliverables: [
      "Headless cart & instant search",
      "Payment gateway & tax integration",
      "Order management & ERP sync",
    ],
    stack: ["Next.js", "Stripe", "Shopify API", "Redis"],
    visualType: "ecommerce",
  },
  {
    id: "cloud-deployment",
    title: "Cloud & Deployment",
    slug: "cloud-deployment",
    tagline: "Automated CI/CD, observability, and zero-downtime releases.",
    description:
      "Containerized workloads, edge CDN routing, preview environments, automated testing gates, and production telemetry.",
    deliverables: [
      "Docker & GitHub Actions pipelines",
      "Edge CDN, WAF & SSL hardening",
      "Error tracking & uptime alerts",
    ],
    stack: ["AWS", "Vercel", "Docker", "GitHub Actions"],
    visualType: "cloud",
  },
];

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: "project-cloud-finops",
    slug: "aether-finops-console",
    title: "Multi-Tenant Cloud FinOps & Telemetry Console",
    category: "SaaS Platform · Full-Stack Architecture",
    placeholderLabel: "Concept Case Study · Editable Placeholder",
    summary:
      "An architecture showcase demonstrating high-density cost attribution dashboards, role-based team workspaces, and streaming anomaly alerts for distributed infrastructure teams.",
    challenge:
      "Engineering leaders need real-time visibility into multi-cloud spend without waiting 15 seconds for bloated client-side tables to hydrate.",
    architecture:
      "Built around React Server Components for instant shell streaming, PostgreSQL partitioned time-series rollups, Redis query caching, and virtualized interactive charts.",
    deliverables: [
      "Multi-tenant workspace & RBAC model",
      "Streaming Server Component data views",
      "Stripe usage-based billing integration",
      "Custom glassmorphic design system",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Motion", "Stripe"],
    liveUrl: "#contact",
    caseStudyAnchor: "#contact",
    previewTheme: "cobalt",
    previewMetrics: [
      { label: "Architecture", value: "Multi-Tenant SaaS" },
      { label: "Rendering", value: "RSC + Streaming" },
      { label: "Status", value: "Reference Blueprint" },
    ],
  },
  {
    id: "project-headless-commerce",
    slug: "atelier-modular-commerce",
    title: "Headless Architectural Hardware Storefront",
    category: "E-Commerce · Custom Web & Checkout",
    placeholderLabel: "Concept Case Study · Editable Placeholder",
    summary:
      "A bespoke storefront experience combining an interactive 3D-inspired product finish selector, edge-cached catalog filtering, and single-page Stripe checkout.",
    challenge:
      "Standard storefront templates fail to convey tactile product craftsmanship and often suffer from layout shift during variant switching.",
    architecture:
      "Partial Prerendering keeps product shells static at the edge while streaming live regional inventory and pricing. Optimistic cart mutations eliminate UI lag.",
    deliverables: [
      "Zero-CLS variant & finish configurator",
      "Edge-cached catalog & instant search",
      "Custom Stripe Elements checkout flow",
      "Structured Product JSON-LD SEO",
    ],
    stack: ["Next.js", "Tailwind CSS", "Stripe", "GSAP", "Radix UI"],
    liveUrl: "#contact",
    caseStudyAnchor: "#contact",
    previewTheme: "violet",
    previewMetrics: [
      { label: "Architecture", value: "Headless Commerce" },
      { label: "Layout Shift", value: "Zero-CLS Grid" },
      { label: "Status", value: "Reference Blueprint" },
    ],
  },
  {
    id: "project-api-orchestrator",
    slug: "nexus-webhook-gateway",
    title: "Developer API Portal & Webhook Reliability Suite",
    category: "Backend & API · Developer Experience",
    placeholderLabel: "Concept Case Study · Editable Placeholder",
    summary:
      "A unified developer portal and event-delivery control plane with live payload inspection, automated exponential retries, and interactive API key scoping.",
    challenge:
      "B2B platforms lose engineering trust when webhooks fail silently or API documentation drifts away from production schemas.",
    architecture:
      "Contract-first OpenAPI validation drives both the API gateway and interactive docs, backed by idempotent worker queues and cryptographic signature verification.",
    deliverables: [
      "Idempotent webhook retry engine",
      "Scoped API key & HMAC rotation UI",
      "Live request/response inspector",
      "Automated OpenAPI docs sync",
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "Redis", "Docker"],
    liveUrl: "#contact",
    caseStudyAnchor: "#contact",
    previewTheme: "emerald",
    previewMetrics: [
      { label: "Architecture", value: "Event Gateway" },
      { label: "Contracts", value: "OpenAPI + HMAC" },
      { label: "Status", value: "Reference Blueprint" },
    ],
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: "engineering-quality",
    number: "01",
    title: "Engineering Quality",
    description:
      "Strict TypeScript, modular domain boundaries, automated linting, and clean abstractions that your internal team will actually enjoy inheriting.",
    highlight: "Maintainable by design",
  },
  {
    id: "scalable-architecture",
    number: "02",
    title: "Scalable Architecture",
    description:
      "Database schemas, caching strategies, and stateless APIs structured to handle 10x traffic and feature expansion without costly rewrites.",
    highlight: "Built beyond v1",
  },
  {
    id: "performance-security",
    number: "03",
    title: "Performance & Security",
    description:
      "Server-first rendering, minimal client JavaScript bundles, parameterized queries, CSRF/XSS defenses, and least-privilege access controls.",
    highlight: "Fast & hardened",
  },
  {
    id: "clear-communication",
    number: "04",
    title: "Clear Communication",
    description:
      "Direct access to the engineers building your product—weekly live demos, transparent decision logs, and zero agency account-manager translation layers.",
    highlight: "Direct senior cadence",
  },
  {
    id: "reliable-delivery",
    number: "05",
    title: "Reliable Delivery",
    description:
      "Scoped milestones, continuous preview deployments on every pull request, and predictable sprint velocity from kickoff to launch.",
    highlight: "Preview URLs daily",
  },
  {
    id: "business-outcomes",
    number: "06",
    title: "Focus on Business Outcomes",
    description:
      "Every architectural choice—from page speed to checkout ergonomics and technical SEO—is tied directly to conversion, retention, and operational leverage.",
    highlight: "Revenue-aligned code",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "discovery",
    step: "01",
    title: "Discovery",
    subtitle: "Aligning product goals & constraints",
    description:
      "We audit your business model, user journeys, technical debt, and conversion bottlenecks before writing a single line of code.",
    artifacts: [
      "Stakeholder & technical audit",
      "Core user flows & risk map",
      "Success criteria definition",
    ],
    cadence: "Week 1",
  },
  {
    id: "planning",
    step: "02",
    title: "Planning",
    subtitle: "System architecture & milestone roadmap",
    description:
      "We define data models, API contracts, third-party integrations, and an incremental delivery plan with clear weekly deliverables.",
    artifacts: [
      "Database & API schema RFC",
      "Infrastructure & stack blueprint",
      "Sprint milestone schedule",
    ],
    cadence: "Week 1–2",
  },
  {
    id: "design",
    step: "03",
    title: "Design",
    subtitle: "Design system, glass UI & prototyping",
    description:
      "We craft high-contrast interfaces, typography hierarchy, responsive layouts, and intentional motion specifications tailored to your brand.",
    artifacts: [
      "Interactive Figma prototype",
      "Design tokens & component kit",
      "Responsive & motion specs",
    ],
    cadence: "Week 2–3",
  },
  {
    id: "development",
    step: "04",
    title: "Development",
    subtitle: "Iterative full-stack engineering",
    description:
      "Frontend, backend, and integrations are built in parallel with live staging previews shared continuously for rapid feedback.",
    artifacts: [
      "Typed Next.js & API modules",
      "Live PR preview environments",
      "Weekly interactive build reviews",
    ],
    cadence: "Week 3–6",
  },
  {
    id: "testing",
    step: "05",
    title: "Testing",
    subtitle: "QA, accessibility & performance verification",
    description:
      "Rigorous cross-device testing, keyboard accessibility checks, Core Web Vitals profiling, and security validation prior to release.",
    artifacts: [
      "Cross-browser & mobile QA",
      "WCAG AA & reduced-motion audit",
      "Load, lint & typecheck gates",
    ],
    cadence: "Pre-launch",
  },
  {
    id: "deployment",
    step: "06",
    title: "Deployment",
    subtitle: "Zero-downtime launch & handover",
    description:
      "Production rollout with DNS/SSL verification, observability dashboards, SEO indexing checks, and thorough documentation for your team.",
    artifacts: [
      "Zero-downtime production cutover",
      "Telemetry & error alerting",
      "Runbooks & codebase handover",
    ],
    cadence: "Launch & Beyond",
  },
];

export const TESTIMONIALS: TestimonialPlaceholder[] = [
  {
    id: "testimonial-1",
    quote:
      "Placeholder quote: Replace with a verified client endorsement highlighting engineering speed, architecture clarity, and measurable product impact after launch.",
    author: "Placeholder Client Name",
    role: "VP of Engineering",
    company: "Partner Company A (Placeholder)",
    projectScope: "SaaS Platform Architecture",
    isPlaceholder: true,
  },
  {
    id: "testimonial-2",
    quote:
      "Placeholder quote: Replace with verified feedback covering communication cadence, UI/UX execution quality, and conversion improvements post-redesign.",
    author: "Placeholder Founder Name",
    role: "Co-Founder & CEO",
    company: "Partner Company B (Placeholder)",
    projectScope: "Custom Flagship & Design System",
    isPlaceholder: true,
  },
  {
    id: "testimonial-3",
    quote:
      "Placeholder quote: Replace with an authentic client review detailing backend reliability, API integration smoothness, and on-time sprint delivery.",
    author: "Placeholder Director Name",
    role: "Head of Digital Product",
    company: "Partner Company C (Placeholder)",
    projectScope: "Headless E-Commerce & Cloud",
    isPlaceholder: true,
  },
];

export const BUDGET_OPTIONS = [
  "$10k – $25k",
  "$25k – $50k",
  "$50k – $100k",
  "$100k+",
  "Ongoing Retainer",
] as const;

export const PROJECT_TYPE_OPTIONS = [
  "Full-Stack Web Application",
  "SaaS Product / MVP",
  "Custom Brand Website",
  "Backend & API Engineering",
  "UI/UX Design System",
  "Headless E-Commerce",
  "Cloud & DevOps Modernization",
] as const;
