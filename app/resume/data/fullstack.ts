import type { ResumeData } from "./types";
import {
  BACKUP_PILOT_PROJECT,
  DEDUP_WORKFLOW,
  EMPLOYMENT_DATE,
  FILE_RESTORE_WORKFLOW,
  JIALI_EXPERIENCE,
  JIALI_PROJECTS,
  OA_SUPPORT_PROJECT,
  OTHER_WORKS,
  SCUTECH_AI_DELIVERY,
} from "./shared";

/** AI 全栈版：投 AI Agent / AI 全栈 / 小团队一人多岗 */
export const fullstackResume: ResumeData = {
  tabLabel: "AI 全栈",
  role: "AI Agent 开发 / AI 全栈工程师",
  meta: "本科｜近 5 年 Web 开发经验｜AI Agent 落地实践",
  summary:
    "具备近 5 年 Web 开发与 AI 应用落地经验，能够围绕真实业务场景完成需求拆解、知识库建设、RAG 检索、Agent 工作流编排、Web 应用与后端服务联调及上线验证。项目覆盖汽车工程 AI 助手、代码评审 Agent、备份恢复、内部管理、智能客服与 BackupPilot 智能备份助手。",

  skillGroups: [
    {
      title: "AI 技能",
      iconKey: "agent",
      skills: [
        "LangGraph",
        "Multi-Agent 编排",
        "Tool Calling",
        "HITL 人工审批",
        "RAG",
        "Hybrid Retrieval",
        "GraphRAG",
        "MCP",
      ],
    },
    {
      title: "后端",
      iconKey: "backend",
      skills: [
        "Java",
        "Spring Boot",
        "Python",
        "FastAPI",
        "Node.js",
        "MySQL",
        "PostgreSQL",
        "Redis",
        "RabbitMQ",
        "Qdrant",
        "Docker",
      ],
    },
    {
      title: "Web 与跨端开发",
      iconKey: "frontend",
      skills: [
        "React",
        "Vue 3",
        "Vue Router / Pinia",
        "JavaScript",
        "HTML5 / CSS3",
        "Sass / SCSS",
        "Flutter",
        "Electron",
        "Taro",
        "Next.js",
        "TypeScript",
        "Ant Design",
        "Tailwind CSS",
        "Three.js",
        "WebGL",
        "Web SDK",
        "事件埋点",
        "Playwright",
      ],
    },
  ],

  experience: [
    JIALI_EXPERIENCE,
    {
      company: "广州鼎甲计算机科技有限公司",
      date: EMPLOYMENT_DATE,
      role: "Web 软件工程师（兼 AI Agent 开发）",
      desc: "负责企业级备份软件、许可证与内部综合管理系统等核心业务模块建设，同时主导 AI Agent 与 RAG 能力在真实业务中的落地，覆盖需求分析、系统设计、Web 应用与服务实现及上线运营。",
      bullets: [
        SCUTECH_AI_DELIVERY,
        {
          label: "复杂业务系统",
          text: "长期负责企业级复杂流程系统建设，覆盖备份恢复、许可证管理、审批与监控等场景，具备将复杂业务规则抽象为可复用能力的经验。",
        },
        {
          label: "AI 开发规范",
          text: "在团队内沉淀 Skill / OpenSpec 配置化标准与 AI Code Review 预检查流程，减少低级问题和重复沟通。",
        },
      ],
    },
  ],

  projects: [
    ...JIALI_PROJECTS,
    {
      title: "鼎甲迪备备份恢复系统",
      stack: "Vue 3 / TypeScript / WebSocket",
      desc: "面向 Linux 服务器及备份一体机的企业级数据保护平台，统一管理数据库、文件与虚拟化等资源的备份恢复；负责备份恢复业务流程、任务配置、状态跟踪与后台接口联调。",
      bullets: [
        {
          label: "组件能力",
          text: "主导企业级 Vue 组件库建设，沉淀 Components / Forms / Layout / Plugins 等模块，供多条产品线复用。",
        },
        {
          label: "流程抽象",
          text: "主导备份/恢复向导框架设计与实现，基于工厂模式 + Context + Proxy 支持资源类型动态注入与跨步骤状态共享，将新增资源类型的开发周期从 2 周缩短到 2 天。",
        },
        {
          label: "引擎接口协作",
          text: "配合 C++ 备份引擎团队完成接口联调，负责管理端的任务状态、错误信息与日志展示，结合接口响应协助定位备份/恢复链路问题。",
        },
        {
          label: "性能优化",
          text: "围绕任务监控、长列表和日志展示持续做性能优化，结合增量更新、分段加载和页面拆分，显著改善复杂页面的交互体验与响应效率。",
        },
        DEDUP_WORKFLOW,
        FILE_RESTORE_WORKFLOW,
      ],
    },
    OA_SUPPORT_PROJECT,
    BACKUP_PILOT_PROJECT,
  ],

  otherWorks: OTHER_WORKS,

  advantage:
    "参与「鼎甲迪备」企业级备份恢复产品研发，负责 Linux 环境下的任务配置、实时监控与备份引擎接口联调。主导内部智能客服 Agent 上线，用 RAG 支持售后故障诊断和进度查询，将平均响应时间从分钟级缩短至秒级。现负责车灯研发场景的 AI 应用开发，涵盖硬件报价、功能安全辅助和嵌入式 C 代码评审。",
};
