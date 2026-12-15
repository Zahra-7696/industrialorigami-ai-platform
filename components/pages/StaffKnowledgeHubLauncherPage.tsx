"use client";

import { useEffect, useState } from "react";

import type { Locale } from "@/i18n/config";

type Props = {
  locale: Locale;
};

const SETUP_ACK_KEY = "ioai_staff_hub_setup_ack_v1";
const localHubUrl = "http://127.0.0.1:3001/login";
const setupCommand =
  'powershell -ExecutionPolicy Bypass -Command "irm https://www.industrialorigami.ai/downloads/install-knowledgehub.ps1 | iex"';

const labels: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    intro: string;
    open: string;
    privacy: string;
    calendar: string;
    modalTitle: string;
    modalCopy: string;
    commandLabel: string;
    copy: string;
    copied: string;
    dontShow: string;
    continue: string;
    cancel: string;
    mobileTitle: string;
    mobileCopy: string;
    close: string;
  }
> = {
  en: {
    eyebrow: "STAFF KNOWLEDGEHUB",
    title: "Private local AI for authorised staff",
    intro:
      "KnowledgeHub runs locally on each authorised staff computer. Staff authentication, local AI, retrieval indexes and approved internal data remain on that computer.",
    open: "Open Staff KnowledgeHub",
    privacy:
      "AI inference, embeddings, indexes and approved company documents remain on the authorised staff computer rather than being sent to a public AI assistant.",
    calendar:
      "Shared scheduling can connect to one approved CalDAV/Nextcloud service while the AI and RAG runtime stays local.",
    modalTitle: "First time on this computer?",
    modalCopy:
      "Before opening KnowledgeHub for the first time, run this one-time PowerShell command on the authorised Windows computer. It installs or checks the required local tools and configures the private Hub.",
    commandLabel: "One-time setup command",
    copy: "Copy command",
    copied: "Copied",
    dontShow: "Do not show this setup message again on this computer.",
    continue: "Continue to login",
    cancel: "Cancel",
    mobileTitle: "Use your authorised computer",
    mobileCopy:
      "The current Staff KnowledgeHub runs locally on an authorised Windows computer. A phone or tablet cannot use its own 127.0.0.1 address to reach that computer. Open this page on your authorised computer instead.",
    close: "Close",
  },
  fa: {
    eyebrow: "KNOWLEDGEHUB کارکنان",
    title: "هوش مصنوعی خصوصی و محلی برای کارکنان مجاز",
    intro:
      "KnowledgeHub روی رایانه هر کاربر مجاز به‌صورت محلی اجرا می‌شود و احراز هویت، مدل‌های محلی، ایندکس‌ها و داده‌های داخلی روی همان رایانه باقی می‌مانند.",
    open: "ورود به KnowledgeHub کارکنان",
    privacy:
      "استنتاج هوش مصنوعی، embeddingها، indexها و اسناد مجاز شرکت روی رایانه کاربر مجاز باقی می‌مانند.",
    calendar:
      "زمان‌بندی مشترک می‌تواند به یک سرویس مورد تأیید CalDAV/Nextcloud متصل شود، در حالی که AI و RAG محلی باقی می‌مانند.",
    modalTitle: "اولین بار روی این رایانه است؟",
    modalCopy:
      "پیش از اولین ورود، این دستور PowerShell را یک‌بار روی رایانه ویندوزی مجاز اجرا کنید تا ابزارهای لازم بررسی یا نصب و KnowledgeHub خصوصی آماده شود.",
    commandLabel: "دستور نصب یک‌باره",
    copy: "کپی دستور",
    copied: "کپی شد",
    dontShow: "این پیام راه‌اندازی دوباره روی این رایانه نمایش داده نشود.",
    continue: "ادامه به صفحه ورود",
    cancel: "انصراف",
    mobileTitle: "از رایانه مجاز خود استفاده کنید",
    mobileCopy:
      "نسخه فعلی KnowledgeHub به‌صورت محلی روی رایانه ویندوزی مجاز اجرا می‌شود. تلفن یا تبلت نمی‌تواند با 127.0.0.1 خود به KnowledgeHub رایانه شما متصل شود. این صفحه را روی رایانه مجاز باز کنید.",
    close: "بستن",
  },
  zh: {
    eyebrow: "员工 KNOWLEDGEHUB",
    title: "面向授权员工的本地私有 AI",
    intro:
      "KnowledgeHub 在每位授权员工自己的电脑上本地运行。身份验证、本地 AI、检索索引和批准的内部数据保留在该电脑上。",
    open: "打开员工 KnowledgeHub",
    privacy:
      "AI 推理、嵌入、索引和获批准的公司文档保留在授权员工电脑本地。",
    calendar:
      "共享日程可以连接到一个获批准的 CalDAV/Nextcloud 服务，而 AI 与 RAG 运行时保持本地。",
    modalTitle: "第一次在这台电脑上使用？",
    modalCopy:
      "首次打开前，请在授权的 Windows 电脑上运行一次下面的 PowerShell 命令，以安装或检查所需工具并配置私有 KnowledgeHub。",
    commandLabel: "一次性安装命令",
    copy: "复制命令",
    copied: "已复制",
    dontShow: "不要在这台电脑上再次显示此设置消息。",
    continue: "继续登录",
    cancel: "取消",
    mobileTitle: "请使用授权电脑",
    mobileCopy:
      "当前 Staff KnowledgeHub 在授权 Windows 电脑上本地运行。手机或平板自己的 127.0.0.1 无法连接到你的电脑。请在授权电脑上打开此页面。",
    close: "关闭",
  },
  pa: {
    eyebrow: "STAFF KNOWLEDGEHUB",
    title: "Authorised staff ਲਈ private local AI",
    intro:
      "KnowledgeHub ਹਰ authorised staff computer ਉੱਤੇ local ਚੱਲਦੀ ਹੈ। Authentication, local AI, indexes ਅਤੇ approved internal data ਉਸੇ computer ਉੱਤੇ ਰਹਿੰਦੇ ਹਨ।",
    open: "Staff KnowledgeHub ਖੋਲ੍ਹੋ",
    privacy:
      "AI inference, embeddings, indexes ਅਤੇ approved company documents authorised staff computer ਉੱਤੇ local ਰਹਿੰਦੇ ਹਨ।",
    calendar:
      "Shared scheduling ਇੱਕ approved CalDAV/Nextcloud service ਨਾਲ connect ਹੋ ਸਕਦੀ ਹੈ, ਜਦਕਿ AI ਅਤੇ RAG local ਰਹਿੰਦੇ ਹਨ।",
    modalTitle: "ਇਸ computer ਉੱਤੇ ਪਹਿਲੀ ਵਾਰ?",
    modalCopy:
      "ਪਹਿਲੀ ਵਾਰ Hub ਖੋਲ੍ਹਣ ਤੋਂ ਪਹਿਲਾਂ authorised Windows computer ਉੱਤੇ ਹੇਠਾਂ ਦਿੱਤਾ PowerShell command ਇੱਕ ਵਾਰ ਚਲਾਓ।",
    commandLabel: "One-time setup command",
    copy: "Copy command",
    copied: "Copied",
    dontShow: "ਇਸ computer ਉੱਤੇ ਇਹ setup message ਦੁਬਾਰਾ ਨਾ ਦਿਖਾਓ।",
    continue: "Continue to login",
    cancel: "Cancel",
    mobileTitle: "ਆਪਣਾ authorised computer ਵਰਤੋ",
    mobileCopy:
      "Current Staff KnowledgeHub authorised Windows computer ਉੱਤੇ local ਚੱਲਦੀ ਹੈ। Phone ਜਾਂ tablet ਦਾ 127.0.0.1 ਤੁਹਾਡੇ computer ਤੱਕ ਨਹੀਂ ਪਹੁੰਚਦਾ। ਇਹ page authorised computer ਉੱਤੇ ਖੋਲ੍ਹੋ।",
    close: "Close",
  },
};

