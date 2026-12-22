import type { Bullet, ExperienceEntry, OtherWork, ProjectEntry } from "./types";

export const JIALI_EXPERIENCE: ExperienceEntry = {
  company: "浙江嘉利（丽水）工业股份有限公司",
  date: "2026.10 - 至今",
  role: "AI Agent 开发工程师",
  desc: "负责汽车车灯研发场景的 AI 工程应用与 Agent 系统建设，涵盖硬件方案报价、ISO 26262 功能安全合规助手及嵌入式 C 驱动自动化代码评审 Agent 的架构设计与落地。",
  bullets: [
    {
      label: "AI 报价与功能安全助手",
      text: "负责客户需求文档（SOR）RAG 解析与结构化容错、规则引擎与 LLM 混合核价、系统架构图生成，以及基于 AI 的合规文档追溯与批量导出；建立 AI 可观测性与评测指标体系。",
    },
    {
      label: "嵌入式代码 Review Agent",
      text: "主导面向车灯 C 驱动的自动化代码静态评审 Agent，落地多模型协同路由、动态上下文分批、一致性治理与静态前置预筛，统一 CLI、MCP Server 与 Gitea CI 入口并接入企业微信通知闭环。",
    },
  ],
};

export const JIALI_PROJECTS: ProjectEntry[] = [
  {
    title: "车辆报价与功能安全助手（嘉利股份）",
    stack: "Python / Flask / LangGraph / FAISS",
    desc: "面向汽车 LED 车灯硬件方案报价与功能安全合规的 AI 工程助手，覆盖客户需求文档（SOR）智能解析、规则与 LLM 混合核价、系统架构图生成及合规文档自动导出。",
    bullets: [
      {
        label: "SOR 文档 RAG 解析与结构化容错",
        text: "按 MCU、供电、功能安全等 7 类业务维度定向检索 FAISS 向量索引并跨类去重，调用大模型以零温度抽取结构化字段并附原文溯源；在解析层结合代码围栏剥离、状态机引号修复与白名单匹配收敛异常输出，提升参数提取稳定性。",
      },
      {
        label: "规则引擎与 LLM 混合报价架构",
        text: "将确定性算价与 AI 语义生成解耦，硬件选型与 BOM 成本核算由规则引擎查询物料库完成，保障核价 100% 可复核；基于 LangGraph 与 Pydantic AI 挂载领域工具自动生成系统架构图，通过 Socket.IO 实时推送生成进度。",
      },
      {
        label: "AI 驱动的合规追溯与文档生成",
        text: "围绕功能安全合规流程，利用大模型结合规则模板实现从安全需求到风险分析（FMEA）与定制测试脚本的自动化追溯和批量生成，支持按规范一键导出标准文档包，配套权限校验、操作审计与工程模块化交付。",
      },
      {
        label: "AI 可观测性与评测体系",
        text: "设计 AI 指标统计接口与调用埋点方案，围绕 Token 消耗、检索命中率（Recall@K）与任务成功率建立监控口径，支撑后续多模型切换与检索质量迭代。",
      },
    ],
  },
  {
    title: "嘉利代码测评（评审）Agent（嘉利股份）",
    stack: "Electron / React / Python / Ollama / MCP / Gitea Actions",
    desc: "面向嵌入式车灯 C 驱动与代码提交的自动化静态测评/评审 Agent，基于 Electron 交付跨平台桌面工具，结合 112 条企业避坑 Checklist 与领域知识库生成带源码行号证据的评审报告，统一复用在桌面端、CLI、MCP 与 Gitea CI 入口。",
    bullets: [
      {
        label: "多模型协同与路由评审架构",
        text: "基于 OpenAI 兼容协议封装统一模型调用层，默认运行在内网 qwen3.8:27b 保障代码不出域，同时支持按变更风险等级路由至高阶模型进行交叉复核，降低单一模型在复杂时序与跨函数逻辑上的误报与漏报。",
      },
      {
        label: "动态上下文预算与多轮压测调优",
        text: "自动探测模型上下文窗口（262K）并估算 Token 消耗，实现按补丁规模动态分批与超时自动缩批；完成 4 轮对照压测与无知识库消融实验，验证 ≤5,000 行大提交稳定零超时，小提交整批直发较固定分批提速约 30%，辅以源码行号防幻觉校验与断点续跑。",
      },
      {
        label: "一致性治理与静态前置预筛",
        text: "通过低思考强度、首轮 JSON 强约束与硬编码前置预筛过滤无关条目，在千行级跨模块提交上将重复评审一致率从 81.2% 提升至 100%，送审条数缩减约 35%、耗时降低约 20%、单轮输出峰值减半且真实缺陷零误杀。",
      },
      {
        label: "跨平台桌面端与 CI 自动化闭环",
        text: "基于 Electron + React 封装桌面客户端（IPC 安全通信与 Python 子进程调度），统一 CLI、MCP Server 与 Gitea Actions 编排逻辑，支持驱动 diff 过滤、报告归档、企业微信双消息推送（220ms 送达）及内网并发排队机制预研。",
      },
    ],
  },
];

export const DEDUP_WORKFLOW: Bullet = {
  label: "重删业务链路",
  text: "了解重删通过数据分块、指纹比较和重复数据复用来节省空间的基本过程；参与相关业务流程梳理与接口联调，结合日志协助排查备份写入和恢复读取中的问题。",
};

