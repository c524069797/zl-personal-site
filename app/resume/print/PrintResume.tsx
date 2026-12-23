'use client';

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { renderRich } from "../rich-text";
import { RESUME_VERSIONS, resumeDataMap } from "../data";
import type { Bullet, ResumeData, ResumeVersion } from "../data";
import { englishResume } from "../data/english";
import { resumeLabels, type ResumeLanguage } from "../language";
import { useResumeLanguage } from "../use-resume-language";

/**
 * 打印版简历渲染器（PDF 的数据源）。
 *
 * 三个版本（全栈 / Web 开发 / 后端）共用这一份渲染逻辑，内容全部来自 app/resume/data，
 * 与在线简历页同源——改数据层，网站和 PDF 一起变。
 */

const CONTACTS = ["158-7444-2813", "chenzhuo995@gmail.com", "clczl.asia"];

const VERSION_LABELS: Record<ResumeVersion, string> = {
  fullstack: "AI 全栈",
  frontend: "AI Web 开发",
  backend: "AI 后端",
};

const TEMPLATES = [
  { key: "tech", zh: "科技青", en: "Teal" },
  { key: "card", zh: "卡片白", en: "White" },
  { key: "navy", zh: "商务蓝", en: "Navy" },
];

function printUrl(version: ResumeVersion, template: string, language: ResumeLanguage) {
  const path = version === "fullstack" || language === "en" ? "/resume/print" : `/resume/print/${version}`;
  return `${path}?${new URLSearchParams({ template, lang: language })}`;
}

function SkillTag({ children, template }: { children: React.ReactNode; template: string }) {
  const styles: Record<string, string> = {
    tech: "inline-flex items-center rounded border border-cyan-200 bg-cyan-50 px-2 py-0.5 text-[11px] leading-tight text-cyan-700",
    card: "inline-flex items-center rounded-md border border-gray-200 bg-white px-2 py-0.5 text-[11px] leading-tight text-gray-700 shadow-sm",
    navy: "inline-flex items-center rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] leading-tight text-indigo-700",
  };
  return <span className={styles[template] || styles.tech}>{children}</span>;
}

function BulletItems({ bullets, className, separator }: { bullets: Bullet[]; className: string; separator: string }) {
  if (!bullets.length) return null;
  return (
    <ul className={className}>
      {bullets.map((b) => (
        <li key={b.label}>
          <strong>{b.label}{separator}</strong>
          {b.text}
        </li>
      ))}
    </ul>
  );
}

