import { notFound } from "next/navigation";

import { StaffKnowledgeHubLauncherPage } from "@/components/pages/StaffKnowledgeHubLauncherPage";
import { isLocale, type Locale } from "@/i18n/config";

type PageProps = {
  params: Promise<{ lang: string }>;
};

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  return <StaffKnowledgeHubLauncherPage locale={lang as Locale} />;
}
