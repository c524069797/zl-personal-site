import type { ResumeData } from "./types";
import {
  BACKUP_PILOT_PROJECT,
  DBACKUP_SIMPLE_PROJECT,
  EMPLOYMENT_DATE,
  JIALI_EXPERIENCE,
  JIALI_PROJECTS,
  OA_SUPPORT_PROJECT,
  OTHER_WORKS,
  SCUTECH_AI_DELIVERY,
} from "./shared";

/** AI 全栈版：投 AI Agent / AI 全栈 / 小团队一人多岗 */
export const fullstackResume: ResumeData = {
  tabLabel: "AI 全栈",
  role: "AI Agent 开发工程师 / AI 全栈工程师",
  meta: "本科｜AI Agent 工程落地｜近 5 年全栈研发经验",
  summary:
    "专注 AI Agent 与大模型应用工程落地，覆盖多 Agent 编排、RAG 检索、Tool Calling / MCP、HITL 人工审批与离线评测观测。具备近 5 年 Web 开发与软件全流程开发协调经验，熟悉从需求拆解、方案设计、前后端联调、测试上线到持续迭代的完整交付闭环。",

  skillGroups: [
    {
      title: "AI 技能",
      iconKey: "agent",
      skills: [
        "LangGraph",
        "Multi-Agent 编排",
        "RAG / GraphRAG",
        "Tool Calling / MCP",
        "HITL 人工审批",
        "Eval 评测与观测",
      ],
    },
    {
      title: "后端与部署",
      iconKey: "backend",
      skills: [
        "Python / FastAPI / Flask",
        "Java / Spring Boot",
        "MySQL / Redis / Qdrant",
        "Ollama 私有化部署",
        "Docker / CI",
      ],
    },
    {
      title: "Web 与桌面端",
      iconKey: "frontend",
      skills: [
        "React / Next.js",
        "Vue 3",
        "TypeScript",
        "Electron",
        "SSE / WebSocket",
      ],
    },
  ],

  experience: [
    JIALI_EXPERIENCE,
    {
      company: "广州鼎甲计算机科技有限公司",
      date: EMPLOYMENT_DATE,
      role: "Web 软件工程师 / AI Agent 开发工程师",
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
    OA_SUPPORT_PROJECT,
    BACKUP_PILOT_PROJECT,
    DBACKUP_SIMPLE_PROJECT,
  ],

  otherWorks: OTHER_WORKS,

  advantage:
    "聚焦 AI Agent 工程化落地：负责汽车车灯研发场景的硬件报价、功能安全助手与嵌入式 C 代码评审 Agent 建设；主导内部智能客服 Agent 从 0 到 1 上线并演进为多 Agent 权限隔离架构。具备多年 Web 开发与软件全流程开发协调经验，能高效串联产品、前后端、测试与上线维护各环节。",
};
