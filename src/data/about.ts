export interface Contribution {
  title: string;
  why: string;
  what: string;
  how: string;
}

export interface Experience {
  company: string;
  role: string;
  tenure: string;
  logo?: string;
  link?: string;
  contributions: Contribution[];
}

export interface WorkingPrinciple {
  title: string;
  description: string;
}

export const workingPrinciples: WorkingPrinciple[] = [
  {
    title: "Lead with the outcome",
    description:
      "Start with the user problem and the impact, then explain the system design, architecture, and trade-offs. Technical depth is most useful when it helps people make better decisions.",
  },
  {
    title: "Make the reliable path the easy path",
    description:
      "Good system design removes repeated judgment calls: boring deployments, observable services, simple CI/CD, and automation that behaves predictably.",
  },
  {
    title: "Use AI with a human in the loop",
    description:
      "AI is a strong research and thinking partner when it can see the right telemetry and context. High-stakes changes still require human review, explicit boundaries, and ownership.",
  },
];

export const writingProfile = {
  title: "Learning in public",
  description:
    "I write from experiments rather than certainty: starting with a question, trying something unfamiliar, then going deep on what actually happened. The collection spans system design, AI, Kubernetes, databases, Kubmin, home-server experiments, and quantum computing.",
  url: "https://dipankar-das.com/blog/",
};

