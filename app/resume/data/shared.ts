import type { Bullet, OtherWork, ProjectEntry } from "./types";

export const JIALI_PROJECTS: ProjectEntry[] = [
  {
    title: "车辆报价与功能安全助手（嘉利股份）",
    stack:
      "Python / Flask / LangGraph / Pydantic AI / FAISS / Ollama（qwen3.8:27b） / Vue 3 / TypeScript / Element Plus / SQLite / Socket.IO",
    desc: "面向汽车 LED 车灯硬件方案评估、电子成本报价与 ISO 26262 功能安全文档编制的工程辅助平台，覆盖客户 SOR/FSR 需求解析、选型核价、系统原理框图生成、FSR→TSR→测试追溯及全套合规资料导出。",
    bullets: [
      {
        label: "SOR 需求 RAG 解析与三层容错",
        text: "按 MCU、供电、安全要求等 7 类业务维度定向检索内存 FAISS（每类 Top-3 跨类去重），调用内网 qwen3.8:27b（temperature=0）抽取结构化 JSON 回填表单并附原文与章节号溯源；通过代码围栏剥离、正则提取、字符级状态机引号修复与白名单三级匹配收敛脏输出，人工直接对照原文复核。",
      },
      {
        label: "混合报价主链与流式输出",
        text: "拆分确定性核算与语义生成边界——第 1–6、8–9 章报告（驱动评估、热分析、BOM 成本）由 Python 规则引擎查 module_prices.db（555 条芯片模块、213 条选型规则、496 条 LED 与 546 条连接器价表）计算，保障核价 100% 可复核；基于 LangGraph 与 Pydantic AI（挂载 24 个领域工具）由模型生成第 7 章系统原理框图，经 Socket.IO 流式推送前端并沉淀 144 条历史报价任务。",
      },
      {
        label: "ISO 26262 功能安全工作台",
        text: "搭建 FSR→TSR→FMEA/DFA/HSI/BOM→测试脚本追溯闭环与 5 项动态 RBAC 权限枚举，支持按主机厂规范一键导出含 18 个标准目录的 Part4–6/Part8 文档包（Word/PDF/Excel）；完成后端 58 个模块（131 条路由）与前端超长单文件模块化拆分（4,212 行拆至 279 行主容器 + 16 个子模块），批量生成导入 99 条 Python/CAPL/C 定制测试脚本，实现 5 个案例待生成脚本清零。",
      },
      {
        label: "紧凑工作台重构与 AI 可观测性",
        text: "将原报价长页面重构为 Vue 3 + Element Plus 四页签折叠工作台，真实报价报告首屏高度由 37,273px 压降至 736px（压缩 98%），通过 13 项领域单测与 16 项 Playwright 端到端验收；设计并落地仅超管可见的 AI 指标控制台首版与后端独立鉴权，明确 Token 预算、RAG 注入率与 Recall@K 口径。",
      },
    ],
  },
  {
    title: "嘉利代码 Review Agent（嘉利股份）",
    stack:
      "Python（零外部依赖标准库） / Ollama（qwen3.8:27b，262K 窗口） / MCP / Gitea Actions / 企业微信 Webhook",
    desc: "面向嵌入式车灯 C 驱动与代码提交的自动化静态评审 Agent，结合 112 条企业避坑 Checklist 与领域知识库，输出带源码行号防幻觉证据的 Markdown 报告并推送企业微信，统一复用在 CLI、Shell、MCP 与 Gitea CI 四个入口。",
    bullets: [
      {
        label: "动态上下文预算与自适应分批",
        text: "自动探测内网 Ollama 实际窗口（262,144 tokens），本地 Token 估算与服务端实测比达 1.00；设计 auto 动态分批策略，≤300 行小补丁整批直发较固定 56 分批提速约 30%（466.6s 降至 327.2s），大补丁自动拆批，结合行号防幻觉校验、断点续跑与导出前自动复核，核心链路覆盖 48 项自动化回归测试。",
      },
      {
        label: "评审一致性治理与前置预筛",
        text: "落地 auto 分批 + 首轮 json_mode + reasoning_effort=low + 保守口径组合方案，并引入硬编码前置预筛（8 类模块「不适用」+ 22 类台架/流程「待验证」）；在 1,024 行跨模块大提交上，重复评审一致率从 81.2% 提升至 100.0%（112/112 零差异），送审条数由 112 条压至 72 条，耗时降约 20%（526–553s 降至 434s）、单轮输出峰值减半（25,088 降至 13,189 tokens）且真实缺陷零误杀。",
      },
      {
        label: "多轮阶梯压测与超时拐点摸底",
        text: "完成 4 轮对照与无知识库消融实验，覆盖 520 / 1,024 / 2,000 / 5,000 / 8,000 行及全量 90 文件驱动库压测；验证安全稳健上限为 ≤5,000 行（0 超时、0 降级，耗时稳定在 434–464s），在 90 文件全量库上 auto 组内一致率达 100.0%（显著高于固定 56 批的 84.8%），明确 5,000–8,000 行超时拐点与拆批降级策略。",
      },
      {
        label: "多入口编排与企微通知闭环",
        text: "统一 CLI、MCP Server、Shell 脚本与 Gitea CI 工作流编排，支持驱动 diff 过滤与企业微信 markdown_v2 双消息推送（详细评审表 + 独立结论），实测 220ms 稳定送达，并沉淀内网领域术语与历史避坑知识库供真实无注释工程代码消歧。",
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

/** 企业 Agent 独立 Python 版本中的后续实践，与任职经历分开标注。 */
export const WEB_SDK_EXTENSION: Bullet = {
  label: "Web SDK 埋点扩展（2026.10）",
  text: "在企业 Agent 独立 Python 版本中补充 Web SDK，使用异步加载与初始化前队列接入问答埋点；通过单例初始化、事件/业务动作 ID 和服务端唯一约束处理重复上报，结合批量发送、指数退避、ACK 确认与页面离开时的 keepalive 发送处理网络异常。",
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
