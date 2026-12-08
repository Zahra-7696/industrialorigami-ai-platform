import Image from "next/image";

import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { knowledgeHubUrl } from "@/lib/knowledgehub";

import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";

type ProjectItem = Dictionary["projects"]["items"][number];

type Props = {
  locale: Locale;
  dictionary: Dictionary;
  project: ProjectItem;
};

const labels: Record<
  Locale,
  {
    access: string;
    staffOnly: string;
    accessCopy: string;
    openHub: string;
    architecture: string;
    architectureCopy: string;
    agents: string;
    agentsCopy: string;
    evaluation: string;
    evaluationCopy: string;
    security: string;
    securityCopy: string;
    screenshots: string;
    screenshotsCopy: string;
    knowledge: string;
    operations: string;
    scheduling: string;
    privateModels: string;
  }
> = {
  en: {
    access: "Staff access",
    staffOnly: "Authorised staff only",
    accessCopy:
      "The public website explains the project, but the live KnowledgeHub is a separate authenticated staff application. Public visitors cannot register for access.",
    openHub: "Open Staff KnowledgeHub",
    architecture: "How it works",
    architectureCopy:
      "Approved private repositories and technical documents are parsed with structure and provenance, indexed locally, retrieved through dense and sparse search, reranked, and passed to local LLMs. Specialist agents use controlled tools through MCP and LangGraph.",
    agents: "Specialist agents",
    agentsCopy:
      "The current graph includes Supervisor, Code, Document, Knowledge, Scheduling and Critic roles, with a separate approval-gated Email / Invitation Agent.",
    evaluation: "Evaluation and evidence",
    evaluationCopy:
      "Retrieval is measured with MRR, Recall@K, nDCG and latency. Answers expose source evidence, citation validity and grounding state, with citation repair and verification when required.",
    security: "Private-by-design",
    securityCopy:
      "The primary answer path uses self-hosted Ollama/Qwen models so approved internal material does not need to be sent to public AI assistants for document analysis. Repository access is allow-listed and read-only through MCP; calendar and email side effects require explicit human approval.",
    screenshots: "Working staff application",
    screenshotsCopy:
      "Public-safe screenshots from the running development system. Operational identifiers, staff contact data and internal source details are redacted for publication.",
    knowledge: "Cited Knowledge Assistant",
    operations: "Admin Knowledge Operations",
    scheduling: "Human-approved scheduling workflow",
    privateModels: "Local LLM + private RAG",
  },
  fa: {
    access: "دسترسی کارکنان",
    staffOnly: "فقط کارکنان مجاز",
    accessCopy:
      "وب‌سایت عمومی پروژه را معرفی می‌کند، اما KnowledgeHub زنده یک سامانه جداگانه و احراز هویت‌شده برای کارکنان است و ثبت‌نام عمومی ندارد.",
    openHub: "ورود به KnowledgeHub کارکنان",
    architecture: "نحوه کار",
    architectureCopy:
      "مخازن خصوصی و اسناد فنی مجاز با حفظ ساختار و منشأ پردازش و به‌صورت محلی ایندکس می‌شوند؛ بازیابی متراکم و واژگانی، reranking و مدل‌های زبانی محلی برای پاسخ‌گویی مبتنی بر منبع استفاده می‌شوند.",
    agents: "عامل‌های تخصصی",
    agentsCopy:
      "گراف فعلی شامل Supervisor، Code، Document، Knowledge، Scheduling و Critic است و Email / Invitation Agent نیز با تأیید انسانی جداگانه کار می‌کند.",
    evaluation: "ارزیابی و شواهد",
    evaluationCopy:
      "بازیابی با MRR، Recall@K، nDCG و زمان پاسخ ارزیابی می‌شود. پاسخ‌ها شواهد، اعتبار استناد و وضعیت grounding را نمایش می‌دهند.",
    security: "طراحی خصوصی و امن",
    securityCopy:
      "مسیر اصلی پاسخ از Ollama/Qwen خودمیزبان استفاده می‌کند تا تحلیل اسناد داخلی نیازمند ارسال آن‌ها به دستیارهای عمومی هوش مصنوعی نباشد. دسترسی MCP محدود و فقط‌خواندنی است و عملیات تقویم و ایمیل نیازمند تأیید صریح انسانی است.",
    screenshots: "سامانه در حال کار",
    screenshotsCopy:
      "تصاویر عمومی‌سازی‌شده از سامانه توسعه‌ای در حال اجرا. شناسه‌های عملیاتی، اطلاعات تماس کارکنان و جزئیات داخلی منابع برای انتشار حذف شده‌اند.",
    knowledge: "دستیار دانش با استناد",
    operations: "عملیات مدیریتی دانش",
    scheduling: "زمان‌بندی با تأیید انسانی",
    privateModels: "LLM محلی + RAG خصوصی",
  },
  zh: {
    access: "员工访问",
    staffOnly: "仅限授权员工",
    accessCopy:
      "公开网站用于介绍项目，但实时 KnowledgeHub 是独立的员工认证应用，不提供公众注册。",
    openHub: "打开员工 KnowledgeHub",
    architecture: "工作方式",
    architectureCopy:
      "获批准的私有代码库和技术文档按结构与来源进行解析和本地索引，通过稠密与稀疏检索、重排序和本地 LLM 生成有依据的答案。专用代理通过 MCP 与 LangGraph 使用受控工具。",
    agents: "专业代理",
    agentsCopy:
      "当前图包含 Supervisor、Code、Document、Knowledge、Scheduling 和 Critic，并配有独立且需要人工批准的 Email / Invitation Agent。",
    evaluation: "评估与证据",
    evaluationCopy:
      "检索使用 MRR、Recall@K、nDCG 和延迟指标评估。回答展示来源证据、引用有效性和 grounded 状态，并在需要时进行引用修复与验证。",
    security: "隐私优先设计",
    securityCopy:
      "主要回答路径使用自托管 Ollama/Qwen，使获批准的内部资料无需发送给公共 AI 助手进行文档分析。MCP 仓库访问采用白名单和只读模式，日历与邮件操作必须经过明确人工批准。",
    screenshots: "运行中的员工应用",
    screenshotsCopy:
      "来自开发系统的公开安全截图。运营标识、员工联系信息和内部来源细节已做脱敏处理。",
    knowledge: "带引用的知识助手",
    operations: "管理员知识运维",
    scheduling: "人工批准的日程工作流",
    privateModels: "本地 LLM + 私有 RAG",
  },
  pa: {
    access: "ਸਟਾਫ਼ ਐਕਸੈੱਸ",
    staffOnly: "ਕੇਵਲ ਅਧਿਕ੍ਰਿਤ ਸਟਾਫ਼",
    accessCopy:
      "ਪਬਲਿਕ ਵੈੱਬਸਾਈਟ ਪ੍ਰੋਜੈਕਟ ਦੀ ਜਾਣਕਾਰੀ ਦਿੰਦੀ ਹੈ, ਪਰ ਲਾਈਵ KnowledgeHub ਵੱਖਰਾ authenticated staff application ਹੈ ਅਤੇ public registration ਉਪਲਬਧ ਨਹੀਂ ਹੈ।",
    openHub: "Staff KnowledgeHub ਖੋਲ੍ਹੋ",
    architecture: "ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ",
    architectureCopy:
      "ਮਨਜ਼ੂਰਸ਼ੁਦਾ private repositories ਅਤੇ technical documents ਨੂੰ structure ਅਤੇ provenance ਨਾਲ parse ਕਰਕੇ local index ਕੀਤਾ ਜਾਂਦਾ ਹੈ; dense/sparse retrieval, reranking ਅਤੇ local LLM grounded answers ਲਈ ਵਰਤੇ ਜਾਂਦੇ ਹਨ।",
    agents: "Specialist agents",
    agentsCopy:
      "ਮੌਜੂਦਾ graph ਵਿੱਚ Supervisor, Code, Document, Knowledge, Scheduling ਅਤੇ Critic ਹਨ, ਨਾਲ ਹੀ ਵੱਖਰਾ approval-gated Email / Invitation Agent ਹੈ।",
    evaluation: "Evaluation ਅਤੇ evidence",
    evaluationCopy:
      "Retrieval ਨੂੰ MRR, Recall@K, nDCG ਅਤੇ latency ਨਾਲ ਮਾਪਿਆ ਜਾਂਦਾ ਹੈ। Answers source evidence, citation validity ਅਤੇ grounding state ਦਿਖਾਉਂਦੇ ਹਨ।",
    security: "Private-by-design",
    securityCopy:
      "Primary answer path self-hosted Ollama/Qwen ਵਰਤਦਾ ਹੈ ਤਾਂ ਜੋ approved internal material ਨੂੰ public AI assistants ਕੋਲ document analysis ਲਈ ਭੇਜਣ ਦੀ ਲੋੜ ਨਾ ਪਵੇ। MCP access allow-listed ਅਤੇ read-only ਹੈ ਅਤੇ calendar/email actions ਲਈ explicit human approval ਲਾਜ਼ਮੀ ਹੈ।",
    screenshots: "ਚੱਲ ਰਿਹਾ staff application",
    screenshotsCopy:
      "Running development system ਦੀਆਂ public-safe screenshots। Operational identifiers, staff contact data ਅਤੇ internal source details publication ਲਈ redact ਕੀਤੀਆਂ ਗਈਆਂ ਹਨ।",
    knowledge: "Cited Knowledge Assistant",
    operations: "Admin Knowledge Operations",
    scheduling: "Human-approved scheduling",
    privateModels: "Local LLM + private RAG",
  },
};