export function StaffKnowledgeHubLauncherPage({ locale }: Props) {
  const text = labels[locale];
  const [setupOpen, setSetupOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mobile =
      window.matchMedia("(max-width: 767px)").matches ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    setIsMobile(mobile);
  }, []);

  async function copyCommand() {
    await navigator.clipboard.writeText(setupCommand);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  function openHub() {
    if (isMobile) {
      setMobileOpen(true);
      return;
    }

    const acknowledged = window.localStorage.getItem(SETUP_ACK_KEY) === "1";
    if (acknowledged) {
      window.open(localHubUrl, "_blank", "noopener,noreferrer");
      return;
    }

    setSetupOpen(true);
  }

  function continueToLogin() {
    if (dontShowAgain) {
      window.localStorage.setItem(SETUP_ACK_KEY, "1");
    }
    setSetupOpen(false);
    window.open(localHubUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="section-white min-h-[calc(100vh-5rem)]">
      <section className="site-container py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <p className="page-eyebrow">{text.eyebrow}</p>
          <h1 className="section-title mt-5 max-w-4xl">{text.title}</h1>
          <p className="section-copy mt-6 max-w-3xl">{text.intro}</p>

          <div className="mt-10 soft-panel rounded-[2rem] p-7 sm:p-9">
            <p className="page-eyebrow">AUTHORISED STAFF ONLY</p>
            <h2 className="mt-3 text-2xl font-black text-brand-900">
              {text.open}
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-600">
              Use the button below from the authorised computer where your private
              KnowledgeHub runtime is installed.
            </p>
            <button
              type="button"
              onClick={openHub}
              className="button-primary mt-6 justify-center"
            >
              🔒 {text.open} ↗
            </button>
          </div>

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

      {setupOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <section className="w-full max-w-2xl rounded-[2rem] border border-slate-700 bg-brand-950 p-6 text-white shadow-2xl sm:p-8">
            <p className="page-eyebrow">{text.commandLabel}</p>
            <h2 className="mt-3 text-2xl font-black">{text.modalTitle}</h2>
            <p className="mt-4 leading-7 text-slate-300">{text.modalCopy}</p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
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

            <label className="mt-5 flex items-start gap-3 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={dontShowAgain}
                onChange={(event) => setDontShowAgain(event.target.checked)}
                className="mt-1"
              />
              <span>{text.dontShow}</span>
            </label>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSetupOpen(false)}
                className="rounded-xl border border-slate-600 px-5 py-3 font-bold text-slate-200"
              >
                {text.cancel}
              </button>
              <button
                type="button"
                onClick={continueToLogin}
                className="rounded-xl bg-sky-500 px-5 py-3 font-bold text-slate-950"
              >
                {text.continue}
              </button>
            </div>
          </section>
        </div>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <section className="w-full max-w-lg rounded-[2rem] border border-slate-700 bg-brand-950 p-7 text-white shadow-2xl">
            <p className="page-eyebrow">DESKTOP REQUIRED</p>
            <h2 className="mt-3 text-2xl font-black">{text.mobileTitle}</h2>
            <p className="mt-4 leading-7 text-slate-300">{text.mobileCopy}</p>
            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-sky-500 px-5 py-3 font-bold text-slate-950"
              >
                {text.close}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