function ResumeContent({ data, template, version, language }: { data: ResumeData; template: string; version: ResumeVersion; language: ResumeLanguage }) {
  const [showOtherWorks, setShowOtherWorks] = useState(true);
  const [showAdvantages, setShowAdvantages] = useState(true);
  const labels = resumeLabels[language];
  const isEnglish = language === "en";

  const isCard = template === "card";
  const isNavy = template === "navy";

  const textMain = isNavy ? "text-gray-800" : "text-gray-900";

  const headerWrapper = isNavy
    ? "bg-[#1e3a5f] text-white p-6 -mx-8 -mt-8 mb-5"
    : isCard
    ? "mb-4 rounded-xl bg-gray-50 p-5 border border-gray-100"
    : "mb-4 border-l-[6px] border-cyan-500 pl-4 py-2";
  const headerName = isNavy
    ? "text-3xl font-bold tracking-tight text-white"
    : "text-2xl font-bold tracking-tight text-gray-900";
  const headerSub = isNavy
    ? "text-sm font-medium text-cyan-100 mt-1"
    : "text-sm font-medium text-gray-600 mt-1";
  const headerMeta = isNavy
    ? "mt-2 flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-cyan-100/80"
    : "mt-2 flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-gray-500";

  const sectionTitle = isNavy
    ? "mb-2 border-b-2 border-indigo-100 pb-1 text-sm font-bold uppercase tracking-wider text-[#1e3a5f]"
    : isCard
    ? "mb-2 flex items-center gap-2 text-sm font-bold text-gray-900"
    : "mb-2 border-b border-cyan-200 pb-0.5 text-sm font-bold uppercase tracking-wider text-cyan-700";

  const sectionDot = isCard ? <span className="inline-block h-2 w-2 rounded-full bg-cyan-500" /> : null;

  const expTitle = `text-sm font-bold ${textMain}`;
  const expDate = isEnglish ? "shrink-0 text-xs text-gray-600" : isNavy ? "text-xs text-indigo-400 font-medium" : "text-xs text-gray-400";
  const expRole = isNavy ? "text-xs italic text-indigo-500" : "text-xs italic text-gray-500";
  const expDesc = isEnglish ? "mt-0.5 text-xs text-gray-700" : "text-[11px] text-gray-500 mt-0.5";
  const expList = `mt-1 list-disc space-y-0.5 pl-4 leading-relaxed text-gray-800 ${isEnglish ? "text-xs" : "text-[11px]"}`;
  const techStack = isEnglish ? "text-[11px] font-semibold text-gray-600" : isNavy ? "text-[10px] text-indigo-400 font-semibold" : "text-[10px] text-gray-400 font-semibold";
  const overviewLabelClass = `${isEnglish ? "w-32" : "w-20"} shrink-0 whitespace-nowrap font-bold`;

  return (
    <div className={`bg-white ${textMain}`} lang={isEnglish ? "en" : "zh-CN"} data-resume-language={language}>
      {/* 工具栏：打印时隐藏 */}
      <div className="print:hidden">
        <div className="mx-auto flex max-w-4xl items-center justify-between border-b border-gray-200 bg-gray-50 px-6 py-3">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700">{labels.display}</span>
            <label className="flex cursor-pointer items-center gap-1.5 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={showOtherWorks}
                onChange={(e) => setShowOtherWorks(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-gray-300"
              />
              {labels.works}
            </label>
            <label className="flex cursor-pointer items-center gap-1.5 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={showAdvantages}
                onChange={(e) => setShowAdvantages(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-gray-300"
              />
              {labels.advantages}
            </label>
          </div>
          <div className="flex items-center gap-3">
            <a href={`/resume?lang=${language}`} className="text-sm text-cyan-600 hover:underline">
              ← {labels.backToResume}
            </a>
            <button
              onClick={() => window.print()}
              className="rounded-md bg-gray-900 px-4 py-1.5 text-sm text-white hover:bg-gray-800"
            >
              {labels.print}
            </button>
          </div>
        </div>

        {/* 版本切换 */}
        {!isEnglish && <div className="mx-auto max-w-4xl border-b border-gray-100 bg-white px-6 py-3">
          <span className="mr-3 text-sm font-medium text-gray-700">{labels.versions}</span>
          {RESUME_VERSIONS.map((v) => (
            <a
              key={v}
              href={printUrl(v, template, language)}
              className={`mr-2 inline-flex items-center rounded-full px-3 py-1 text-xs transition-colors ${
                version === v ? "bg-cyan-100 text-cyan-700 ring-1 ring-cyan-300" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {VERSION_LABELS[v]}
            </a>
          ))}
        </div>}

        {/* 模板切换 */}
        <div className="mx-auto max-w-4xl border-b border-gray-100 bg-white px-6 py-3">
          <span className="mr-3 text-sm font-medium text-gray-700">{labels.templates}</span>
          {TEMPLATES.map((t) => (
            <a
              key={t.key}
              href={printUrl(version, t.key, language)}
              className={`mr-2 inline-flex items-center rounded-full px-3 py-1 text-xs transition-colors ${
                template === t.key ? "bg-cyan-100 text-cyan-700 ring-1 ring-cyan-300" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {t[language]}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto box-border p-8" style={{ width: isEnglish ? "100%" : "210mm", maxWidth: "210mm", minHeight: isEnglish ? undefined : "297mm" }}>
        <header className={headerWrapper}>
          <h1 className={headerName}>{labels.name}</h1>
          <p className={headerSub}>{data.role}</p>
          <div className={headerMeta}>
            {CONTACTS.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </header>

        <section className="mb-3">
          <h2 className={sectionTitle}>
            {sectionDot}
            {labels.overview}
          </h2>
          <div className="text-[12px] leading-relaxed text-gray-900">
            {showAdvantages && (
              <p className="mb-1 text-[13px] leading-relaxed [&>strong]:font-bold">{renderRich(data.advantage)}</p>
            )}
            <p className="mb-2">{data.summary}</p>

            <div className="flex items-center gap-2">
              <h3 className={overviewLabelClass}>{labels.education}</h3>
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-bold">{labels.degree}</span>
                <span>2017.09 - 2021.06</span>
                <SkillTag template={template}>{labels.certificate}</SkillTag>
              </span>
            </div>

            <div className="mt-1 flex items-center gap-2">
              <h3 className={overviewLabelClass}>{labels.languages}</h3>
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <SkillTag template={template}>CET-6</SkillTag>
                <span>{labels.languageSkills}</span>
              </span>
            </div>

            <div className="mt-1 space-y-1">
              {data.skillGroups.map((g) => (
                <div className="flex items-baseline gap-2" key={g.title}>
                  <span className={overviewLabelClass}>{g.title}</span>
                  <span>{g.skills.join(labels.listSeparator)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-3">
          <h2 className={sectionTitle}>
            {sectionDot}
            {labels.experience}
          </h2>
          {data.experience.map((exp) => (
            <div className="mb-2" key={exp.company}>
              <div className="flex items-baseline justify-between">
                <h3 className={expTitle}>{exp.company}</h3>
                <span className={expDate}>{exp.date}</span>
              </div>
              <p className={expRole}>{exp.role}</p>
              <p className={expDesc}>{exp.desc}</p>
              <BulletItems bullets={exp.bullets} className={expList} separator={labels.colon} />
            </div>
          ))}
        </section>

        <section className={isEnglish ? "mb-3 print:break-before-page" : "mb-3"}>
          <h2 className={sectionTitle}>
            {sectionDot}
            {labels.projects}
          </h2>
          {data.projects.map((p) => (
            <div className={isEnglish ? "mb-2 break-inside-avoid" : "mb-1.5"} key={p.title}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <h4 className="text-xs font-bold text-gray-900">{p.title}</h4>
                <span className={techStack}>{p.stack}</span>
              </div>
              <p className={isEnglish ? "text-xs text-gray-700" : "text-[10px] text-gray-400"}>{p.desc}</p>
              <BulletItems bullets={p.bullets} className={expList} separator={labels.colon} />
            </div>
          ))}
        </section>

        {showOtherWorks && data.otherWorks.length > 0 && (
          <section>
            <h2 className={sectionTitle}>
              {sectionDot}
              {labels.works}
            </h2>
            <div className={`space-y-0.5 leading-relaxed text-gray-800 ${isEnglish ? "text-xs" : "text-[11px]"}`}>
              {data.otherWorks.map((w) => (
                <p key={w.title}>
                  <strong>{w.title}</strong>{labels.colon}{w.desc}{!isEnglish && w.linkLabel && `（${w.linkLabel}）`}
                </p>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function PrintInner({ version }: { version: ResumeVersion }) {
  const searchParams = useSearchParams();
  const template = searchParams.get("template") || "tech";
  const language = useResumeLanguage(searchParams.get("lang"));
  const data = language === "en" ? englishResume : resumeDataMap[version];
  return <ResumeContent data={data} template={template} version={version} language={language} />;
}

export function PrintResume({ version }: { version: ResumeVersion }) {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">加载中...</div>}>
      <PrintInner version={version} />
    </Suspense>
  );
}