const screenshots = [
  {
    src: "/projects/knowledgehub/knowledge-assistant.webp",
    key: "knowledge" as const,
    width: 2048,
    height: 819,
  },
  {
    src: "/projects/knowledgehub/knowledge-operations.webp",
    key: "operations" as const,
    width: 2048,
    height: 1046,
  },
  {
    src: "/projects/knowledgehub/schedule-workflow.webp",
    key: "scheduling" as const,
    width: 2048,
    height: 1267,
  },
];

export function AgenticAiPlatformPage({
  locale,
  dictionary,
  project,
}: Props) {
  const content = dictionary.projects;
  const text = labels[locale];

  return (
    <main>
      <PageHero
        eyebrow={`${content.eyebrow} · ${project.category}`}
        title={project.title}
        description={project.summary}
      />

      <section className="section-white pt-8 sm:pt-10">
        <div className="site-container">
          <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="soft-panel rounded-[2rem] p-7">
              <p className="page-eyebrow">{text.access}</p>
              <h2 className="mt-3 text-2xl font-black text-brand-900">
                {text.staffOnly}
              </h2>
              <p className="mt-4 max-w-3xl leading-7 text-slate-600">
                {text.accessCopy}
              </p>
            </div>
            <a
              href={knowledgeHubUrl}
              target="_blank"
              rel="noreferrer"
              className="button-primary justify-center"
            >
              🔒 {text.openHub} ↗
            </a>
          </div>
        </div>
      </section>

      <section className="section-space section-white">
        <div className="site-container grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <aside className="soft-panel rounded-[2rem] p-7">
            <p className="page-eyebrow">{content.statusTitle}</p>
            <p className="mt-4 text-2xl font-black text-brand-900">
              {project.status}
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              {project.statusDescription}
            </p>
            <div className="mt-6 rounded-2xl bg-brand-950 p-5 text-white">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-gold">
                {text.privateModels}
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Ollama · Qwen · Qdrant · BGE-M3 · BM25 · MCP · LangGraph
              </p>
            </div>
          </aside>

          <div>
            <SectionHeading title={content.overviewTitle} />
            <div className="mt-6 space-y-5 leading-8 text-slate-600">
              {project.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space section-soft border-y border-slate-200">
        <div className="site-container">
          <SectionHeading
            eyebrow="RAG · LLM · Agents · MCP"
            title={text.architecture}
            description={text.architectureCopy}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="light-card rounded-3xl p-6">
              <p className="page-eyebrow">01</p>
              <h3 className="mt-4 text-xl font-black text-brand-900">
                {text.agents}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">{text.agentsCopy}</p>
            </article>
            <article className="light-card rounded-3xl p-6">
              <p className="page-eyebrow">02</p>
              <h3 className="mt-4 text-xl font-black text-brand-900">
                {text.evaluation}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                {text.evaluationCopy}
              </p>
            </article>
            <article className="light-card rounded-3xl p-6">
              <p className="page-eyebrow">03</p>
              <h3 className="mt-4 text-xl font-black text-brand-900">
                {text.security}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">{text.securityCopy}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-space section-white">
        <div className="site-container grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title={content.technologyTitle} />
            <div className="mt-7 grid gap-3">
              {project.technology.map((item) => (
                <div
                  key={item}
                  className="light-card rounded-2xl px-5 py-4 text-slate-600"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading title={content.valueTitle} />
            <div className="mt-7 grid gap-3">
              {project.value.map((item) => (
                <div
                  key={item}
                  className="light-card rounded-2xl px-5 py-4 text-slate-600"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space section-soft border-y border-slate-200">
        <div className="site-container">
          <SectionHeading
            eyebrow={text.staffOnly}
            title={text.screenshots}
            description={text.screenshotsCopy}
            centered
          />
          <div className="mt-10 grid gap-8">
            {screenshots.map((screenshot) => (
              <figure
                key={screenshot.src}
                className="overflow-hidden rounded-[2rem] border border-slate-200 bg-brand-950 shadow-xl"
              >
                <Image
                  src={screenshot.src}
                  alt={text[screenshot.key]}
                  width={screenshot.width}
                  height={screenshot.height}
                  unoptimized
                  className="h-auto w-full"
                />
                <figcaption className="border-t border-white/10 px-6 py-4 text-sm font-bold text-slate-200">
                  {text[screenshot.key]}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space section-white">
        <div className="site-container">
          <SectionHeading
            eyebrow={content.roadmapEyebrow}
            title={content.roadmapTitle}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {project.roadmap.map((step) => (
              <article key={step.title} className="light-card rounded-3xl p-6">
                <p className="page-eyebrow">{step.phase}</p>
                <h3 className="mt-4 text-xl font-black text-brand-900">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href={knowledgeHubUrl}
              target="_blank"
              rel="noreferrer"
              className="button-primary"
            >
              🔒 {text.openHub} ↗
            </a>
            <p className="mt-3 text-sm text-slate-500">{text.staffOnly}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
