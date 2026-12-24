"use client";

import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/lib/projects";
import { useLocale } from "../locale-provider";
import { Container } from "../ui/container";
import { SectionHeading } from "../ui/section-heading";
import { ButtonLink } from "../ui/button";
import { ProjectCard } from "../projects/project-card";
import { SpotlightCard } from "../projects/spotlight-card";
import { Reveal, RevealGroup, RevealItem } from "../motion/reveal";

export function Featured() {
  const { t, path } = useLocale();
  return (
    <section id="work" data-analytics-section="featured" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            number={t.featured.number}
            eyebrow={t.featured.eyebrow}
            title={t.featured.title}
            description={t.featured.description}
          />
        </Reveal>

        {/* PremShop gets the full row; the other four tile as a clean 2×2
            (three columns would leave an orphan card). */}
        <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2">
          {featuredProjects.map((p, i) => (
            <RevealItem key={p.slug} className={i === 0 ? "sm:col-span-2" : undefined}>
              {i === 0 ? (
                <SpotlightCard project={p} />
              ) : (
                <ProjectCard project={p} delay={(i % 2) * 1.8} />
              )}
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-8 flex justify-center">
          <ButtonLink href={path("/projects")} variant="outline" size="md">
            {t.featured.all} <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
