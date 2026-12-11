import ResumeView from "./ResumeView";

export default async function ResumePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string | string[] }>;
}) {
  const { lang } = await searchParams;
  return <ResumeView languageParam={lang} />;
}
