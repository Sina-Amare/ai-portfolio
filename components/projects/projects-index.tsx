"use client";

import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { useLocale } from "@/components/locale-provider";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/projects/spotlight-card";
import { WorkProjects } from "@/components/projects/work-projects";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { GitHubIcon } from "@/components/icons";

export function ProjectsIndex() {
  const { t } = useLocale();
  return (
    <>
      <section data-analytics-section="projects-list" className="pt-28 sm:pt-32">
        <Container>
          {/* Page title, above the fold: no <Reveal>, which renders it invisible until JS runs. */}
          <SectionHeading
            as="h1"
            eyebrow={t.projects.eyebrow}
            title={t.projects.title}
            description={t.projects.description}
          />

          {/* One project per row, so its screens stay large enough to read. */}
          <RevealGroup className="mt-12 grid gap-4 sm:gap-6">
            {projects.map((p, i) => (
              <RevealItem key={p.slug}>
                <SpotlightCard project={p} eager={i === 0} />
              </RevealItem>
            ))}

            <RevealItem>
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group glass border-accent/15 hover:border-accent/40 flex items-center gap-4 rounded-[var(--radius-card)] p-6 transition-colors duration-200"
              >
                <div className="bg-accent/15 text-accent grid h-10 w-10 shrink-0 place-items-center rounded-full">
                  <GitHubIcon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {t.projects.moreOnGithub}
                  </h3>
                  <p className="text-muted mt-1 text-sm">{t.projects.moreOnGithubNote}</p>
                </div>
                <ArrowUpRight className="text-muted group-hover:text-accent h-5 w-5 shrink-0 transition-colors duration-200 rtl:-scale-x-100" />
              </a>
            </RevealItem>
          </RevealGroup>
        </Container>
      </section>
      {/* A sibling, not nested: its own section with its own padding. */}
      <WorkProjects />
    </>
  );
}
