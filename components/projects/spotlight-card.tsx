"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { digits } from "@/lib/locale";
import { useLocale } from "@/components/locale-provider";
import { GitHubIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Showreel } from "@/components/projects/showreel";

/** The full-width project card: its moving screens beside the story. */
export function SpotlightCard({ project, eager }: { project: Project; eager?: boolean }) {
  const { locale, t, path } = useLocale();
  const fa = locale === "fa";
  const address = project.live && new URL(project.live).host;
  return (
    <article className="glass hover:border-border-strong relative grid overflow-hidden rounded-[var(--radius-card)] transition-colors duration-200 lg:grid-cols-[1.4fr_1fr]">
      <div className="border-border min-w-0 border-b lg:border-e lg:border-b-0">
        <Showreel
          items={project.media!}
          address={address}
          eager={eager}
          sizes="(min-width: 1180px) 660px, (min-width: 1024px) 58vw, 100vw"
        />
      </div>
      <div className="flex flex-col p-6 sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="eyebrow">{digits(project.year, locale)}</div>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
              {/* Stretched over the card: the picture opens the project too. */}
              <Link
                href={path(`/projects/${project.slug}`)}
                className="after:absolute after:inset-0"
              >
                {project.name}
              </Link>
            </h3>
          </div>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name}: ${t.projects.sourceOnGithub}`}
            title={t.projects.sourceOnGithub}
            className="text-muted hover:text-text border-border hover:border-accent/50 relative z-10 inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
        </div>
        <p className="text-accent-text mt-1 text-sm">{fa ? project.taglineFa : project.tagline}</p>
        <p className="text-text mt-4 text-[15px] leading-relaxed">
          {fa ? project.summaryFa : project.summary}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <span
              key={s}
              className="text-muted border-border rounded-full border px-2 py-0.5 font-mono text-[10px]"
            >
              {s}
            </span>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-2 sm:gap-2.5 lg:mt-auto lg:pt-7">
          {project.live && (
            <ButtonLink
              href={project.live}
              external
              size="md"
              className="relative z-10 max-sm:px-3.5"
            >
              {project.live.includes("addons.mozilla.org")
                ? t.projects.visitFirefox
                : t.projects.visit}{" "}
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </ButtonLink>
          )}
          <ButtonLink
            href={path(`/projects/${project.slug}`)}
            variant="outline"
            size="md"
            className="relative z-10 max-sm:px-3.5"
          >
            {t.projects.howBuilt} <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
