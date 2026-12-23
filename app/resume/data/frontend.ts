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

/** AI 应用 Web 版：投 Web 开发工程师（AI 方向） */
export const frontendResume: ResumeData = {
  tabLabel: "AI Web 开发",
  role: "Web 开发工程师（React / Next.js，AI 应用方向）",
  meta: "本科｜近 5 年 Web 开发经验｜AI 产品落地实践",
  summary:
    "专注 AI Agent 应用与企业级 Web 交互交付，具备近 5 年研发经验；覆盖流式对话工作台、多 Agent 审批交互、Electron 桌面端工具及复杂中后台系统。",

  skillGroups: [
    {
      title: "AI 技能",
      iconKey: "agent",
      skills: [
        "LangGraph",
        "Multi-Agent 编排",
        "RAG",
        "Tool Calling / MCP",
        "HITL 人工审批",
        "SSE 流式对话",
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
        "WebSocket / 性能优化",
      ],
    },
    {
      title: "后端",
      iconKey: "backend",
      skills: [
        "Python / FastAPI",
        "Java / Spring Boot",
        "PostgreSQL / Redis",
        "Docker",
      ],
    },
  ],

  experience: [
    JIALI_EXPERIENCE,
    {
      company: "广州鼎甲计算机科技有限公司",
      date: EMPLOYMENT_DATE,
      role: "Web 软件工程师 / AI Agent 开发工程师",
      desc: "负责企业级备份软件、许可证与内部综合管理系统、数据可视化监控大屏等核心产品的 Web 架构与开发，支撑 50+ 资源类型接入与多条产品线协同。",
      bullets: [
        {
          label: "通用向导框架",
          text: "为解决多资源类型备份/恢复流程重复开发问题，设计基于工厂模式 + Context + Proxy 的通用向导框架，支持 50+ 资源类型动态注入与跨步骤状态共享，将新增资源类型的开发周期从 2 周缩短到 2 天。",
        },
        {
          label: "组件库建设",
          text: "主导企业级 Vue 组件库与通用能力建设，沉淀 Components / Forms / Layout / Plugins 等 40+ 组件，支撑多条产品线复用。",
        },
        {
          label: "可视化大屏系统",
          text: "基于 Vue 自定义网格布局实现拖拽式大屏布局，支持 12 × 12 网格、碰撞检测、自动放置与布局持久化；通过 ResizeObserver / transform-scale 解决缩放后的坐标对齐问题；结合 WebSocket 推送、缓冲队列与重连机制，保障任务状态秒级同步和长时间稳定运行。",
        },
        {
          label: "性能优化",
          text: "针对任务监控与日志场景引入增量更新、分段加载与页面拆分，解决万级长列表卡顿和首屏加载问题；长期承担线上问题定位与复杂交互故障排查。",
        },
        SCUTECH_AI_DELIVERY,
        {
          label: "移动端与跨端",
          text: "React Native iOS / Android 双端业务开发，覆盖导航、状态管理、登录态保持、权限与设备适配，熟悉从调试到打包发布链路。",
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
    "长期开发企业 Web 应用，负责复杂流程、组件与数据展示；参与智能客服 Agent 的对话交互、来源引用和业务数据接入。",
};
