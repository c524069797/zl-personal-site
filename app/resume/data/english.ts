import type { ResumeData } from "./types";

export const englishResume: ResumeData = {
  tabLabel: "AI Full Stack",
  role: "AI Agent Engineer / Full-Stack AI Engineer",
  meta: "AI Agent Engineering, Multi-Agent Systems, and Full-Stack Delivery",
  summary: "AI Agent engineer with nearly 5 years of web development and end-to-end software delivery coordination experience, focused on multi-agent orchestration, RAG pipelines, tool calling/MCP, human-in-the-loop approvals, and offline evaluation.",
  advantage: "Deliver production AI agents end-to-end across orchestration, backend APIs, evaluation, and web/desktop workspaces, backed by years of web development and full-lifecycle delivery coordination.",
  skillGroups: [
    {
      title: "AI",
      iconKey: "agent",
      skills: ["LangGraph", "Multi-Agent", "RAG / GraphRAG", "Tool Calling / MCP", "HITL", "Eval"],
    },
    {
      title: "Backend & Deployment",
      iconKey: "backend",
      skills: ["Python / FastAPI / Flask", "Java / Spring Boot", "MySQL / Redis / Qdrant", "Ollama Local Deployment", "Docker / CI"],
    },
    {
      title: "Web & Desktop",
      iconKey: "frontend",
      skills: ["React / Next.js", "Vue 3", "TypeScript", "Electron", "SSE / WebSocket"],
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
          text: "Built SOR RAG parsing with structured fault tolerance, hybrid rule-engine and LLM BOM costing, system architecture diagram generation, AI-assisted compliance documentation, and AI observability metrics.",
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
      role: "Web Software Engineer / AI Agent Engineer",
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
      stack: "Python / Flask / LangGraph / FAISS",
      desc: "An AI engineering assistant for automotive LED lighting quotation and functional safety compliance, covering SOR document parsing, hybrid costing, system architecture diagram generation, and automated compliance documentation.",
      bullets: [
        {
          label: "SOR RAG parsing & structured fault tolerance",
          text: "Indexed customer SOR documents in FAISS and ran targeted retrieval across 7 business dimensions with deduplication. Extracted structured fields via zero-temperature LLM with source citations, stabilized by fence stripping, state-machine JSON repair, and whitelist matching.",
        },
        {
          label: "Hybrid rule engine & LLM quotation architecture",
          text: "Decoupled deterministic costing from AI generation: rule engines handle hardware selection and 100% auditable BOM pricing, while LangGraph and Pydantic AI with domain tools generate system architecture diagrams streamed over Socket.IO.",
        },
        {
          label: "AI-assisted compliance traceability & generation",
          text: "Combined LLMs with rule templates to automate traceability and batch generation from safety requirements to FMEA risk analysis and test scripts, supporting one-click compliance package export with RBAC, audit logging, and modular delivery.",
        },
        {
          label: "AI observability & evaluation framework",
          text: "Designed AI metrics APIs and telemetry covering token usage, retrieval Recall@K, and task success rate to support multi-model switching and retrieval iteration.",
        },
      ],
    },
    {
      title: "Jiali Code Evaluation & Review Agent (Jiali)",
      stack: "Electron / React / Python / Ollama / MCP / Gitea Actions",
      desc: "A cross-platform Electron desktop tool and automated static code evaluation/review agent for automotive embedded C drivers, combining a 112-item engineering checklist and domain knowledge base across Desktop, CLI, MCP, and Gitea CI.",
      bullets: [
        {
          label: "Multi-model routing & cross-review architecture",
          text: "Encapsulated a unified OpenAI-compatible model layer defaulting to intranet qwen3.8:27b for data privacy, while supporting risk-based routing to higher-tier models for cross-verification to reduce false positives and missed defects in complex timing logic.",
        },
        {
          label: "Dynamic context budget & benchmark tuning",
          text: "Auto-probed the 262K context window with accurate token budgeting for adaptive batching and timeout downscaling; ran 4 rounds of stress tests and ablation benchmarks keeping ≤5,000-line commits timeout-free and speeding up small diffs by ~30%, backed by line-number anti-hallucination checks and resume support.",
        },
        {
          label: "Consistency governance & static prefiltering",
          text: "Combined low reasoning effort, first-turn JSON constraints, and static prefiltering to raise repeat consistency on 1,000-line commits from 81.2% to 100%, cutting reviewed items by ~35%, latency by ~20%, and peak output tokens in half with zero false negatives.",
        },
        {
          label: "Desktop client & CI automation",
          text: "Built an Electron + React desktop client (secure IPC and Python subprocess orchestration) sharing the core engine with CLI, MCP Server, and Gitea Actions, with driver diff filtering, online report archiving, dual WeCom notifications (220ms delivery), and intranet queue gateway pre-research.",
        },
      ],
    },
    {
      title: "Multi-Agent Customer Support & OA Platform",
      href: "https://github.com/c524069797/enterprise-agent-platform",
      stack: "Python / FastAPI / LangGraph (Multi-Agent) / Java / Spring Boot / RAG / GraphRAG / MySQL / Redis / RabbitMQ",
      desc: "An enterprise licensing, approval, and multi-agent support platform deployed to after-sales and technical support teams, evolved into a Supervisor + permission-isolated sub-agent architecture.",
      bullets: [
        {
          label: "Multi-agent permission isolation",
          text: "Built a LangGraph Supervisor + 3 permission-isolated vertical sub-agents: Supervisor handles 3-tier intent routing (rules → 2ms distilled model → LLM), RBAC pre-checks, and composite task decomposition; read-only Knowledge (RAG/GraphRAG) and Business Query sub-agents have zero write tools bound, isolating write actions into a dedicated High-Risk Action sub-agent against prompt injection.",
        },
        {
          label: "Context isolation & pre-execution HITL",
          text: "Split state into global SupervisorState and private subgraph states so raw retrieval chunks never pollute downstream agents; the High-Risk Action sub-agent enforces draft generation, Pydantic validation, pre-execution HITL approval pause, payload verification, dual audit logging, and MAX_STEPS circuit breaking.",
        },
        {
          label: "Production impact & workflow backend",
          text: "Covered over 80% of high-frequency support inquiries, cutting response time from minutes to seconds and reducing repetitive tickets by ~30%; licensing approvals use state machines, optimistic locking, idempotent keys, RabbitMQ outbox, and daily reconciliation, reducing repetitive configuration time by over 80%.",
        },
      ],
    },
    {
      title: "BackupPilot",
      stack: "Python / LangGraph / SQLite",
      desc: "A natural-language backup, restore, and operations assistant with offline support.",
      bullets: [
        { label: "Orchestration & restore approval", text: "Used LangGraph to plan tasks and call MCP tools. Restores require human approval and validate destination paths and file integrity." },
        { label: "Backup engine & platform integration", text: "Connected the same workflow to a local engine and an enterprise backup platform. A 1 GB test reached 84 MB/s on initial backup and took 0.7 seconds for an incremental backup after a 1% change." },
        { label: "Failure diagnosis", text: "Retrieved SOPs and matched rules to suggest fixes, then saved human-confirmed diagnoses for reuse on similar failures." },
      ],
    },
    {
      title: "DBackup Enterprise Backup and Recovery",
      stack: "Vue 3 / TypeScript / WebSocket",
      desc: "A Linux-based enterprise data protection platform for backup/restore workflows, real-time monitoring, and engine API integration.",
      bullets: [
        { label: "Shared wizard & component library", text: "Built a Factory + Context + Proxy wizard framework supporting 50+ resource types (cutting onboarding time from 2 weeks to 2 days) and a 40+ component Vue library reused across product lines." },
        { label: "Real-time monitoring & integration", text: "Built a drag-and-drop monitoring dashboard with WebSocket buffering and segmented log loading; collaborated with backend and C++ engine teams on restore and deduplication workflows." },
      ],
    },
  ],
  otherWorks: [
    {
      title: "Personal Tech Blog & RAG Assistant",
      href: "https://www.clczl.asia",
      desc: "Personal blog and portfolio built with Next.js, Prisma, and Qdrant, featuring a live RAG Q&A assistant and AI article summarization.",
      linkLabel: "Live Site",
    },
    {
      title: "Sports Hub",
      href: "https://github.com/c524069797/sports-hub-extension",
      desc: "A Chrome extension for NBA, football, and esports schedules.",
      linkLabel: "GitHub",
    },
  ],
};
