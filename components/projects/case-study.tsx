"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { Project } from "@/lib/projects";
import { useLocale } from "@/components/locale-provider";
import { Container } from "@/components/ui/container";
import { ArchDiagram } from "@/components/projects/arch-diagram";
import { MediaGallery } from "@/components/projects/media-gallery";
import { Reveal } from "@/components/motion/reveal";
import { GitHubIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { digits } from "@/lib/locale";

/** Project case study with localized structure and content. */
export function CaseStudy({ project }: { project: Project }) {
  const { locale, t, path } = useLocale();
  const p = t.projects;
  const tagline = locale === "fa" ? project.taglineFa : project.tagline;
  const summary = locale === "fa" ? project.summaryFa : project.summary;
  // Deep content (problem/role/highlights/outcomes/architecture) localized too.
  const c = locale === "fa" ? project.fa : project;

  return (
    <section data-analytics-section="case-study" className="pt-28 pb-24 sm:pt-32">
      <Container>
        <Link
          href={path("/projects")}
          className="text-muted hover:text-text inline-flex items-center gap-1.5 text-sm transition-colors"
        >
          <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" /> {p.back}
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_270px] lg:gap-16">
          {/* Main */}
          <article className="min-w-0">
            {/* Above the fold: plain markup, so the title is visible before (and without) JS. */}
            <div>
              <div className="flex items-center gap-3">
                <span className="text-accent-text font-mono text-xs">
                  {digits(project.year, locale)}
                </span>
                <span className="eyebrow">{tagline}</span>
              </div>
              <h1 className="text-gradient mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                {project.name}
              </h1>
              <p className="text-text mt-5 max-w-2xl text-lg leading-relaxed">{summary}</p>
            </div>

            {project.media && project.media.length > 0 && (
              <Reveal delay={0.05} className="mt-10">
                <MediaGallery items={project.media} label={p.gallery} />
              </Reveal>
            )}

            <CaseStudySections c={c} />
          </article>

          {/* Sticky meta sidebar */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="glass rounded-[var(--radius-card)] p-5">
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="eyebrow">{p.year}</dt>
                  <dd className="mt-1.5">{digits(project.year, locale)}</dd>
                </div>
                <div>
                  <dt className="eyebrow">{p.stack}</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.stack.map((s) => (
                      <span
                        key={s}
                        className="text-muted border-border rounded-full border px-2 py-0.5 font-mono text-[10px]"
                      >
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
              {project.live && (
                <ButtonLink href={project.live} external size="md" className="mt-5 w-full">
                  {project.live.includes("addons.mozilla.org") ? p.visitFirefox : p.visit}{" "}
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </ButtonLink>
              )}
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text border-border-strong hover:border-accent/60 mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-colors"
              >
                <GitHubIcon className="h-4 w-4" /> {p.viewRepo}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}

/** The body of a case study: problem, role, pipeline, highlights, technical notes, outcomes.
 *  `level` is the heading level of the section labels (tile titles go one
 *  deeper), so the same blocks can sit under an h3 on /projects#workplace. */
export function CaseStudySections({ c, level = 2 }: { c: Project["fa"]; level?: 2 | 3 | 4 }) {
  const { locale, t } = useLocale();
  const p = t.projects;
  const H = `h${level}` as const;
  const Sub = ({ 2: "h3", 3: "h4", 4: "h5" } as const)[level];

  return (
    <>
      <Reveal delay={0.05} className="mt-12">
        <H className="eyebrow">{p.problem}</H>
        <p className="text-text mt-3 max-w-2xl leading-[1.75]">{c.problem}</p>
      </Reveal>

      <Reveal delay={0.05} className="mt-10">
        <H className="eyebrow">{p.myRole}</H>
        <p className="text-text mt-3 max-w-2xl leading-[1.75]">{c.role}</p>
      </Reveal>

      <Reveal delay={0.05} className="mt-10">
        <H className="eyebrow">{p.howItWorks}</H>
        {/* A scroller must take focus, or keyboard users can't reach the steps it hides. */}
        <div
          role="region"
          aria-label={p.howItWorks}
          tabIndex={0}
          className="mt-4 overflow-x-auto pb-2"
        >
          <ArchDiagram steps={c.architecture} locale={locale} />
        </div>
      </Reveal>

      <Reveal delay={0.05} className="mt-12">
        <H className="eyebrow">{p.highlights}</H>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {c.highlights.map((h) => (
            <div key={h.title} className="glass rounded-xl p-5">
              <Sub className="text-sm font-semibold">{h.title}</Sub>
              <p className="text-muted mt-1.5 text-[13px] leading-relaxed">{h.body}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {c.tech && (
        <Reveal delay={0.05} className="mt-12">
          <H className="eyebrow">{p.tech}</H>
          <dl className="border-border mt-4 border-b">
            {c.tech.map((n) => (
              <div
                key={n.title}
                className="border-border grid gap-x-8 gap-y-1.5 border-t py-4 sm:grid-cols-[13rem_1fr]"
              >
                <dt className="text-sm leading-relaxed font-semibold">{n.title}</dt>
                <dd className="text-muted text-sm leading-relaxed">{n.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      <Reveal delay={0.05} className="mt-12">
        <H className="eyebrow">{p.outcomes}</H>
        <ul className="mt-4 space-y-2.5">
          {c.outcomes.map((o) => (
            <li key={o} className="flex gap-2.5">
              <Check className="text-accent mt-0.5 h-4 w-4 shrink-0" />
              <span className="text-text text-[15px] leading-relaxed">{o}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  );
}
