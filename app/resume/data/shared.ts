import type { Bullet, ExperienceEntry, OtherWork, ProjectEntry } from "./types";

export const JIALI_EXPERIENCE: ExperienceEntry = {
  company: "浙江嘉利（丽水）工业股份有限公司",
  date: "2026.10 - 至今",
  role: "AI Agent 开发工程师",
  desc: "负责汽车车灯研发场景的 AI 工程应用与 Agent 系统建设，涵盖硬件方案报价、ISO 26262 功能安全合规助手及嵌入式 C 驱动自动化代码评审 Agent 的架构设计与落地。",
  bullets: [
    {
      label: "AI 报价与功能安全助手",
      text: "负责客户需求文档（SOR/FSR）RAG 解析与结构化容错、规则引擎与 LLM 混合核价架构、系统原理框图生成，以及 ISO 26262 合规追溯链路与标准文档包导出；设计独立鉴权的 AI 可观测性与评测指标体系。",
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
    stack:
      "Python / Flask / LangGraph / Pydantic AI / FAISS / Ollama（qwen3.8:27b） / SQLite / Socket.IO",
    desc: "面向汽车 LED 车灯硬件方案报价与 ISO 26262 功能安全合规的 AI 工程助手，覆盖客户需求文档（SOR/FSR）解析、硬件选型核价、系统原理框图生成、需求追溯及合规文档包自动导出。",
    bullets: [
      {
        label: "SOR 文档 RAG 解析与结构化容错",
        text: "按 MCU、供电、功能安全等 7 类业务维度定向检索 FAISS 向量索引并跨类去重，调用大模型以零温度抽取结构化字段并附原文溯源；在解析层结合代码围栏剥离、状态机引号修复与白名单匹配收敛异常输出，提升参数提取稳定性。",
      },
      {
        label: "规则引擎与 LLM 混合报价架构",
        text: "将确定性算价与语义生成解耦，硬件选型、热分析与 BOM 成本核算由 Python 规则引擎查询物料库完成，保障核价 100% 可复核；基于 LangGraph 与 Pydantic AI 挂载领域工具生成系统原理框图，通过 Socket.IO 实时推送后端执行进度。",
      },
      {
        label: "ISO 26262 合规追溯与后端模块化",
        text: "构建 FSR→TSR→FMEA/DFA/HSI/BOM→测试脚本的数据模型与追溯链路，落地动态 RBAC 权限控制、事务级操作审计与按主机厂规范一键导出标准合规文档包；完成后端核心业务包化拆分并支持批量生成导出定制测试脚本。",
      },
      {
        label: "AI 可观测性与评测体系",
        text: "设计独立鉴权的 AI 指标统计接口与调用埋点方案，围绕 Token 消耗、检索命中率（Recall@K）与任务成功率建立监控口径，支撑后续多模型切换与检索质量迭代。",
      },
    ],
  },
  {
    title: "嘉利代码 Review Agent（嘉利股份）",
    stack:
      "Electron / Python / Ollama（qwen3.8:27b） / OpenAI 兼容多模型接口 / MCP / Gitea Actions / 企业微信 Webhook",
    desc: "基于 Electron 交付跨平台桌面工具，支持在 Windows 上评审车灯嵌入式 C 驱动代码。结合 112 条内部检查规则与领域知识库生成带源码行号的评审报告，并提供 CLI、MCP 和 Gitea CI 入口。",
    bullets: [
      {
        label: "多模型协同与路由评审架构",
        text: "基于 OpenAI 兼容协议封装统一模型调用层，默认运行在内网 qwen3.8:27b 保障代码不出域，同时支持按变更风险等级路由至其他高阶模型进行交叉复核，降低单一模型在复杂时序与跨函数逻辑上的误报与漏报。",
      },
      {
        label: "动态上下文预算与自适应分批",
        text: "自动探测模型上下文窗口（262K）并估算 Token 消耗，实现按补丁规模动态分批与超时自动缩批；小提交整批直发较固定分批提速约 30%，≤5,000 行大提交稳定零超时，辅以源码行号防幻觉校验与断点续跑机制。",
      },
      {
        label: "一致性治理与静态前置预筛",
        text: "通过低思考强度、首轮 JSON 强约束与硬编码前置预筛过滤无关条目，在千行级跨模块提交上将重复评审一致率从 81.2% 提升至 100%，送审条数缩减约 35%、耗时降低约 20%、单轮输出峰值减半且真实缺陷零误杀。",
      },
      {
        label: "CI 自动化闭环与知识库消歧",
        text: "统一 CLI、MCP Server 与 Gitea Actions 编排逻辑，支持驱动 diff 过滤、在线评审报告归档及企业微信双消息推送（220ms 送达），并沉淀内部术语与历史缺陷知识库用于无注释嵌入式代码消歧，预留与静态分析工具联动的预检扩展口。",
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
  title: "智能OA&客服系统",
  href: "https://github.com/c524069797/enterprise-agent-platform",
  stack: "Java / Spring Boot / MySQL / Redis / RabbitMQ / Python / FastAPI / LangGraph / Qdrant",
  desc: "面向内部许可证管理、审批和售后支持，智能客服已接入售后与技术支持团队。",
  bullets: [
    {
      label: "许可证与审批",
      text: "用审批状态机、乐观锁和幂等键管理许可证生成与续期，通过 RabbitMQ 解耦证书生成和通知，配合本地消息表与日终对账处理异常，重复配置时间降低 80% 以上。",
    },
    {
      label: "智能客服上线",
      text: "结合只读业务 API 和 RAG 知识库，支持审批解释、进度查询和故障诊断。覆盖 80% 以上高频咨询，平均响应从分钟级降至秒级，重复工单减少约 30%。",
    },
    {
      label: "Agent 平台扩展",
      text: "基于 LangGraph 编排检索与工具调用，验证人工审批、岗位权限、GraphRAG 和审计，以及 FastAPI 与 Spring AI 双后端的统一 API 契约。",
    },
  ],
};

export const BACKUP_PILOT_PROJECT: ProjectEntry = {
  title: "BackupPilot 智能备份助手",
  stack: "Python / LangGraph / Pydantic v2 / MCP / SQLite / zstd",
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
    title: "SportOracle 体育预测平台",
    href: "https://sport-oracle-indol.vercel.app",
    desc: "AI 体育预测与订单簿套利分析：设计盘口价差、YES/NO 互补合约及深度分析，评估滑点、手续费与双腿成交风险；未合规，暂未上线。",
    linkLabel: "项目入口",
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