export const experiences: Experience[] = [
  {
    company: "Viamagus",
    role: "Lead DevOps Engineer",
    tenure: "Nov 2026 - Present",
    logo: "/img/experience/viamagus.webp",
    link: "https://viamagus.com",
    contributions: [
      {
        title: "Client DevOps Delivery & Standardization",
        why: "Client engagements were being delivered with practice that varied per engineer and per project, which made handovers and quality unpredictable.",
        what: "Leading DevOps delivery for client engagements, with ownership of standardization and the implementation of engineering best practices.",
        how: "Standardizing delivery practice across engagements and driving adoption of those practices in day-to-day work.",
      },
    ]
  },
  {
    company: "Green Software Foundation",
    role: "Assembly Participant - OpenTelemetry SCI",
    tenure: "Jul 2026 - Present",
    logo: "/img/experience/green-software-foundation.webp",
    link: "https://greensoftware.foundation/",
    contributions: [
      {
        title: "SCI for OpenTelemetry Semantic Conventions",
        why: "The OpenTelemetry and green software communities needed a shared, consensus-based approach for representing the Software Carbon Intensity (SCI) specification, an ISO standard, in OpenTelemetry semantic conventions.",
        what: "Represented ksctl/Kubmin as one of 40 practitioners, maintainers, and researchers contributing to the Green Software Foundation's SCI for OpenTelemetry blueprint. The Assembly is defining the design decisions needed to turn SCI into draft semantic conventions for review by the OpenTelemetry Semantic Conventions SIG. Contributed to discussions that reached consensus on Topic 1: Scope and Use Cases, including the \"Improve, Then Compare, Then Adapt\" approach, which prioritizes optimizing workloads first, followed by cross-provider comparison and real-time workload placement.",
        how: "Participated in the Assembly's Discover, Deliberate, and Decide process, contributing a platform-builder perspective to the proposed standard for software carbon telemetry. This work is related to Kubmin's infrastructure efficiency and sustainability capabilities for Kubernetes workloads; Topics 2 and 3 are in progress.",
      },
    ],
  },

  {
    company: "infai & infaiw",
    role: "Creator & Maintainer (Open Source)",
    tenure: "Apr 2026 - Present",
    logo: "/img/experience/infai.svg",
    link: "https://infai.dipankar-das.com/",
    contributions: [
      {
        title: "infai — Local LLM Inference Control Plane",
        why: "Running local models meant a different set of flags per engine and no way to know whether a model would actually fit the machine before launching it.",
        what: "Built a terminal control plane that treats model, engine, and config as one profile shape — the same control surface for llama.cpp and vLLM — and runs several models at once with live tokens/sec alongside CPU, RAM, and VRAM telemetry.",
        how: "Shipped as a single Go binary for macOS and Linux, with GGUF downloads from Hugging Face and a hardware-fit check that runs before launch instead of after a failed load.",
      },
      {
        title: "infaiw — Agent Harness with Approval Gates",
        why: "Agent work was tied to the terminal session that started it, and delegated subagent output counted without being verified.",
        what: "Built an agent harness that runs as a background service, so sessions keep going after the terminal closes and several clients can attach to the same one.",
        how: "Sidecar loops delegate to subagents that must pass an acceptance check, sessions live on durable branching timelines, and risky actions wait for human approval. MCP, a skill library, and evals are built in.",
      },
    ],
  },
  {
    company: "Kubmin - Ksctl",
    role: "Founder & Principal Engineer",
    tenure: "Jun 2025 - Present",
    logo: "/img/experience/kubmin-logo.webp",
    link: "https://ksctl.com/product/kubmin/",
    contributions: [
      {
        title: "Research on Software Sustainability Metrics",
        why: "Kubmin's workload intelligence required defensible choices about data sources, aggregation windows, formulas, algorithms, and the provenance of sustainability measurements.",
        what: "Researched the scope, calculation methods, configuration model, and provenance requirements for Software Carbon Intensity, embodied carbon, and carbon intensity measurements.",
        how: "Evaluated the underlying assumptions and measurement pipeline so Kubmin's sustainability scores and recommendations can be explained, reproduced, and connected to their source data.",
      },
      {
        title: "Distributed Orchestration Engine",
        why: "Managing Kubernetes cluster lifecycles across AWS and Azure required a reliable, cloud-agnostic solution without heavy infrastructure overhead.",
        what: "Architected a Go-based cloud-agnostic provisioning engine for full Kubernetes lifecycle management.",
        how: "Built a high-availability state layer with Turso (Edge SQLite) and Redis, enabling idempotent cluster operations with a minimal infrastructure footprint.",
      },
      {
        title: "Event-Driven Task Orchestration with NATS",
        why: "Long-running infrastructure tasks needed guaranteed execution without introducing the operational burden of heavy frameworks like Temporal.",
        what: "Developed a lightweight event-driven state machine using NATS JetStream.",
        how: "Implemented custom NAK/ACK and retry logic ensuring 100% task reliability during long-running cluster operations while keeping the system operationally simple.",
      },
      {
        title: "Relationship-Based Access Control (ReBAC)",
        why: "Flat RBAC couldn't model the complex sharing hierarchies needed for multi-tenant teams across shared infrastructure.",
        what: "Implemented a full Relationship-Based Access Control system using Authzed (SpiceDB).",
        how: "Designed a hierarchical model spanning Org, Cluster, and Workload levels, enabling fine-grained permission enforcement and quota management across distributed engineering teams.",
      },
      {
        title: "Workload Intelligence & Cost Tracking",
        why: "Teams had no per-workload visibility into what each deploy actually costs in money, energy, and compute — waste compounded silently with every release.",
        what: "Built a per-workload cost and efficiency tracking engine powered by Kepler (CNCF) with SCI/SEE sustainability scoring aligned to the Green Software Foundation. Includes per-image-version deep profiling (hourly SCI, energy, CPU, memory, cost per image tag) and release-over-release efficiency diff.",
        how: "Surfaces idle workloads, overprovisioned containers, and efficiency regressions between deployment versions — with dollar amounts attached and the specific change that would realize each one. Classifies each workload as CPU-bound, memory-bound, general, or resource-starved from runtime behavior. Compares workload costs across regions and instance types.",
      },
      {
        title: "Durable Workload Intelligence & Carbon Accounting",
        why: "Workload cost, energy, and carbon metrics needed to remain queryable and comparable after the active observation window ended. Cache-based accumulation was not sufficient for reliable historical analysis.",
        what: "Redesigned Kubmin's workload analysis pipeline around durable hourly records and snapshot finalization, adding operational and embodied carbon completeness tracking, provenance, retention controls, and image-level workload analysis.",
        how: "Built a database-backed snapshot workflow using NATS and scheduled finalization, migrated analysis to relational records, added transactional updates and retry handling, and extended the frontend with workload detail, energy insight, and container/image views.",
      },
      {
        title: "AI-Agents Orchestration",
        why: "Platform delivery velocity needed to scale without proportionally growing the team.",
        what: "Orchestrated AI agents (Claude Code, Gemini CLI) into the core development workflow to autonomously handle well-scoped engineering tasks.",
        how: "Leveraged agentic patterns — task decomposition, tool use, and iterative feedback loops — to boost team productivity by 40% while maintaining high code quality and architectural consistency.",
      },
      {
        title: "Guided Observability",
        why: "Teams had monitoring stacks but no automated way to wire telemetry (metrics, logs, traces, energy) into workload cost and efficiency decisions. The gap between existing observability and actionable cost intelligence was manual glue work.",
        what: "Designed an OpenTelemetry-native Guided Observability system for Kubmin — deploy missing backends or connect to existing Prometheus, Tempo, Loki, and Grafana stacks. Configures an in-cluster OTel Collector bridge for OTLP gRPC/HTTP alongside Kepler for energy attribution.",
        how: "Built a setup workflow during cluster create/import that always installs the Kubmin agent, Kepler, Gateway API, and OTel Collector — while optionally deploying or connecting to existing monitoring backends. Wires telemetry into Kubmin's cost and efficiency ledger automatically, so metrics, logs, traces, and energy data support the same workload decisions.",
      },
      {
        title: "Existing Cluster Import",
        why: "Teams running existing Kubernetes clusters (EKS, AKS, GKE, self-managed) couldn't add Kubmin's workload intelligence without migrating to a new cluster.",
        what: "Built cluster import support for EKS, AKS, GKE Standard, and kubeconfig-based self-managed clusters — installing Gateway API CRDs, Kubmin agent, Kepler, and OTel Collector during the automated import workflow.",
        how: "Implemented cloud-provider discovery for managed clusters (by cloud and region) and kubeconfig-based auth for self-managed clusters. The import workflow installs all required components programmatically, preserving the existing infrastructure ownership while adding workload intelligence on top.",
      },
      {
        title: "Workload Recommendation Engine",
        why: "Teams had no structured way to understand the true profile of their running workloads — efficiency waste, energy consumption, and resource behaviour were all invisible.",
        what: "Developed a recommendation system that detects idle workloads, overprovisioned containers, and temporal waste patterns — each with dollar amounts attached. Quick Wins are ranked by estimated monthly savings and name the specific change that would realize each one.",
        how: "Built profiling pipelines that compare workload efficiency across deployment versions (cost, energy, CPU, memory, SCI score), and surface regional cost optimization opportunities.",
      },
    ],
  },
  {
    company: "rtCamp",
    role: "DevOps Engineer",
    tenure: "Jan 2024 - Oct 2026",
    logo: "/img/experience/rtcamp.webp",
    link: "https://rtcamp.com",
    contributions: [
      {
        title: "Infrastructure as Code & Cloud Migration — Enterprise Client",
        why: "An enterprise client's AWS infrastructure needed consistent, reviewable configuration across development, staging, and production environments.",
        what: "Migrated and standardized AWS S3, CloudFront, and WAF configurations across development, staging, and production into Terraform, achieving zero configuration drift and zero downtime during the migration.",
        how: "Established a multi-environment GitOps workflow with plan-review-apply procedures to make infrastructure changes repeatable and reviewable.",
      },
      {
        title: "Centralized Logging & Evidence-Grounded Reporting",
        why: "Server and application logs needed a centralized investigation workflow for WordPress, Frappe, and custom applications.",
        what: "Built a centralized log intelligence pipeline using Fluent Bit, OpenTelemetry Collector, Loki, Grafana, and an AI agent harness. The system normalizes logs from multiple sources, deduplicates routine noise such as rate-limit events, and produces hourly summaries of application problems.",
        how: "Standardized logs into a common OpenTelemetry schema, used low-cardinality Loki labels and deterministic log counts, and connected prepared evidence to an MCP-enabled AI agent. Deduplicated input and delegated preprocessing to UNIX tools, making analysis nearly 2x faster and reducing token usage by 70%.",
      },
      {
        title: "Internal CI/CD with GitHub ARC Runners",
        why: "Container-based CI workloads needed isolated, reproducible build environments and autoscaling runner capacity.",
        what: "Migrated the self-hosted runner platform to Kubernetes-based GitHub Actions Runner ScaleSets with monitoring and autoscaling support.",
        how: "Gradually shifted private repositories to the new runner platform with zero CI/CD downtime, updating the necessary GitHub Actions workflows to simplify execution. The migration reduced unexplained pipeline failures, improved maintainability, and brought the developer experience closer to GitHub-hosted ubuntu-latest runners.",
      },
      {
        title: "Cloud-Native Scaling & Observability — Global FinTech Client",
        why: "A global FinTech client's Frappe/ERPNext platform needed scalable deployments and full-stack runtime visibility.",
        what: "Migrated the platform to a distributed Kubernetes cluster and implemented full-stack OpenTelemetry instrumentation.",
        how: "Decomposed the monolith into individual services and migrated to Kubernetes — gaining autohealing, rolling deployments, and the broader ecosystem benefits. Layered OTel logs, traces, and metrics across the stack while deliberately keeping the architecture as simple as possible to reduce operational overhead.",
      },
      {
        title: "Cloud FinOps & Cost Engineering",
        why: "Background jobs and scheduled workloads needed resource allocation aligned with their execution patterns rather than always-on capacity.",
        what: "Achieved a 20% reduction in cloud OpEx across Kubernetes compute.",
        how: "Engineered specialized Node Groups with Spot Instances and implemented scale-to-zero logic for background and cron workloads, eliminating idle resource waste while maintaining throughput.",
      },
      {
        title: "Product Engineering — EasyDash / EasyEngine",
        why: "WordPress/PHP provisioning needed a repeatable deployment workflow to support product delivery.",
        what: "Co-developed the cloud provisioning backend for EasyDash / EasyEngine.",
        how: "Built automated provisioning and deployment workflows using Python, Terraform, and Ansible.",
      },
      {
        title: "Developer Experience & CI Optimization",
        why: "Shared CI runners were creating queue bottlenecks and long wait times that disrupted engineering flow across teams.",
        what: "Optimized GitHub Self-Hosted Runners across the organization.",
        how: "Applied resource-aware labeling and multi-container environments, drastically reducing CI/CD wait times and improving overall build reliability.",
      },
      {
        title: "MariaDB Operations & Disaster Recovery — Global FinTech Client",
        why: "The same global FinTech client's MariaDB operations required coordinated replication, maintenance, and recovery procedures alongside the platform modernization work.",
        what: "Contributed MariaDB operational automation and runbooks covering primary/replica setup on Azure, disk snapshots, an independent prepared mariadb-backup recovery path, monitoring, binlog handling, and audit logging.",
        how: "Documented replication-aware maintenance and GTID-aligned recovery procedures, including read-only transitions, query draining, replica-lag checks, ordered shutdown/startup, and post-change health verification.",
      },
      {
        title: "Cross-Platform Access-Offboarding Automation",
        why: "Departing-user access spanned infrastructure and application platforms, making manual cleanup repetitive and easy to miss.",
        what: "Contributed Python automation for access removal across infrastructure and SaaS platforms.",
        how: "Implemented dry-run support, atomic updates, and post-change verification to support reviewable offboarding workflows.",
      },
      {
        title: "GitHub Actions Runner Governance",
        why: "Runner-selection policy across private repositories needed repeatable checks rather than manual workflow reviews.",
        what: "Contributed scheduled workflow scanning, approved runner-label validation, automated remediation pull requests, and notifications for eligible private repositories.",
        how: "Scoped scans to non-archived, non-mirror private repositories and documented runner selection and failure-safe cleanup. Supported multiple approved runner labels rather than enforcing a single runner type.",
      },
      {
        title: "Email Delivery & Transport-Encryption Observability",
        why: "Email operations needed visibility into delivery problems, failed encryption sessions, and transport-policy reporting gaps.",
        what: "Contributed scheduled TLS-RPT processing with Gmail API retrieval, compressed JSON attachment parsing, deterministic aggregation, and conditional alerts for encryption failures and reporting anomalies.",
        how: "Added SES bounce and complaint reporting with validated AI summaries and a data-only fallback, keeping authoritative counts separate from model-generated interpretation.",
      },
      {
        title: "Scheduled Object-Storage-to-Loki Log Ingestion",
        why: "Managed WordPress edge and origin logs stored in S3 needed to be accessible through the existing Grafana/Loki investigation workflow.",
        what: "Contributed scheduled S3-to-Loki ingestion with manual date and log-type selection, site-based processing, and structured source metadata.",
        how: "Preserved source timestamps and stable stream labels, with batching, retries, temporary-file cleanup, and non-zero exit status on ingestion failure. Retained a scheduled workflow rather than adding a more complex event-driven service.",
      },
    ],
  },

  {
    company: "Viamagus",
    role: "DevSecMLOps Consultant",
    tenure: "Feb 2025 - Apr 2025",
    logo: "/img/experience/viamagus.webp",
    link: "https://viamagus.com",
    contributions: [
      {
        title: "API Security Testing with OWASP ZAP",
        why: "Client web applications and APIs had undetected vulnerabilities posing real regulatory and business risk.",
        what: "Implemented automated API security testing using OWASP ZAP.",
        how: "Deployed a custom proxy to surface SQL injection, MITM, and other OWASP Top 10 risks across the application surface, giving the team actionable findings.",
      },
      {
        title: "Continuous Vulnerability Scanning with Snyk",
        why: "Security issues were caught late in the development cycle, making remediation expensive and disruptive.",
        what: "Integrated Snyk into CI/CD for shift-left vulnerability scanning.",
        how: "Enabled detection and remediation of dependency and code vulnerabilities at pull request level, before they ever reached production.",
      },
      {
        title: "LLM Containerization & Performance Benchmarking",
        why: "The team had no baseline data on containerization efficiency, making optimization decisions purely speculative.",
        what: "Optimized internal LLM-based projects for containerization and produced detailed performance benchmarks.",
        how: "Measured image size, network throughput, and disk I/O to give the team a clear, data-backed picture of real-world efficiency tradeoffs.",
      },
      {
        title: "Scalable LLM Deployment on AWS",
        why: "LLM inference at scale required elastic capacity and strict network isolation without exposing endpoints publicly.",
        what: "Deployed vLLM and Ollama on AWS for production-scale LLM inference.",
        how: "Used Auto Scaling Groups and VPC PrivateLink to deliver secure, elastic inference capacity without public endpoint exposure.",
      },
    ],
  },
  {
    company: "Kubesimplify",
    role: "Ambassador",
    tenure: "Mar 2022 - Jul 2024",
    logo: "/img/experience/kubesimplify.webp",
    contributions: [
      {
        title: "Technical Content & Education",
        why: "Developers onboarding to cloud-native lacked approachable, practical resources for Kubernetes and Go.",
        what: "Authored blogs and tutorials on Kubernetes and Go.",
        how: "Published accessible technical content aligned with real-world use cases for the Kubesimplify community.",
      },
      {
        title: "Live Cloud-Native Sessions",
        why: "Complex topics like cloud-native architecture benefit more from interactive live walkthroughs than static articles.",
        what: "Conducted Twitch live sessions on cloud-native development and Golang best practices.",
        how: "Engaged the community through live demos and real-time Q&A, making advanced topics approachable.",
      },
      {
        title: "Podcast Hosting",
        why: "Cloud-native topics land better in conversation than in documentation, and the community needed someone to run the show.",
        what: "Hosted Kubesimplify podcast episodes on building ksctl (now kli), learning to program and build software, a step-by-step Go tutorial covering real-world programming paradigms, and what to expect from open-source work.",
        how: "Recorded and published the conversations for the Kubesimplify audience, alongside the community blog writeups.",
      },
      {
        title: "Open Source Maintenance",
        why: "The CNCF ecosystem needed reliable, community-maintained tooling for Kubernetes workflows.",
        what: "Maintained and improved Ksctl, contributing to CNCF-aligned open-source tooling.",
        how: "Contributed code, fixes, and documentation to keep the project active and aligned with community standards.",
      },
    ],
  },
  {
    company: "Viamagus",
    role: "DevOps Intern",
    tenure: "Mar 2023 - Sep 2023",
    logo: "/img/experience/viamagus.webp",
    link: "https://viamagus.com",
    contributions: [
      {
        title: "Kubernetes Migration to EKS",
        why: "The existing cluster lacked the scalability and traffic management needed for production workloads.",
        what: "Supported Kubernetes migration to EKS with NGINX Gateway API for traffic management.",
        how: "Configured EKS and set up Gateway API routing rules to handle production-grade traffic reliably.",
      },
      {
        title: "Application Containerization",
        why: "Node.js applications weren't containerized, limiting deployment consistency and portability across environments.",
        what: "Dockerized Node.js applications and migrated the reverse proxy from Apache to NGINX.",
        how: "Wrote Dockerfiles for each service and reconfigured NGINX for improved routing and performance.",
      },
      {
        title: "CI/CD Automation",
        why: "Manual Jenkins job setup for new projects was repetitive and slowed pipeline delivery for the team.",
        what: "Automated Jenkins job creation using a CLI tool.",
        how: "Built a CLI automation layer that provisioned jobs from config, eliminating manual setup overhead.",
      },
      {
        title: "Security & Observability Integration",
        why: "The team had no visibility into vulnerabilities or runtime metrics before production deployments.",
        what: "Integrated Snyk for vulnerability scanning and Prometheus for real-time observability.",
        how: "Configured Snyk in CI for early detection and set up Prometheus scraping for live service metrics.",
      },
      {
        title: "Infrastructure & SSL Automation",
        why: "Manual SSL provisioning and repository management were error-prone and time-consuming at scale.",
        what: "Migrated repositories to AWS CodeCommit and automated SSL provisioning.",
        how: "Set up Let's Encrypt automation for SSL certificates alongside the CodeCommit migration.",
      },
    ],
  },
];

