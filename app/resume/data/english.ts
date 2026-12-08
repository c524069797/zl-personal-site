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
      stack: "Python / Flask / LangGraph / Pydantic AI / FAISS / Ollama (qwen3.8:27b) / Vue 3 / TypeScript / Element Plus / SQLite / Socket.IO",
      desc: "An engineering platform for automotive LED lighting hardware quotation and ISO 26262 functional safety documentation, covering SOR/FSR parsing, BOM costing, system block diagram generation, traceability, and compliance package export.",
      bullets: [
        {
          label: "SOR RAG parsing & fault tolerance",
          text: "Indexed customer SOR documents in FAISS and ran targeted Top-3 retrieval across 7 business dimensions with cross-category deduplication. Extracted structured JSON via intranet qwen3.8:27b (temperature=0) with source citations, stabilized by 3-layer JSON repair and whitelist matching.",
        },
        {
          label: "Hybrid quotation pipeline",
          text: "Separated deterministic costing from LLM generation: Python rules query SQLite (555 IC modules, 213 selection rules, 496 LEDs, 546 connectors) for chapters 1–6 and 8–9, while LangGraph and Pydantic AI (24 domain tools) generate chapter 7 block diagrams streamed over Socket.IO across 144 archived tasks.",
        },
        {
          label: "ISO 26262 workbench & modularization",
          text: "Built FSR→TSR→FMEA/DFA/HSI/BOM→test traceability, 5 dynamic RBAC permissions, and one-click export of 18-folder Part4–6/Part8 compliance packages; split 58 backend modules (131 routes) and a 4,212-line Vue view into modular components, and batch-imported 99 custom Python/CAPL/C test scripts.",
        },
        {
          label: "Compact workbench & AI observability",
          text: "Refactored the legacy quotation page into a 4-tab collapsible Vue 3 workspace, cutting initial report height from 37,273px to 736px (-98%) with 13 unit tests and 16 Playwright E2E checks; shipped an admin-only AI metrics dashboard with independent backend authorization.",
        },
      ],
    },
    {
      title: "Jiali Code Review Agent (Jiali)",
      stack: "Python (stdlib only) / Ollama (qwen3.8:27b, 262K) / MCP / Gitea Actions / WeCom Webhook",
      desc: "An automated static review agent for embedded automotive C drivers, evaluating commits against a 112-item engineering checklist and domain knowledge base with line-verified evidence across CLI, Shell, MCP, and Gitea CI.",
      bullets: [
        {
          label: "Dynamic context budget & adaptive batching",
          text: "Auto-probed the 262,144-token Ollama window with a 1.00 local-to-server token estimation ratio; adaptive auto batching sped up ≤300-line commits by ~30% (466.6s to 327.2s) over fixed-56 batching, backed by line-number anti-hallucination checks, resume support, and 48 regression tests.",
        },
        {
          label: "Consistency governance & static prefiltering",
          text: "Combined auto batching, first-turn json_mode, low reasoning effort, and static prefiltering (8 inapplicable module classes + 22 bench-verification rules); raised repeat consistency on 1,024-line commits from 81.2% to 100.0% (112/112), cut reviewed items from 112 to 72, lowered latency by ~20% (434s), and halved peak output tokens (25,088 to 13,189) with zero false negatives.",
        },
        {
          label: "Multi-round stress testing & ablation",
          text: "Ran 4 comparative and ablation rounds across 520–8,000-line diffs and a full 90-file driver repo; verified a stable ceiling of ≤5,000 lines (0 timeouts, 434–464s) and 100.0% repeatability on the 90-file repo versus 84.8% for fixed-56 batching.",
        },
        {
          label: "Multi-entry orchestration & WeCom delivery",
          text: "Unified CLI, MCP Server, Shell, and Gitea CI orchestration with driver diff filtering and dual WeCom markdown_v2 notifications delivered in 220ms, supported by an internal domain glossary for uncommented embedded code.",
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
