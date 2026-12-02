# Career Path Report — Uttam Gupta

**Location:** Delhi, India
**Phone:** +91 9773706266
**Email:** uttamgupta2712@gmail.com
**Portfolio:** uttamgupta2712.is-a.dev
**GitHub:** github.com/UTTAMGUPTA2712
**LinkedIn:** [linkedin.com/in/uttam-gupta-a185a8239](https://www.linkedin.com/in/uttam-gupta-a185a8239/)

**Target roles:** mid-senior Backend and Full-Stack Engineer (headline: "Backend & Full-Stack Engineer").

**Employer:** Zenmonk Software And Services ([zenmonk.tech](https://zenmonk.tech)) — the technology subsidiary of FUNIBER. It builds products for the parent group (academic tools, project management, residency management) as well as new SaaS products (business management, salon booking). The work is not EdTech only.
**Tenure:** June 2023 – Present

---

## 1. Role Progression

```
Intern (June 2023) → Full Stack Developer (Sept 2023) → Team Coordinator (Full Stack Developer) (Sept 2024) → Team Lead (Full Stack Developer) (April 2025) → Software Architect (August 2026)
```

Four promotions occurred within just over three years — internally framed as "Career Velocity: Associate → Senior levels."

---

## 2. Roles & Responsibilities by Title

### 2.1 Intern
Onboarding to the stack and codebase; supervised, scoped ticket work.

### 2.2 Full Stack Developer
Individual-contributor ownership of features end to end across frontend and backend, built to the organization's backend standards (DDD, SOLID, CQRS) and frontend standard (Feature-Sliced Design). Work at this level was execution-focused: shipping and optimizing features on specific products — most visibly the Question Management Bank processing pipeline and the Attendance Control App's virtualization fix.

### 2.3 Team Coordinator (Full Stack Developer)
Retained hands-on development while taking on coordination of an own team of 5–6 engineers — sequencing that team's work against UI/UX, QA, and Product inputs, and running early technical-feasibility checks on design prototypes before build started, to keep feedback loops short. Scope was limited to the one team, not organization-wide delivery.

### 2.4 Team Lead (Full Stack Developer)
Same team scope as Team Coordinator — the same 5–6 engineers, not a larger headcount. The promotion added project ownership plus technical and architectural authority rather than a bigger team. Responsibilities at this stage:
- Owning the project end to end — accountable for its delivery, not just a slice of implementation.
- Owning technical design and RFCs for the team's work.
- Driving adoption of engineering practices that went on to become organization-wide standards — the Resilient Message Handling (inbox/outbox) pattern, and the DDD/SOLID/CQRS/FSD conventions.
- Leading architecture on the team's most complex systems directly — multi-tenancy and dynamic RBAC design on IBMS, and the domain modeling/event storming behind Padmasana.
- Mentoring the 5–6 person team through code review and pairing.
- Managing inter-team collaboration between the team and the UI/UX and QA teams.
- Translating business requirements into technical deliverables via event modeling — the discovery layer upstream of architecture decisions on IBMS and Padmasana.

### 2.5 Software Architect
Scope moved from single-team technical authority to organization-wide architecture ownership. Now oversees 6 teams of 4–5 engineers each and runs inter-team communication between the UI, QA and development teams under the company SOP. Three efforts define this stage so far:
- Designed and executed a full legacy-data-migration pipeline into Padmasana (Section 3.5) — end to end, from extraction architecture through phased production rollout.
- Architected a new product line from the ground up — a multi-tenant salon booking platform (Section 3.6) — rather than extending an existing one.
- Architected a generic subscription service (Section 3.7) designed to be shared across products, so no product has to re-implement its own payment and plan flow.

---

## 3. Scope of Work by Project

The products below are a selected, representative set — not the full list of what has been built. The first five (3.1–3.5) were built by Zenmonk for FUNIBER (the parent organization, an international higher-education group). Three of them are academic tools (Question Management Bank, Attendance Control App, Survey Builder). Padmasana (3.5) is a general project-management tool, and IBMS (3.1) is still in development and is being built mainly to sell to outside organizations. They were chosen as the clearest, highest-impact examples of the range of work; the remaining projects follow the same architectural and delivery standards described in Section 4. The sixth (3.6) is a new product line outside the education domain, and the seventh (3.7) is a shared service designed for use across products; both were architected at the Software Architect stage.

### 3.1 IBMS (Intelligent Business Management System) *(in development)*
**What it is:** A multi-tenant business-management SaaS, being built mainly to be sold to outside organizations, each tenant with its own isolated data and access rules.
- Architected multi-tenancy across the platform.
- Built a dynamic RBAC system (runtime-configurable, not hardcoded).
- Designed organization-level data isolation using a multi-schema approach, with per-organization customization.

### 3.2 Question Management Bank
**What it is:** A repository system for creating, storing, and managing exam/assessment question sets at scale, for academic use.
- Cut a 10,000+ document import from 30+ minutes to 15 seconds in two steps: batching the writes brought it to about 5 minutes; then processing groups on worker threads, moving CPU-heavy encryption/decryption into database plugins, and building each batch in memory for a single bulk write brought it to about 15 seconds.
- Implemented MongoDB database-level encryption so that direct database access does not expose readable data, independent of the application layer.

### 3.3 Attendance Control App
**What it is:** An attendance-tracking application for recording and managing student/staff presence data.
- Resolved DOM lag on data-heavy screens by implementing virtualization for 1,500+ clickable and anchor-based cells, rendering only visible rows to cut DOM overhead and interaction latency.

### 3.4 Survey Builder
**What it is:** A tool for creating and running academic surveys (e.g. course/student feedback), including handling of long-running survey/response-collection processes.
- Built an internal, database-level mechanism that replicates Saga-pattern behavior to manage long-running processes reliably, without relying on an external orchestration framework.

### 3.5 Padmasana
**What it is:** An internal project/task management and team collaboration tool for the organization — functionally comparable to Asana, Miro, and Jira, adapted to the organization's specific workflows.
- Ran event modeling and event storming to map the product domain.
- Reverse-engineered relevant workflows from Asana, Miro, and Jira, then adapted and distributed the resulting features across the product's domains for implementation.
- Built as a modular monolith, with module separation enforced at the schema level rather than split into separate services.
- Built real-time collaboration via Socket-based communication, within a clean, layered application architecture.
- Implemented fine-grained authorization with **OpenFGA** (relationship-based access control).

**Legacy data migration into Padmasana (August 2026 onward, as Software Architect):** to seed Padmasana with the organization's existing project history, architected and built a pipeline that pulls data (projects, teams, tasks, attachments) from a legacy third-party project-management tool and migrates it into Padmasana.
- **Extraction, job-queue style:** a durable, resumable extraction layer that snapshots source data locally rather than depending on a live connection to the source system throughout the process, with newly-discovered nested data enqueued as follow-up jobs instead of fetched inline.
- **Multi-threaded job runner:** a separate runner drains the job queue in parallel, with handling in place to work within the source API's rate limits.
- **Resilience:** a retry mechanism for failed jobs (rate-limit, permission, and missing-reference cases), plus a job-status CLI for visibility into queue state.
- **Deferred attachment handling:** attachments are downloaded in a separate follow-up pass rather than during the initial extraction, to keep load on shared infrastructure manageable, then published to the organization's own storage.
- **Transform:** a formatting pass reshapes the raw source data into Padmasana's data model, extracting mentions and embedded links out of free-text fields into structured fields along the way.
- **Phased, ordered import:** migrated in dependency order — users, then teams, then boards, then tasks — bulk-imported in bounded batches, with parent/child task relationships handled via a two-pass recursive seeding step. The full sequence was validated end-to-end against a staging database before running against production.

### 3.6 Salon Booking Platform *(new product, architected August 2026 onward)*
**What it is:** A new multi-tenant SaaS product — separate from the five FUNIBER products above — where individual salons register, get their own salon website, and let their customers book either a specific service or a specific stylist/professional.
- Architected the product end to end as a net-new build, not an extension of an existing platform.
- Integrated Stripe across two distinct billing surfaces: the platform's own subscription revenue (salons paying to use the SaaS) and tenant-level payments for the services a salon's own customers book.

### 3.7 Subscription Service *(shared platform service, architected as Software Architect)*
**What it is:** A generic, reusable subscription and billing service (one service, built once) designed to be shared across the organization's products, so each product doesn't have to build its own payment and plan flow.
- Designed the service around Stripe for payment processing, with plans and subscriptions managed centrally rather than per product.
- Implemented Stripe webhooks to confirm payments and keep subscription state in sync.
- Implemented a retry mechanism for failed payments.

---

## 4. Organization-Wide Engineering Contributions

Work that isn't scoped to a single product but applies across all of them:

- **Deployment:** every project runs on Kubernetes on Acens Cloud (a Spain-based cloud provider), one namespace per project with its own TLS config. GitLab CI pipeline: build → test → SonarQube → submit test report → deploy. Only the Next.js frontend is exposed through an Ingress; backends are private and reached over internal cluster networking.
- **Architecture shift:** new projects moved from microservices to a modular monolith in 2025 (existing projects unchanged). Each module keeps its own boundary and runs its message consumers as a separate Kubernetes Deployment; the outbox dispatcher runs as a Kubernetes CronJob.
- **Testing:** TDD on company projects, with tests for every entity, handler, controller, processor and third-party integration, run in CI alongside SonarQube.
- **Resilient Message Handling:** implemented the inbox/outbox pattern on RabbitMQ as the organization's standard approach to reliable messaging; now used across 16 microservices, alongside the TDD testing guideline.
- **Backend architecture standard:** Domain-Driven Design, SOLID principles, and CQRS applied across backend projects.
- **Frontend architecture standard:** Feature-Sliced Design (FSD) applied across frontend projects.

---

## 5. Work Outside the Primary Employer

Two categories, both documented on the portfolio site but distinct in nature: paid freelance/client work, and self-directed personal projects.

### 5.1 Freelance / Client Work

| Project | Description | Problem Addressed | Stack | Live Link |
|---|---|---|---|---|
| **Buck** (via Root Node Studio, part-time, 2025 – present) | Live-streaming platform for fitness creators (US) | Three-person team; built the web features for live streaming and chat (Agora), creator profiles, coupons and ad revenue, with BullMQ jobs (mobile app and other web features by teammates) | Next.js, Agora, BullMQ, Stripe | [live.buckstreaming.com](https://live.buckstreaming.com) |
| **Maity** (via Root Node Studio, part-time, 2025 – 2026) | AI studio for on-brand marketing videos and campaigns (Germany) | Three-person team; built the whole platform except the LLM pipelines and client handling (done by teammates): team workspaces, credit-based billing (Stripe subscriptions, top-ups, coupons, idempotent per-operation pricing, refunds), social video sharing via Outstand, PostHog analytics, engagement during long-running jobs, feature access control, campaign planner, admin cost reporting | Next.js, Node.js/Express, MongoDB, Stripe | [maity.pro](https://maity.pro) |

Both were client engagements through Root Node Studio, delivered by a three-person team. On Maity I built the platform apart from the LLM pipelines; on Buck, the live-streaming, chat, creator-profile, coupon and ad-revenue features.

### 5.2 Personal Projects

| Project | Description | Problem Addressed | Stack |
|---|---|---|---|
| **Axon** | Free Chrome extension on the Chrome Web Store, vision-to-action layer | Automates web workflows — form-filling and content scraping — by having GPT-4o Vision interpret the page directly rather than relying on brittle DOM selectors | GPT-4o Vision, Chrome Extension API |
| **CodeMind** | Offline semantic search and AI chat over local codebases | Enables natural-language queries against a codebase without transmitting source code to the cloud | Tauri, Next.js, local LLMs |
| **Local Lens** | Privacy-first OCR and object detection, fully offline | Vision inference (OCR, ResNet50 object detection) with no network calls; all processing runs on-device | Rust, ONNX Runtime, ResNet50 |
| **Redis Lite** | Hobby: async key-value server speaking a subset of Redis RESP (GET/SET/DELETE/PING), with key expiry and file persistence | Learning exercise in protocol parsing and async Rust | Rust, Tokio, RESP |
| **Rust Load Balancer** | Hobby: async HTTP (Layer-7) reverse proxy | Six pluggable strategies: round robin, weighted round robin, least connections, IP hash, URL hash, random | Rust, Tokio, hyper |
| **FileBridge** | Turns a local folder into a file-sharing server | Cross-device file I/O via QR-code pairing without a cloud intermediary | Node.js, networking |
| **Ask AI Web** | Chat interface for LLMs and custom GPTs | Streaming responses and conversation-history management over multiple LLM backends | Next.js, Vercel AI SDK, Tailwind |

**Note:** personal projects are hobby work, mostly built with AI coding agents (design and review by Uttam).

**Observed pattern:** the personal-project set skews toward offline-first/privacy-first systems work (CodeMind, Local Lens, FileBridge) and Rust learning projects (Redis Lite, Rust Load Balancer) — self-directed exploration distinct from both the client work in 5.1 and the enterprise product work at the primary employer. Applied AI (Axon, CodeMind) is a recurring thread here, separate from the applied-AI work done for a client (Maity).

---

## 6. Education

- **B.Tech, Computer Science & Engineering** — Lovely Professional University, 2020–2024, 7.86 CGPA
- Class XII — Holy Angels Sr. Sec. School, 92% aggregate

---

## 7. Summary

Five distinct products, all built for FUNIBER through its technology subsidiary Zenmonk — IBMS, Question Management Bank, Attendance Control App, Survey Builder, and Padmasana — sit under a single, consistent engineering foundation: DDD/SOLID/CQRS on the backend, FSD on the frontend, inbox/outbox messaging org-wide, and a standardized Kubernetes/Docker/GitLab CI/CD deployment pipeline across all of them.

The role progression tracks a shift from single-product execution (Question Management Bank, Attendance Control App) to cross-product architecture ownership (IBMS's multi-tenancy/RBAC design, Padmasana's domain modeling, and setting the org-wide messaging and architecture standards used everywhere else), and now, at the Software Architect stage, to organization-wide scope beyond any single product team — a legacy-data-migration pipeline into Padmasana (job-queue-driven extraction, rate-limit-aware parallel processing, phased production rollout), a new multi-tenant salon booking platform architected from scratch, and a generic Stripe-based subscription service designed to be shared across products.

Outside the primary employer, two different bodies of work exist side by side: freelance client platforms (Buck, Maity) delivered end-to-end with full ownership, and self-directed personal projects that run on a different axis entirely — systems programming (Rust) and offline/local-first AI. The freelance work is closest in shape to the day job (product ownership, real users, deployment); the personal projects are closer to R&D, relevant when targeting roles with a systems or AI-infrastructure emphasis rather than pure product engineering.