export const skills = {
  "Cloud & Infrastructure": [
    "AWS",
    "GCP",
    "Azure",
    "Kubernetes",
    "Terraform",
    "Helm",
    "ArgoCD",
  ],
  "Programming & Automation": [
    "Go",
    "Python",
    "Bash",
    "Ansible",
    "Docker",
    "Dagger",
    "GitHub Actions",
  ],
  "Security & Observability": [
    "OWASP ZAP",
    "Snyk",
    "Prometheus",
    "Grafana",
    "New Relic",
    "OpenTelemetry",
  ],
  "Sustainability & Efficiency": [
    "Carbon-aware provisioning",
    "Multi-cloud optimization",
    "Resource-efficient ML",
    "Cost observability",
  ],
};

export const languages = [
  "Go",
  "Rust",
  "Python",
  "Java",
  "C",
  "JavaScript",
  "Bash",
];

export const tools = [
  "Kubernetes",
  "Docker",
  "Linux",
  "Git",
  "AWS",
  "Azure",
  "GCP",
  "Terraform",
  "Ansible",
  "Helm",
  "Prometheus",
  "Grafana",
  "Nginx",
  "Jenkins",
];

export interface Achievement {
  title: string;
  year: number;
}

export const achievements: Achievement[] = [
  {
    title: "OSS contributions to Kubernetes, CNCF TAG Green, Kubescape, Monokle, and more",
    year: 2024,
  },
  {
    title: "Invited to GitHub Maintainers repo",
    year: 2024,
  },
  {
    title: "PR Wrangler in sig-docs (Kubernetes)",
    year: 2024,
  },
  {
    title: "Member of Kubernetes and Kubernetes-Sigs Organization",
    year: 2023,
  },
  {
    title: "Winner of Napptive + WeMakeDevs Cloud Native Hackathon (Track 2)",
    year: 2022,
  },
];
