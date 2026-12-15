"use client";

import { useState } from "react";

import type { Locale } from "@/i18n/config";

type Props = {
  locale: Locale;
};

const labels: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    intro: string;
    open: string;
    firstTime: string;
    firstTimeCopy: string;
    commandLabel: string;
    copy: string;
    copied: string;
    requirements: string;
    privacy: string;
    calendar: string;
  }
> = {
  en: {
    eyebrow: "STAFF KNOWLEDGEHUB",
    title: "Private local AI for authorised staff",
    intro:
      "The public website stays online, while the private KnowledgeHub runs on each authorised staff computer. After one-time setup, the local Hub starts automatically when that Windows user signs in.",
    open: "Open local KnowledgeHub",
    firstTime: "First time on this computer?",
    firstTimeCopy:
      "Run the one-time PowerShell bootstrap below. It installs or checks Git, GitHub CLI, Python, Node.js and Ollama, authenticates to the private GitHub repository, clones the Hub into your local app-data folder, builds it, downloads the local Qwen models and registers automatic startup.",
    commandLabel: "One-time setup command",
    copy: "Copy command",
    copied: "Copied",
    requirements: "Requires Windows 10/11 and authorised access to the private Industrial Origami GitHub repository.",
    privacy:
      "AI inference, embeddings, indexes and approved company documents remain on the staff computer instead of being sent to a public AI assistant.",
    calendar:
      "Shared team scheduling still requires one shared online CalDAV/Nextcloud service. A separate local Nextcloud on every laptop is not a shared calendar.",
  },
  fa: {
    eyebrow: "KNOWLEDGEHUB کارکنان",
    title: "هوش مصنوعی خصوصی و محلی برای کارکنان مجاز",
    intro:
      "وب‌سایت عمومی همیشه آنلاین می‌ماند، اما KnowledgeHub خصوصی روی رایانه هر کاربر مجاز اجرا می‌شود. پس از نصب یک‌باره، Hub هنگام ورود همان کاربر به ویندوز به‌صورت خودکار اجرا می‌شود.",
    open: "باز کردن KnowledgeHub محلی",
    firstTime: "اولین بار روی این رایانه است؟",
    firstTimeCopy:
      "دستور PowerShell زیر را یک‌بار اجرا کنید. این فرایند Git، GitHub CLI، Python، Node.js و Ollama را نصب یا بررسی می‌کند، دسترسی شما به مخزن خصوصی GitHub را تأیید می‌کند، Hub را در فضای محلی کاربر نصب می‌کند، مدل‌های محلی Qwen را دریافت می‌کند و اجرای خودکار را ثبت می‌کند.",
    commandLabel: "دستور نصب یک‌باره",
    copy: "کپی دستور",
    copied: "کپی شد",
    requirements: "نیازمند Windows 10/11 و دسترسی مجاز به مخزن خصوصی GitHub شرکت است.",
    privacy:
      "استنتاج هوش مصنوعی، embeddingها، indexها و اسناد مجاز شرکت روی همان رایانه باقی می‌مانند و برای تحلیل روزمره به دستیار عمومی AI ارسال نمی‌شوند.",
    calendar:
      "زمان‌بندی مشترک تیم همچنان به یک سرویس آنلاین مشترک CalDAV/Nextcloud نیاز دارد. Nextcloud محلی جدا روی هر لپ‌تاپ یک تقویم مشترک ایجاد نمی‌کند.",
  },
  zh: {
    eyebrow: "员工 KNOWLEDGEHUB",
    title: "面向授权员工的本地私有 AI",
    intro:
      "公开网站保持在线，而私有 KnowledgeHub 运行在每位授权员工自己的电脑上。完成一次性安装后，Windows 用户登录时会自动启动本地 Hub。",
    open: "打开本地 KnowledgeHub",
    firstTime: "第一次在这台电脑上使用？",
    firstTimeCopy:
      "运行下面的一次性 PowerShell 命令。它会安装或检查 Git、GitHub CLI、Python、Node.js 和 Ollama，验证私有 GitHub 仓库权限，克隆并构建 Hub，下载本地 Qwen 模型，并注册自动启动。",
    commandLabel: "一次性安装命令",
    copy: "复制命令",
    copied: "已复制",
    requirements: "需要 Windows 10/11，并且需要获得 Industrial Origami 私有 GitHub 仓库的授权访问。",
    privacy:
      "AI 推理、嵌入、索引和经批准的公司文档保留在员工电脑本地，而不是发送给公共 AI 助手。",
    calendar:
      "共享团队日程仍然需要一个共享的在线 CalDAV/Nextcloud 服务。每台电脑各自运行本地 Nextcloud 并不会形成共享日历。",
  },
  pa: {
    eyebrow: "STAFF KNOWLEDGEHUB",
    title: "Authorised staff ਲਈ private local AI",
    intro:
      "Public website online ਰਹਿੰਦੀ ਹੈ, ਪਰ private KnowledgeHub ਹਰ authorised staff computer ਉੱਤੇ local ਚੱਲਦੀ ਹੈ। One-time setup ਤੋਂ ਬਾਅਦ Windows sign-in ਤੇ Hub ਆਪਣੇ ਆਪ start ਹੁੰਦੀ ਹੈ।",
    open: "Local KnowledgeHub ਖੋਲ੍ਹੋ",
    firstTime: "ਇਸ computer ਉੱਤੇ ਪਹਿਲੀ ਵਾਰ?",
    firstTimeCopy:
      "ਹੇਠਾਂ ਦਿੱਤਾ one-time PowerShell bootstrap ਚਲਾਓ। ਇਹ Git, GitHub CLI, Python, Node.js ਅਤੇ Ollama install/check ਕਰਦਾ ਹੈ, private GitHub access authenticate ਕਰਦਾ ਹੈ, Hub clone/build ਕਰਦਾ ਹੈ, local Qwen models download ਕਰਦਾ ਹੈ ਅਤੇ automatic startup register ਕਰਦਾ ਹੈ।",
    commandLabel: "One-time setup command",
    copy: "Copy command",
    copied: "Copied",
    requirements: "Windows 10/11 ਅਤੇ private Industrial Origami GitHub repository ਲਈ authorised access ਲੋੜੀਂਦਾ ਹੈ।",
    privacy:
      "AI inference, embeddings, indexes ਅਤੇ approved company documents staff computer ਉੱਤੇ local ਰਹਿੰਦੇ ਹਨ।",
    calendar:
      "Shared team scheduling ਲਈ ਇੱਕ shared online CalDAV/Nextcloud service ਅਜੇ ਵੀ ਲੋੜੀਂਦੀ ਹੈ। ਹਰ laptop ਉੱਤੇ ਵੱਖਰਾ local Nextcloud shared calendar ਨਹੀਂ ਬਣਾਉਂਦਾ।",
  },
};