export const FILE_RESTORE_WORKFLOW: Bullet = {
  label: "文件恢复与后台流程",
  text: "负责文件恢复业务流程与后台接口联调，覆盖恢复点选择、文件筛选、目标路径和覆盖选项配置、恢复任务创建及进度跟踪；协助核对参数、处理失败信息，并配合检查恢复文件与结果。",
};

export const SCUTECH_AI_DELIVERY: Bullet = {
  label: "企业 AI 应用落地",
  text: "主导内部智能客服 Agent 从需求调研到上线，接入售后和技术支持团队，覆盖报错诊断、审批解释和进度查询。将工单、Wiki 与 SOP 建成 RAG 知识库，完善检索阈值、来源引用和离线评测，并在内部系统中用 Mastra 实现多 Agent 编排与 SSE 流式问答。",
};

export const OA_SUPPORT_PROJECT: ProjectEntry = {
  title: "多 Agent 智能客服与 OA 平台",
  href: "https://github.com/c524069797/enterprise-agent-platform",
  stack: "Python / FastAPI / LangGraph（Multi-Agent）/ Java / Spring Boot / RAG / GraphRAG / MySQL / Redis / RabbitMQ",
  desc: "面向企业许可证管理、审批与售后支持的多 Agent 协作平台，智能客服已接入日常工作，并基于 LangGraph 演进为 Supervisor + 权限隔离垂直子 Agent 架构。",
  bullets: [
    {
      label: "Multi-Agent 权限隔离架构",
      text: "基于 LangGraph 构建 Supervisor + 3 个权限隔离垂直子 Agent：主控 Supervisor 负责三级意图路由（规则 → 2ms 蒸馏小模型 → LLM）、RBAC 前置校验与复合任务拆解；下层拆分为只读知识问答子 Agent（RAG / GraphRAG）、只读业务查询子 Agent（聚合 API）与高危操作子 Agent（独立挂载建单/发邮件写工具），物理隔离读写工具以防范 Prompt 注入越权与工具误选。",
    },
    {
      label: "上下文隔离与写前 HITL 预审批",
      text: "将状态拆分为全局协调 State 与子图私有 State，原始检索片段在子图内消化仅回传精简摘要与引用；高危操作子 Agent 强制执行“动作草稿 → Pydantic 校验 → HITL 人工审批挂起 → 载荷核验后执行并落双审计”，配合 MAX_STEPS 熔断与 agent_trace 观测。",
    },
    {
      label: "线上客服与业务流程成效",
      text: "内部智能客服已接入售后与技术支持团队，覆盖 80% 以上高频咨询，平均响应从分钟级降至秒级、重复工单减少约 30%；许可证审批采用状态机、乐观锁、幂等键及 RabbitMQ + 本地消息表 + 日终对账，重复配置时间降低 80% 以上。",
    },
  ],
};

export const DBACKUP_SIMPLE_PROJECT: ProjectEntry = {
  title: "鼎甲迪备备份恢复系统",
  stack: "Vue 3 / TypeScript / WebSocket",
  desc: "面向 Linux 服务器及备份一体机的企业级数据保护平台，负责核心备份恢复向导流程、实时监控大屏与后台引擎接口联调。",
  bullets: [
    {
      label: "通用向导框架与组件复用",
      text: "基于工厂模式 + Context + Proxy 设计通用向导框架，支撑 50+ 资源类型动态注入与跨步骤状态共享，新增资源开发周期从 2 周缩短到 2 天；沉淀 40+ 企业级 Vue 组件供多产品线复用。",
    },
    {
      label: "实时监控与链路联调",
      text: "建设拖拽式监控大屏与 WebSocket 实时状态推送，结合增量更新与分段加载优化万级任务列表及长日志展示；配合后台及 C++ 引擎团队完成文件恢复与重删流程联调及故障排查。",
    },
  ],
};

export const BACKUP_PILOT_PROJECT: ProjectEntry = {
  title: "BackupPilot 智能备份助手",
  stack: "Python / LangGraph / SQLite",
  desc: "用自然语言发起备份、恢复和运维巡检，支持本地离线运行。",
  bullets: [
    {
      label: "Agent 编排与恢复审批",
      text: "用 LangGraph 编排意图识别、任务规划、MCP 工具调用和结果校验。恢复操作须经人工确认后执行，并校验目标路径与文件完整性。",
    },
    {
      label: "备份引擎与平台接入",
      text: "通过 BackupEngine 接入本地引擎与企业备份平台，支持去重、压缩、增量备份及多机巡检。1 GB 测试数据首次备份吞吐 84 MB/s，修改 1% 后增量备份耗时 0.7 秒。",
    },
    {
      label: "运维故障诊断",
      text: "结合 SOP 检索与规则匹配生成处置建议，将人工确认的诊断结果回流案例库，供同类故障复用。",
    },
  ],
};

/** 三个版本共用的个人作品列表 */
export const OTHER_WORKS: OtherWork[] = [
  {
    title: "个人技术博客与 RAG 问答站",
    href: "https://www.clczl.asia",
    desc: "基于 Next.js + Prisma + Qdrant 独立开发部署的个人站点，内置「问博客」RAG 知识库问答助手与 AI 文章摘要。",
    linkLabel: "在线访问",
  },
  {
    title: "Sports Hub 浏览器插件",
    href: "https://github.com/c524069797/sports-hub-extension",
    desc: "聚合 NBA、足球、电竞赛事信息的 Chrome Extension。",
    linkLabel: "GitHub",
  },
];

/** 三个版本共用的任职起止时间 */
export const EMPLOYMENT_DATE = "2021.07 - 2026.06";
