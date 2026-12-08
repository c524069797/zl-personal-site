import type { ResumeData } from "./types";

export const englishResume: ResumeData = {
  tabLabel: "AI Full Stack",
  role: "Full-Stack AI Engineer",
  meta: "Enterprise software, AI applications, and workflow tools",
  summary: "I build web applications and backend services for engineering and operations teams. My work has focused on enterprise backup and recovery, licensing, and internal support tools.",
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
      company: "Guangzhou Scutech Computer Technology Co., Ltd.",
      date: "Jul 2021 - Jun 2026",
      role: "Web Software Engineer",
      desc: "Developed workflows for enterprise backup, licensing, and internal tools.",
      bullets: [
        { label: "Product development", text: "Worked with backend and backup engine teams to configure jobs, track their status, and investigate failures." },
        { label: "Internal AI support", text: "Helped build a support assistant that retrieves answers from product documents, past tickets, and internal guides." },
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
      stack: "Python / Ollama (qwen3.8:27b) / OpenAI-Compatible Multi-Model API / MCP / Gitea Actions / WeCom Webhook",
      desc: "An automated static code review agent for embedded automotive C drivers, combining a 112-item engineering checklist and domain knowledge base to produce line-verified reports across CLI, MCP, and Gitea CI.",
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
      title: "BackupPilot",
      stack: "React / TypeScript / Python / LangGraph / MCP",
      desc: "A project that lets operators start and check backup jobs using plain language.",
      bullets: [
        { label: "Task flow", text: "Used LangGraph to plan actions, call backup tools, and check results. Restore requests pause for approval before they run." },
        { label: "Integration", text: "Connected the workflow to a local engine and an enterprise backup API. The web interface shows progress, results, and errors." },
      ],
    },
    {
      title: "LLM Gateway",
      href: "https://github.com/c524069797/llm-gateway-java",
      stack: "Java 21 / Spring Boot / Resilience4j / Redis",
      desc: "An OpenAI-compatible API for sending requests to different model providers.",
      bullets: [
        { label: "Request handling", text: "Routes requests, falls back to another provider on failure, and caches suitable responses. Includes API key checks, rate limits, and a record of usage." },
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
