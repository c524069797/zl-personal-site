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

/** AI Agent 后端版：投 Agent 后端 / LLM 应用后端 / Java 后端（AI 方向） */
export const backendResume: ResumeData = {
  tabLabel: "AI 后端",
  role: "AI Agent 后端工程师（Java · Python 双栈）",
  meta: "本科｜近 5 年企业级业务系统 + AI 应用后端经验",
  summary:
    "具备近 5 年企业级业务系统研发与 AI 应用后端落地经验，Java 与 Python 双栈均有实践。审批状态机、幂等设计、缓存一致性、MQ 事件解耦、定时对账、分布式限流与熔断降级等后端核心问题，均有真实系统或项目实践支撑；在 Agent 开发中重点关注状态持久化、人工审批、权限边界与失败降级，致力于构建可长期运行、可审计、可维护的系统。",

  skillGroups: [
    {
      title: "后端",
      iconKey: "backend",
      skills: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "Spring AI",
        "MyBatis-Plus",
        "Python",
        "FastAPI",
        "MySQL",
        "PostgreSQL",
        "Redis",
        "RabbitMQ",
        "Docker",
        "Nginx",
        "状态机",
        "幂等设计",
        "缓存一致性",
        "限流熔断",
        "RBAC 权限",
        "审计日志",
      ],
    },
    {
      title: "AI 技能",
      iconKey: "agent",
      skills: [
        "LangGraph",
        "HITL 人工审批",
        "Tool Calling",
        "MCP",
        "RAG",
        "Hybrid Retrieval",
        "GraphRAG",
        "Qdrant",
        "pgvector",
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
        "OpenAPI",
        "JUnit",
        "Pytest",
        "CI/CD",
      ],
    },
  ],

  experience: [
    JIALI_EXPERIENCE,
    {
      company: "广州鼎甲计算机科技有限公司",
      date: EMPLOYMENT_DATE,
      role: "Web 软件工程师（业务后端 + AI Agent 开发）",
      desc: "负责企业级备份软件、许可证与内部综合管理系统等核心业务模块的后端设计与实现，后期主导 AI Agent 与 RAG 能力在真实业务中的落地。",
      bullets: [
        SCUTECH_AI_DELIVERY,
        {
          label: "业务系统后端设计",
          text: "主导许可证生成、导入校验、续期升级、套餐/功能映射等流程设计与实现；围绕许可证生命周期设计审批状态机，以枚举转移表约束状态流转并通过乐观锁控制并发更新；以申请单号作为幂等键，结合数据库唯一索引与 Redis 防重锁实现幂等生成，支撑 50+ 种许可套餐动态组合，将重复配置时间降低 80% 以上。",
        },
        {
          label: "消息驱动与一致性",
          text: "审批通过后通过 RabbitMQ 解耦证书生成与钉钉、邮件通知，配合本地消息表补偿与消费幂等保障消息可靠处理；套餐配置采用 Redis Cache-Aside，降低热点查询压力；出货与生成记录通过每日定时对账校验最终一致性。",
        },
        {
          label: "权限与审计",
          text: "使用 Spring Security + JWT 实现 RBAC 角色权限校验，通过 AOP 切面统一记录操作者、对象及变更前后数据，并使用线程池异步写入审计日志。",
        },
        {
          label: "引擎接口协作",
          text: "配合 C++ 备份引擎团队进行接口联调，负责管理端的任务状态、错误信息与日志展示，结合接口响应协助定位备份/恢复链路问题。",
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
          label: "流程抽象",
          text: "主导备份/恢复向导框架设计与实现，工厂模式 + Context + Proxy 支持资源类型动态注入与跨步骤状态共享，将新增资源类型的开发周期从 2 周缩短到 2 天。",
        },
        {
          label: "实时链路",
          text: "WebSocket 推送结合缓冲队列与重连机制，保障任务状态秒级同步与长时间稳定运行；配合增量更新与分段加载优化万级任务列表。",
        },
        {
          label: "接口联调",
          text: "配合备份引擎团队进行接口联调，结合接口响应和日志协助定位任务状态、错误信息展示等链路问题。",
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
    "参与智能客服 Agent 上线和企业业务系统开发，实践了 RAG 检索、审批状态机、消息处理与接口联调。",
};
