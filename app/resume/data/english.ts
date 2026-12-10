import type { ResumeData } from "./types";

export const englishResume: ResumeData = {
  tabLabel: "AI Full Stack",
  role: "Full-Stack AI Engineer",
  meta: "Enterprise software, AI applications, and workflow tools",
  summary: "I build AI agent workflows, backend services, and web applications for engineering and operations teams. My work covers automotive quotation and functional safety tools, automated embedded C code review, enterprise backup and recovery, and internal customer support agents.",
  advantage: "I work across requirements, implementation, integration, and testing.",
  skillGroups: [
    {
      title: "AI",
      iconKey: "agent",
      skills: ["Python", "LangGraph", "RAG", "FAISS", "Ollama", "Tool Calling", "MCP"],
    },
    {
      title: "Backend",
      iconKey: "backend",
      skills: ["Flask", "FastAPI", "Java", "Spring Boot", "MySQL", "PostgreSQL", "Redis", "Docker"],
    },
    {
      title: "Web",
      iconKey: "frontend",
      skills: ["Vue 3", "React", "Next.js", "TypeScript", "WebSocket", "Socket.IO", "Three.js"],
    },
  ],
  experience: [
    {
      company: "Zhejiang Jiali (Lishui) Industrial Co., Ltd.",
      date: "Oct 2026 - Present",
      role: "AI Agent Engineer",
      desc: "Build AI engineering applications and agent systems for automotive lighting R&D, covering hardware quotation, ISO 26262 functional safety compliance, and automated embedded C driver code review.",
      bullets: [
        {
          label: "Quotation & functional safety assistant",
          text: "Built SOR/FSR RAG parsing with structured fault tolerance, hybrid rule-engine and LLM BOM costing, system block diagram generation, ISO 26262 traceability, and AI observability metrics.",
        },
        {
          label: "Embedded code review agent",
          text: "Led an automated static review agent for automotive C drivers with multi-model routing, adaptive context batching, consistency governance, and Gitea CI / WeCom notification workflows.",
        },
      ],
    },
    {
      company: "Guangzhou Scutech Computer Technology Co., Ltd.",
      date: "Jul 2021 - Jun 2026",
      role: "Web Software Engineer",
      desc: "Developed workflows for enterprise backup, licensing, and internal tools.",
      bullets: [
        { label: "Product development", text: "Worked with backend and backup engine teams to configure jobs, track their status, and investigate failures." },
        { label: "Internal AI delivery", text: "Led the rollout of an internal support agent for after-sales and technical support teams. Built a RAG knowledge base from past tickets, wikis, and SOPs, tuned retrieval thresholds, added citations and offline evaluation, and used Mastra for multi-agent orchestration and SSE streaming in the internal system." },
      ],
    },
  ],
  projects: [
    {
      title: "Automotive Quotation & Functional Safety Assistant (Jiali)",
      stack: "Python / Flask / LangGraph / Pydantic AI / FAISS / Ollama (qwen3.8:27b) / SQLite / Socket.IO",
      desc: "An AI engineering backend for automotive LED lighting quotation and ISO 26262 functional safety compliance, covering SOR/FSR parsing, hardware costing, system block diagram generation, traceability, and compliance package export.",
      bullets: [
        {
          label: "SOR RAG parsing & structured fault tolerance",
          text: "Indexed customer SOR documents in FAISS and ran targeted retrieval across 7 business dimensions with deduplication. Extracted structured fields via zero-temperature LLM with source citations, stabilized by fence stripping, state-machine JSON repair, and whitelist matching.",
        },
        {
          label: "Hybrid rule engine & LLM quotation architecture",
          text: "Decoupled deterministic costing from semantic generation: Python rules query the component database for hardware selection, thermal analysis, and 100% auditable BOM pricing, while LangGraph and Pydantic AI with domain tools generate system block diagrams streamed over Socket.IO.",
        },
        {
          label: "ISO 26262 traceability & backend modularization",
          text: "Built the FSR→TSR→FMEA/DFA/HSI/BOM→test script data model and traceability pipeline with dynamic RBAC, transactional audit logging, and one-click OEM compliance package export; modularized core backend packages and enabled batch test script generation.",
        },
        {
          label: "AI observability & evaluation framework",
          text: "Designed role-protected AI metrics APIs and structured telemetry covering token usage, retrieval Recall@K, and task success rate to support multi-model switching and retrieval iteration.",
        },
      ],
    },
    {
      title: "Jiali Code Review Agent (Jiali)",
      stack: "Electron / Python / Ollama (qwen3.8:27b) / OpenAI-Compatible Multi-Model API / MCP / Gitea Actions / WeCom Webhook",
      desc: "A cross-platform Electron desktop tool that runs on Windows and reviews embedded C driver code for automotive lighting. It generates reports with source line references using a 112-item engineering checklist and a domain knowledge base, with CLI, MCP, and Gitea CI entry points.",
      bullets: [
        {
          label: "Multi-model routing & cross-review architecture",
          text: "Encapsulated a unified OpenAI-compatible model layer defaulting to intranet qwen3.8:27b for data privacy, while supporting risk-based routing to higher-tier models for cross-verification to reduce false positives and missed defects in complex timing logic.",
        },
        {
          label: "Dynamic context budget & adaptive batching",
          text: "Auto-probed the 262K context window with accurate token budgeting for adaptive batching and timeout downscaling; sped up small diffs by ~30% and kept ≤5,000-line commits timeout-free, backed by line-number anti-hallucination checks and resume support.",
        },
        {
          label: "Consistency governance & static prefiltering",
          text: "Combined low reasoning effort, first-turn JSON constraints, and static prefiltering to raise repeat consistency on 1,000-line commits from 81.2% to 100%, cutting reviewed items by ~35%, latency by ~20%, and peak output tokens in half with zero false negatives.",
        },
        {
          label: "CI automation & domain disambiguation",
          text: "Unified CLI, MCP Server, and Gitea Actions orchestration with driver diff filtering, online report archiving, and dual WeCom notifications (220ms delivery), supported by an internal glossary and pre-check hooks for static analyzers.",
        },
      ],
    },
    {
      title: "DBackup Enterprise Backup and Recovery",
      stack: "Vue 3 / TypeScript / WebSocket",
      desc: "A Linux-based platform for backing up and restoring files, databases, and virtual machines.",
      bullets: [
        { label: "Backup and restore workflows", text: "Built a shared setup wizard for different resource types. Added file selection, restore points, destination paths, and job progress tracking." },
        { label: "Monitoring", text: "Displayed job status and errors from the backup engine. Loaded long logs in smaller batches and used logs and API responses to help investigate failures." },
      ],
    },
    {
      title: "Intelligent OA & Customer Support Agent",
      href: "https://github.com/c524069797/enterprise-agent-platform",
      stack: "Java / Spring Boot / MySQL / Redis / RabbitMQ / Python / FastAPI / LangGraph / Qdrant",
      desc: "An internal system for licensing, approvals, and after-sales support. The support agent is used by the after-sales and technical support teams.",
      bullets: [
        {
          label: "Licensing & workflow backend",
          text: "Implemented license generation, renewal, and approval state machines with optimistic locking, idempotent keys, RabbitMQ event decoupling, local outbox, and daily reconciliation, reducing repetitive configuration time by over 80%.",
        },
        {
          label: "Live support agent",
          text: "Combined read-only business APIs with RAG to explain approvals, track requests, and diagnose errors. The agent covered over 80% of high-frequency inquiries, cut response time from minutes to seconds, and reduced repetitive tickets by about 30%.",
        },
        {
          label: "Agent platform extension",
          text: "Used LangGraph to orchestrate retrieval and tool calls, and validated human approvals, role-based access, GraphRAG, audit logs, and a shared API contract for FastAPI and Spring AI backends.",
        },
      ],
    },
    {
      title: "BackupPilot",
      stack: "Python / LangGraph / Pydantic v2 / MCP / SQLite / zstd",
      desc: "A natural-language backup, restore, and operations assistant with offline support.",
      bullets: [
        { label: "Orchestration & restore approval", text: "Used LangGraph to plan tasks and call MCP tools. Restores require human approval and validate destination paths and file integrity." },
        { label: "Backup engine & platform integration", text: "Connected the same workflow to a local engine and an enterprise backup platform. A 1 GB test reached 84 MB/s on initial backup and took 0.7 seconds for an incremental backup after a 1% change." },
        { label: "Failure diagnosis", text: "Retrieved SOPs and matched rules to suggest fixes, then saved human-confirmed diagnoses for reuse on similar failures." },
      ],
    },
  ],
  otherWorks: [
    {
      title: "SportOracle",
      href: "https://sport-oracle-indol.vercel.app",
      desc: "A sports prediction and order book analysis project. Public launch is pending compliance review.",
      linkLabel: "Project page",
    },
    {
      title: "Sports Hub",
      href: "https://github.com/c524069797/sports-hub-extension",
      desc: "A Chrome extension for NBA, football, and esports schedules.",
      linkLabel: "GitHub",
    },
  ],
};
