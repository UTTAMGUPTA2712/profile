/*
 * resume-data.js — MASTER CV. The single source of truth for every CV and cover letter.
 *
 * Read by:
 *   - builder.html (Resume Studio): pick a preset, toggle bullets/projects, export PDF + cover letter
 *   - cv.html: the public one-page CV (default preset, or ?preset=<key>)
 * Rendering lives in resume-render.js.
 *
 * HOW TO UPDATE
 *   1. Add new work as a bullet under the right job in `experience` (give it a unique id).
 *   2. Add new side projects to `projects` (unique id).
 *   3. Put the ids in a preset's `bullets` / `projects` lists to show them on that CV.
 *      Ids that exist but aren't listed stay available as unchecked toggles in Resume Studio.
 *   4. A new target role = a new entry in `presets`. Nothing else needs changing.
 *
 * Bullet text may contain <strong> for emphasis. Keep each bullet to 1–2 lines on the page.
 */

const RESUME = {
  /* ---- Identity ---- */
  basics: {
    name: "Uttam Gupta",
    location: "Delhi, India",
    phone: "+91 9773706266",
    email: "uttamgupta2712@gmail.com",
    portfolio: "uttamgupta2712.is-a.dev",
    github: "github.com/UTTAMGUPTA2712",
    linkedin: "linkedin.com/in/uttam-gupta-a185a8239",
    linkedinUrl: "https://www.linkedin.com/in/uttam-gupta-a185a8239/",
  },

  /* The preset cv.html shows when no ?preset= is given. */
  defaultPreset: "backend_fullstack",

  /* ---- Target roles ----
   * title       headline under your name (positioning, not a job title you held)
   * summary     3–4 sentences
   * bullets     { jobId: [bullet ids in display order] }
   * projects    project ids in display order
   * skills      skill group names in display order
   * coverLetter {role} and {company} are filled in automatically
   */
  presets: {
    backend_fullstack: {
      label: "Backend & Full-Stack Engineer",
      title: "Backend & Full-Stack Engineer",
      companyFirst: true,
      summary:
        "Backend engineer with 3+ years (full-time since Sep 2023) building REST APIs, microservices and multi-tenant SaaS in " +
        "TypeScript, Node.js, NestJS, PostgreSQL, MongoDB, Redis and RabbitMQ, deployed with Docker and Kubernetes, plus Next.js " +
        "frontends. Cut a 10,000+ document import from 30+ minutes to 15 seconds, and made inbox/outbox messaging and TDD the " +
        "standard across 16 microservices.",
      bullets: {
        zenmonk: ["latency", "outbox", "tdd", "rbac", "migration", "subscription", "platform"],
        rootnode: ["buck-ownership", "maity-platform", "maity-billing"],
      },
      projects: ["axon"],
      projectsHeading: "Side Projects",
      skills: ["Backend & Architecture", "Databases & Storage", "Frontend", "DevOps & Delivery", "Testing & Quality", "Languages"],
      coverLetter: {
        intro:
          "I'm applying for the {role} role at {company}. I'm a backend-focused full-stack engineer with 3+ years building " +
          "production systems in TypeScript, Node.js and Next.js: multi-tenant platforms, reliable messaging and data pipelines.",
        body:
          "At Zenmonk Software I cut a 10,000+ document import on our question bank from over 30 minutes to 15 seconds " +
          "with batched bulk writes, worker threads and encryption moved into database plugins; introduced the inbox/outbox pattern that is now our standard " +
          "for reliable messaging; and built a resumable, rate-limit-aware pipeline that migrated an organization's " +
          "project history into our own platform. Our services run on Kubernetes behind a GitLab CI pipeline with " +
          "SonarQube, and I wrote the TDD guideline our 16 microservices follow.",
        close:
          "I'd welcome the chance to talk about how I can help your backend team ship reliable systems. Thank you for your time.",
      },
    },

    forward_deployed: {
      label: "Forward Deployed Engineer",
      title: "Forward Deployed Engineer",
      summary:
        "Full-stack engineer with 3+ years turning business requirements into shipped software. I run event-modeling " +
        "sessions with stakeholders, then design and build the system end to end in TypeScript, Node.js and React. " +
        "Part-time, through Root Node Studio, I built most of an AI marketing-video studio and the live-streaming features of a fitness platform, " +
        "and I build applied-AI tools on local and cloud LLMs.",
      bullets: {
        zenmonk: ["requirements", "migration", "subscription", "salon", "latency", "lead"],
        rootnode: ["buck-ownership", "maity-platform", "maity-billing", "maity-engagement"],
      },
      projects: ["axon", "bookshelf-tutor", "codemind"],
      projectsHeading: "Selected AI Projects",
      skills: ["Backend & Architecture", "Integrations & Payments", "Applied AI", "Languages", "DevOps & Delivery"],
      coverLetter: {
        intro:
          "I'm applying for the {role} role at {company}. I'm a full-stack engineer with 3+ years taking business " +
          "problems from first conversation to production, most recently on client platforms I delivered end to end.",
        body:
          "For Buck I built a live-streaming platform for fitness creators (auth, Stripe subscriptions, real-time chat), " +
          "and for Maity, an AI marketing-video studio, I built the credit-based billing and feature access control. At Zenmonk Software I run event-modeling sessions to turn stakeholder requirements into system " +
          "designs, built a resumable pipeline that migrated an organization's project history into our platform, and " +
          "designed a reusable Stripe subscription service for our products.",
        close:
          "I'd welcome the chance to talk about how I can help your customers get to production faster. Thank you for your time.",
      },
    },
  },

  /* ---- Experience ----
   * titles: your real job titles, oldest first. Shown as a progression line on the CV.
   */
  experience: [
    {
      id: "zenmonk",
      company: "Zenmonk Software & Services (Technology Subsidiary of FUNIBER)",
      url: "https://zenmonk.tech",
      location: "Delhi, India",
      dates: "June 2023 – Present",
      titles: [
        { title: "Intern", from: "Jun 2023" },
        { title: "Full Stack Developer", from: "Sep 2023" },
        { title: "Team Coordinator", from: "Sep 2024" },
        { title: "Team Lead", from: "Apr 2025" },
        { title: "Software Architect", from: "Aug 2026" },
      ],
      bullets: [
        {
          id: "latency",
          lead: "Performance",
          text: "Cut a 10,000+ document import from <strong>30+ minutes to 15 seconds</strong> with batched <strong>bulk writes</strong>, <strong>worker threads</strong> per group and CPU-heavy encryption moved into database plugins.",
        },
        {
          id: "outbox",
          lead: "Reliable Messaging",
          text: "Introduced the <strong>transactional inbox/outbox pattern</strong> on <strong>RabbitMQ</strong> for reliable message handling; it is now the standard across <strong>16 microservices</strong>, with the outbox dispatcher running as a <strong>Kubernetes CronJob</strong>.",
        },
        {
          id: "platform",
          lead: "Platform & Delivery",
          text: "Ship to <strong>Kubernetes on Acens Cloud (Spain)</strong> via <strong>GitLab CI</strong> (build → test → SonarQube → deploy); since 2025 new projects are <strong>modular monoliths</strong>, each module's RabbitMQ consumers running as their own Deployment.",
        },
        {
          id: "tdd",
          lead: "Testing",
          text: "Wrote the <strong>TDD testing guideline</strong> followed across <strong>16 microservices</strong>, with tests and <strong>SonarQube</strong> quality gates in GitLab CI.",
        },
        {
          id: "migration",
          lead: "Data Migration",
          text: "Built a <strong>resumable, job-queue-based migration pipeline</strong> moving an organization's projects, teams, tasks and attachments from a legacy tool into Padmasana, with rate-limited workers, retries and ordered import.",
        },
        {
          id: "ingestion",
          lead: "Hierarchical Import",
          text: "Imported nested parent/child tasks with a <strong>two-pass recursive seeding step</strong> in bounded batches, preserving relationships without foreign-key violations.",
        },
        {
          id: "rbac",
          lead: "Multi-Tenancy",
          text: "Designed <strong>multi-schema tenant isolation</strong> and <strong>runtime-configurable RBAC</strong> for IBMS (Intelligent Business Management System), a multi-tenant SaaS in development for external customers.",
        },
        {
          id: "subscription",
          lead: "Shared Billing Service",
          text: "Built a <strong>reusable subscription service</strong> on Stripe: plans managed centrally, <strong>webhooks</strong> keep subscription state in sync and failed payments are retried, so new products don't build their own billing.",
        },
        {
          id: "salon",
          lead: "New Product",
          text: "Designed and built a <strong>multi-tenant salon booking SaaS</strong> from scratch, with Stripe for both platform subscriptions and customer payments.",
        },
        {
          id: "saga",
          lead: "Long-Running Workflows",
          text: "Built a <strong>database-level saga mechanism</strong> to run long, multi-step survey processes reliably without an external orchestrator.",
        },
        {
          id: "openfga",
          lead: "Authorization",
          text: "Implemented fine-grained, relationship-based access control in Padmasana with <strong>OpenFGA</strong>.",
        },
        {
          id: "padmasana",
          lead: "Modular Monolith",
          text: "Built Padmasana, an internal Jira/Asana-style collaboration tool, as a <strong>modular monolith</strong> with schema-level module boundaries, per-module consumers and Socket.IO real-time collaboration.",
        },
        {
          id: "encryption",
          lead: "Data Security",
          text: "Added <strong>encryption at the MongoDB layer</strong> so direct database access never exposes readable exam data.",
        },
        {
          id: "virtualization",
          lead: "Frontend Performance",
          text: "Removed lag on <strong>React/Next.js</strong> screens with 1,500+ interactive cells via <strong>row virtualization</strong>.",
        },
        {
          id: "requirements",
          lead: "Requirements to Design",
          text: "Ran <strong>event-modeling and event-storming</strong> sessions with product, design and QA to turn business requirements into system designs for IBMS and Padmasana, and checked design prototypes for feasibility before build.",
        },
        {
          id: "lead",
          lead: "Leadership",
          text: "Oversee <strong>6 teams of 4–5 engineers</strong>: own technical design and RFCs, and run inter-team communication between UI, QA and development under the company SOP.",
        },
      ],
    },
    {
      id: "rootnode",
      company: "Root Node Studio",
      role: "Freelance Full-Stack Engineer (Part-time, contract)",
      location: "Remote",
      url: "https://www.rootnodestudio.com/work",
      dates: "2025 – Present",
      bullets: [
        {
          id: "buck-ownership",
          lead: "Buck (US)",
          text: "On a <strong>live-streaming platform for fitness creators</strong>, built the web features for <strong>live streaming and chat on Agora</strong>, creator profiles, coupons and <strong>ad revenue</strong>, with <strong>BullMQ</strong> background jobs.",
        },
        {
          id: "maity-platform",
          lead: "Maity (Germany)",
          text: "Built the <strong>AI marketing-video studio</strong> platform (<strong>Next.js</strong> app, <strong>Node.js/Express/MongoDB</strong> API, admin panel) around the team's AI generation pipelines: team workspaces, social video sharing via Outstand and <strong>PostHog</strong> analytics.",
        },
        {
          id: "maity-billing",
          lead: "Maity Billing",
          text: "Built <strong>credit-based billing</strong>: <strong>Stripe</strong> subscriptions, top-ups and coupons, per-operation pricing with <strong>idempotent</strong> requests, and refunds for failed jobs.",
        },
        {
          id: "maity-access",
          lead: "Maity Platform",
          text: "Added per-user <strong>feature access control</strong>, an AI campaign planner and admin cost reporting.",
        },
        {
          id: "maity-engagement",
          lead: "Maity Engagement",
          text: "Designed the experience around <strong>long-running AI video jobs</strong> so users stay engaged while results render.",
        },
      ],
    },
  ],

  /* ---- Skills (groups; each preset picks which ones and in what order) ---- */
  skills: {
    "Languages": "TypeScript, JavaScript, Rust, Python, SQL",
    "Backend & Architecture": "Node.js, NestJS, Express, Microservices, RabbitMQ, BullMQ, Inbox/Outbox, Multi-Tenancy, Stripe, REST, WebSockets, DDD, CQRS",
    "Databases & Storage": "PostgreSQL, MongoDB, Redis, Schema-per-Tenant Isolation",
    "Frontend": "React, Next.js, TypeScript, Redux Toolkit, Tailwind CSS, list virtualization",
    "DevOps & Delivery": "Docker, Kubernetes (namespaces, Ingress, TLS, CronJobs), GitLab CI/CD, Linux, Acens Cloud (Spain)",
    "Testing & Quality": "TDD, Jest, unit and integration tests, SonarQube",
    "Systems (hobby, Rust)": "Tokio (async Rust), HTTP reverse proxying, RESP protocol",
    "Integrations & Payments": "Stripe (subscriptions, webhooks), Agora (live video), CRM integrations, Socket.IO, OpenFGA",
    "Applied AI": "LLM integration (OpenAI, Gemini, Ollama), vision models, Chrome extensions, Tauri desktop apps",
  },

  /* ---- Projects ---- */
  projects: [
    {
      id: "bookshelf-tutor",
      name: "Bookshelf Tutor",
      tech: "Rust, Tauri, Ollama, SQLite",
      github: "https://github.com/UTTAMGUPTA2712/bookshelf-tutor",
      text: "Desktop app that turns PDF books into a tutor: quizzes you on each chapter and reviews every answer with the pages to re-read. Runs <strong>offline on local models</strong> or with your own API key.",
    },
    {
      id: "load-balancer",
      name: "HTTP Load Balancer (hobby)",
      tech: "Rust, Tokio, hyper",
      github: "https://github.com/UTTAMGUPTA2712/load-balancer",
      text: "Async <strong>HTTP (Layer-7) reverse proxy</strong> in Rust with six pluggable strategies: round robin, weighted round robin, least connections, IP hash, URL hash and random.",
    },
    {
      id: "redis-lite",
      name: "Redis Lite (hobby)",
      tech: "Rust, Tokio, RESP",
      github: "https://github.com/UTTAMGUPTA2712/redis_lite",
      text: "Async key-value server in Rust that speaks a subset of the <strong>Redis RESP protocol</strong> (GET, SET, DELETE, PING), with key expiry and optional file persistence.",
    },
    {
      id: "axon",
      name: "Axon",
      tech: "Chrome MV3, Vision models",
      url: "https://axon-ai-assistant.vercel.app/",
      text: "Free Chrome extension on the Chrome Web Store: summarizes the current page, answers questions about it and fills forms from your profile. Bring-your-own API key.",
    },
    {
      id: "codemind",
      name: "CodeMind",
      tech: "Tauri, Next.js, Local LLMs",
      github: "https://github.com/UTTAMGUPTA2712/codemind",
      text: "Semantic search and AI chat over a local codebase on <strong>local models</strong>, so source code never leaves the machine.",
    },
    {
      id: "ulearn",
      name: "ULearn",
      tech: "Next.js, MDX",
      url: "https://ulearn-it.vercel.app/",
      text: "Open learning site I write and maintain; each topic is an MDX folder that generates its own routes, sitemap and structured data.",
    },
    {
      id: "socket-io-connector",
      name: "Socket.IO Connector",
      tech: "React, TypeScript",
      url: "https://socket-io-connector.vercel.app/",
      text: "Browser-based Socket.IO client for testing real-time backends.",
    },
  ],

  /* ---- Education ---- */
  education: [
    {
      institution: "Lovely Professional University",
      area: "Computer Science & Engineering",
      studyType: "B.Tech",
      dates: "2020 – 2024",
      score: "7.86 CGPA",
    },
  ],

  /* ---- Certificates (show: false keeps it on file but off the CV) ---- */
  certificates: [],
};
