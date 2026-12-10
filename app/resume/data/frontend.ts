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

/** AI 应用 Web 版：投 Web 开发工程师（AI 方向） */
export const frontendResume: ResumeData = {
  tabLabel: "AI Web 开发",
  role: "Web 开发工程师（React / Next.js，AI 应用方向）",
  meta: "本科｜近 5 年 Web 开发经验｜AI 产品落地实践",
  summary:
    "近 5 年 Web 开发经验，覆盖企业级中后台、复杂表单向导、可视化大屏、内容型站点与跨端移动应用等多种形态。参与内部智能客服上线，开发流式回答、引用展示和转人工交互；项目实践还覆盖 Agent 审批交互与跨端应用页面。",

  skillGroups: [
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
        "ECharts",
        "Vite",
        "Webpack",
        "Vitest",
        "Playwright",
        "性能优化",
        "企业级中后台",
        "复杂表单与流程",
        "组件抽象与设计系统",
        "WebSocket 实时链路",
        "Web SDK 异步加载",
        "事件埋点与上报去重",
        "长列表与日志优化",
        "SSR / SEO",
        "React Three Fiber",
        "Three.js",
        "WebGL",
        "Framer Motion",
        "React Native",
      ],
    },
    {
      title: "AI 技能",
      iconKey: "agent",
      skills: [
        "SSE 流式对话",
        "LangGraph",
        "RAG",
        "Tool Calling",
        "HITL 人工审批",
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
        "PostgreSQL",
        "Redis",
        "WebSocket",
      ],
    },
  ],

  experience: [
    JIALI_EXPERIENCE,
    {
      company: "广州鼎甲计算机科技有限公司",
      date: EMPLOYMENT_DATE,
      role: "Web 软件工程师",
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
    {
      title: "鼎甲迪备备份恢复系统",
      stack: "Vue 3 / TypeScript / WebSocket / Vue 自定义网格布局 / ECharts",
      desc: "面向 Linux 服务器及备份一体机的企业级数据保护平台，统一管理数据库、文件与虚拟化等资源的备份恢复；负责备份恢复业务流程、任务配置、状态跟踪与后台接口联调。",
      bullets: [
        {
          label: "流程抽象",
          text: "主导备份/恢复向导框架设计与实现，基于工厂模式 + Context + Proxy 支持多种资源类型动态注入与跨步骤状态共享；新资源接入从「复制改造整套页面」简化为「注册配置 + 差异步骤」，开发周期从 2 周缩短到 2 天。",
        },
        {
          label: "组件体系",
          text: "沉淀 Components / Forms / Layout / Plugins 等模块，供多条产品线复用，统一交互与视觉规范。",
        },
        {
          label: "可视化大屏",
          text: "建设拖拽式大屏布局系统，支持网格布局、碰撞检测、自动放置和布局持久化；通过缩放坐标对齐与 WebSocket 推送更新任务状态。",
        },
        {
          label: "性能优化",
          text: "围绕任务监控、长列表与日志展示采用增量更新、分段加载和页面拆分，改善复杂页面的交互体验与响应效率。",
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
    "长期开发企业 Web 应用，负责复杂流程、组件与数据展示；参与智能客服 Agent 的对话交互、来源引用和业务数据接入。",
};
