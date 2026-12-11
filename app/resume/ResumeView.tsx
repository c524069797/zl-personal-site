'use client';

import type { ReactNode } from "react";
import { Fragment, useState } from "react";
import Link from "next/link";
import {
  BrainCircuit,
  Code2,
  Github,
  Globe2,
  Mail,
  Monitor,
  Phone,
} from "lucide-react";
import {
  BulletList,
  Button,
  Card,
  IconBadge,
  Paper,
  SectionHeading,
  Tag,
  Timeline,
  TimelineItem,
} from "czl-personal-ui";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LinkTransition } from "@/lib/link-transition";
import {
  SiAntdesign,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { renderRich } from "./rich-text";
import { resumeDataMap } from "./data";
import type { Bullet, SkillIconKey } from "./data";
import { englishResume } from "./data/english";
import { resumeLabels } from "./language";
import { useResumeLanguage } from "./use-resume-language";

const template = "showcase";
const version = "fullstack";

/** 技能分组标题左侧的图标 */
const groupIcons: Record<SkillIconKey, ReactNode> = {
  frontend: <Code2 size={14} />,
  backend: <Monitor size={14} />,
  agent: <BrainCircuit size={14} />,
};

/** 技能名 → 图标。查不到的技能不显示图标，新增技能不会崩 */
const skillIcons: Record<string, ReactNode> = {
  "Next.js": <SiNextdotjs size={12} />,
  React: <SiReact size={12} />,
  TypeScript: <SiTypescript size={12} />,
  "Ant Design": <SiAntdesign size={12} />,
  "Tailwind CSS": <SiTailwindcss size={12} />,
  "Node.js": <SiNodedotjs size={12} />,
  Python: <SiPython size={12} />,
  PostgreSQL: <SiPostgresql size={12} />,
  Redis: <SiRedis size={12} />,
};

const CONTACTS = {
  phone: "158-7444-2813",
  email: "chenzhuo995@gmail.com",
  github: "github.com/c524069797",
  githubUrl: "https://github.com/c524069797",
  site: "clczl.asia",
  siteUrl: "https://www.clczl.asia",
};

function ResumeBackground() {
  return (
    <div className="resume-tech-bg print:hidden" aria-hidden="true">
      <div className="tech-light-strip tech-light-strip-left" />
      <div className="tech-light-strip tech-light-strip-left-2" />
      <div className="tech-light-strip tech-light-strip-right" />
      <div className="tech-light-strip tech-light-strip-right-2" />
      <div className="tech-corner-dot tech-corner-dot-tl" />
      <div className="tech-corner-dot tech-corner-dot-tr" />
      <div className="tech-corner-dot tech-corner-dot-bl" />
      <div className="tech-corner-dot tech-corner-dot-br" />
      <div className="tech-hex tech-hex-1" />
      <div className="tech-hex tech-hex-2" />
      <div className="tech-hex tech-hex-3" />
      <div className="tech-line tech-line-1" />
      <div className="tech-line tech-line-2" />
      <div className="tech-line tech-line-3" />
    </div>
  );
}

function ResumeSection({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section className="resume-section">
      <SectionHeading className="resume-section-title">{title}</SectionHeading>
      {children}
    </section>
  );
}

function SkillTag({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <Tag icon={icon} size="sm">
      {children}
    </Tag>
  );
}

function ContactItem({
  children,
  href,
  icon,
}: {
  children: ReactNode;
  href?: string;
  icon: ReactNode;
}) {
  const content = href ? (
    <a className="resume-link" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <span>{children}</span>
  );

  return (
    <p className="resume-contact-item">
      <IconBadge size="sm">{icon}</IconBadge>
      {content}
    </p>
  );
}

/** 把「标签：描述」条目渲染成加粗标签 + 正文 */
function renderBullets(bullets: Bullet[], separator: string) {
  return bullets.map((bullet) => (
    <Fragment key={bullet.label}>
      <strong>{bullet.label}{separator}</strong>
      {bullet.text}
    </Fragment>
  ));
}

function MetricList({ items }: { items: ReactNode[] }) {
  return <BulletList className="resume-metric-list" items={items} />;
}

export default function ResumeView({ languageParam }: { languageParam?: string | string[] }) {
  const language = useResumeLanguage(languageParam);
  const [isGenerating, setIsGenerating] = useState(false);

  const labels = resumeLabels[language];
  const isEnglish = language === "en";
  const data = isEnglish ? englishResume : resumeDataMap[version];

  // PDF 与页面使用相同的简历数据和配色。
  const downloadPdf = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch(`/api/resume/pdf?template=${template}&version=${version}&lang=${language}`);
      if (!response.ok) throw new Error(labels.downloadError);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = isEnglish ? "Zilong-Chen-Resume-EN.pdf" : `陈子龙-${data.tabLabel}-简历-${new Date().getFullYear()}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error(labels.downloadError, error);
      alert(labels.downloadError);
    } finally {
      setIsGenerating(false);
    }
  };


  return (
    <main className="resume-page" data-resume-theme={template} lang={isEnglish ? "en" : "zh-CN"}>
      <ResumeBackground />

      <div className="resume-theme-toggle print:hidden">
        <ThemeToggle />
      </div>

      <div className="resume-shell">
        <div className="resume-toolbar print:hidden">
          <LinkTransition href="/" className="resume-back-link">
            {labels.back}
          </LinkTransition>

          <div className="resume-toolbar-row">
            <div>
              <h1 className="resume-page-title">{labels.title}</h1>
            </div>
            <div className="resume-actions">
              <Link
                className="resume-back-link"
                href={isEnglish ? "/resume?lang=zh" : "/resume?lang=en"}
                hrefLang={isEnglish ? "zh-CN" : "en"}
                lang={isEnglish ? "zh-CN" : "en"}
              >
                {isEnglish ? "中文" : "English"}
              </Link>
              <Button
                className="resume-download-button"
                loading={isGenerating}
                onClick={downloadPdf}
                size="sm"
              >
                {isGenerating ? labels.generating : labels.download}
              </Button>
            </div>
          </div>
        </div>

        <Paper className="resume-paper resume-paper-swap" key={language} size="a4">
          <header className="resume-header">
            <div className="resume-header-main">
              <div>
                <h1 className="resume-name">{labels.name}</h1>
                <p className="resume-role">{data.role}</p>
                <p className="resume-meta">{data.meta}</p>
              </div>

              <div className="resume-contact-list">
                <ContactItem icon={<Phone size={12} />}>{CONTACTS.phone}</ContactItem>
                <ContactItem href={`mailto:${CONTACTS.email}`} icon={<Mail size={12} />}>
                  {CONTACTS.email}
                </ContactItem>
                <ContactItem href={CONTACTS.githubUrl} icon={<Github size={12} />}>
                  {CONTACTS.github}
                </ContactItem>
                <ContactItem href={CONTACTS.siteUrl} icon={<Globe2 size={12} />}>
                  {CONTACTS.site}
                </ContactItem>
              </div>
            </div>
          </header>

          <ResumeSection title={labels.overview}>
            <div className="resume-overview">
              <p className="resume-highlight">{renderRich(data.advantage)}</p>
              <p className="resume-overview-summary">{data.summary}</p>

            <div className="resume-overview-row">
              <h3 className="resume-overview-label">{labels.education}</h3>
              <div className="resume-overview-body">
                <span className="resume-overview-strong">{labels.degree}</span>
                <span>2017.09 - 2021.06</span>
                <SkillTag>{labels.certificate}</SkillTag>
              </div>
            </div>

            <div className="resume-overview-row">
              <h3 className="resume-overview-label">{labels.languages}</h3>
              <div className="resume-overview-body">
                <SkillTag>CET-6</SkillTag>
                <span>{labels.languageSkills}</span>
              </div>
            </div>

            {data.skillGroups.map((group) => (
              <div className="resume-overview-row" key={group.title}>
                <span className="resume-overview-label">
                  <IconBadge size="sm">{groupIcons[group.iconKey]}</IconBadge>
                  {group.title}
                </span>
                <div className="resume-overview-body">
                  {group.skills.map((skill) => (
                    <SkillTag icon={skillIcons[skill]} key={skill}>
                      {skill}
                    </SkillTag>
                  ))}
                </div>
              </div>
              ))}
            </div>
          </ResumeSection>

          <ResumeSection title={labels.experience}>
            <Timeline className="resume-timeline">
              {data.experience.map((entry) => (
                <TimelineItem key={entry.company}>
                  <div className="resume-entry-heading">
                    <h3>{entry.company}</h3>
                    <span className="resume-date-pill">{entry.date}</span>
                  </div>
                  <div className="resume-entry-role">{entry.role}</div>
                  <p className="resume-entry-desc">{entry.desc}</p>
                  {entry.bullets.length > 0 && <MetricList items={renderBullets(entry.bullets, labels.colon)} />}
                </TimelineItem>
              ))}
            </Timeline>
          </ResumeSection>

          <ResumeSection title={labels.projects}>
            <div className="resume-project-stack">
              {data.projects.map((project) => (
                <Card className="resume-project-card" key={project.title}>
                  <div className="resume-project-heading">
                    <h4>
                      {project.href ? (
                        <a href={project.href} target="_blank" rel="noopener noreferrer">
                          {project.title}
                        </a>
                      ) : (
                        project.title
                      )}
                    </h4>
                    <span>{project.stack}</span>
                  </div>
                  <p className="resume-project-desc">{project.desc}</p>
                  {project.href ? (
                    <a
                      className="resume-project-link"
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={12} />
                      {project.href.replace("https://", "")}
                    </a>
                  ) : null}
                  <MetricList items={renderBullets(project.bullets, labels.colon)} />
                </Card>
              ))}
            </div>
          </ResumeSection>

          <ResumeSection title={labels.works}>
            <div className="resume-work-list">
              {data.otherWorks.map((work) => (
                <p key={work.title}>
                  <span className="resume-work-dot" />
                  <span>
                    <strong>
                      {work.href ? (
                        <a className="resume-title-link" href={work.href} target="_blank" rel="noopener noreferrer">
                          {work.title}
                        </a>
                      ) : work.title}
                    </strong>
                    {labels.colon}{work.desc}{" "}
                    {work.href && (
                      <a className="resume-link" href={work.href} target="_blank" rel="noopener noreferrer">
                        {work.linkLabel}
                      </a>
                    )}
                  </span>
                </p>
              ))}
            </div>
          </ResumeSection>

        </Paper>
      </div>
    </main>
  );
}