const setupCommand =
  'powershell -ExecutionPolicy Bypass -Command "irm https://www.industrialorigami.ai/downloads/install-knowledgehub.ps1 | iex"';

export function StaffKnowledgeHubLauncherPage({ locale }: Props) {
  const text = labels[locale];
  const [copied, setCopied] = useState(false);

  async function copyCommand() {
    await navigator.clipboard.writeText(setupCommand);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <main className="section-white min-h-[calc(100vh-5rem)]">
      <section className="site-container py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <p className="page-eyebrow">{text.eyebrow}</p>
          <h1 className="section-title mt-5 max-w-4xl">{text.title}</h1>
          <p className="section-copy mt-6 max-w-3xl">{text.intro}</p>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <section className="soft-panel rounded-[2rem] p-7">
              <p className="page-eyebrow">ALREADY CONFIGURED</p>
              <h2 className="mt-3 text-2xl font-black text-brand-900">
                {text.open}
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Windows startup normally keeps the local Hub ready after the one-time setup.
              </p>
              <a
                href="http://127.0.0.1:3001/login"
                target="_blank"
                rel="noreferrer"
                className="button-primary mt-6 justify-center"
              >
                🔒 {text.open} ↗
              </a>
            </section>

            <section className="soft-panel rounded-[2rem] p-7">
              <p className="page-eyebrow">FIRST-TIME SETUP</p>
              <h2 className="mt-3 text-2xl font-black text-brand-900">
                {text.firstTime}
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                {text.firstTimeCopy}
              </p>
              <p className="mt-4 text-sm font-semibold text-brand-700">
                {text.requirements}
              </p>
            </section>
          </div>

          <section className="mt-6 rounded-[2rem] border border-slate-200 bg-brand-950 p-7 text-white shadow-xl">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-gold">
              {text.commandLabel}
            </p>
            <div className="mt-4 flex flex-col gap-3 lg:flex-row">
              <code className="min-w-0 flex-1 overflow-x-auto rounded-xl border border-white/10 bg-black/25 px-4 py-4 text-sm text-sky-200">
                {setupCommand}
              </code>
              <button
                type="button"
                onClick={copyCommand}
                className="rounded-xl border border-sky-400/50 px-5 py-3 font-bold text-sky-200 transition hover:bg-sky-400/10"
              >
                {copied ? text.copied : text.copy}
              </button>
            </div>
          </section>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="light-card rounded-3xl p-6">
              <p className="page-eyebrow">PRIVACY</p>
              <p className="mt-3 leading-7 text-slate-600">{text.privacy}</p>
            </div>
            <div className="light-card rounded-3xl p-6">
              <p className="page-eyebrow">SHARED CALENDAR</p>
              <p className="mt-3 leading-7 text-slate-600">{text.calendar}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
