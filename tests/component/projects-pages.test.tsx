import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LocaleProvider } from "@/components/locale-provider";
import { ProjectsIndex } from "@/components/projects/projects-index";
import { CaseStudy } from "@/components/projects/case-study";
import { getProject, projects } from "@/lib/projects";
import { dict } from "@/lib/dictionary";

// <Reveal> server-renders `opacity: 0` until JS runs; a page title must not sit in one.
const hiddenUntilJs = (el: HTMLElement) => el.closest('[style*="opacity: 0"]');

describe("above-the-fold page titles", () => {
  it("/projects has a visible h1", () => {
    render(
      <LocaleProvider locale="en">
        <ProjectsIndex />
      </LocaleProvider>,
    );
    const h1 = screen.getByRole("heading", { level: 1, name: dict.en.projects.title });
    expect(hiddenUntilJs(h1)).toBeNull();
  });

  it("/projects loads the first screen (the desktop LCP) eagerly, the rest lazily", () => {
    const { container } = render(
      <LocaleProvider locale="en">
        <ProjectsIndex />
      </LocaleProvider>,
    );
    const loading = [...container.querySelectorAll("img")].map((i) => i.getAttribute("loading"));
    expect(loading[0]).toBe("eager");
    expect(loading.slice(1)).not.toContain("eager");
  });

  it("a case study's h1 is visible before hydration", () => {
    render(
      <LocaleProvider locale="en">
        <CaseStudy project={getProject("scrapegpt")!} />
      </LocaleProvider>,
    );
    expect(hiddenUntilJs(screen.getByRole("heading", { level: 1, name: "ScrapeGPT" }))).toBeNull();
  });

  it("a case study loads its first gallery image (the desktop LCP) eagerly, the rest lazily", () => {
    const { container } = render(
      <LocaleProvider locale="en">
        <CaseStudy project={getProject("scrapegpt")!} />
      </LocaleProvider>,
    );
    const loading = [...container.querySelectorAll("img")].map((i) => i.getAttribute("loading"));
    expect(loading.length).toBeGreaterThan(1);
    expect(loading[0]).toBe("eager");
    expect(loading.slice(1)).not.toContain("eager");
  });
});

describe("case study pipeline", () => {
  it("numbers the steps and the year in the page's digits", () => {
    const { container } = render(
      <LocaleProvider locale="fa">
        <CaseStudy project={getProject("scrapegpt")!} />
      </LocaleProvider>,
    );
    const steps = screen.getByRole("region", { name: dict.fa.projects.howItWorks });
    expect(steps).toHaveTextContent("۰۱");
    expect(steps).not.toHaveTextContent("01");
    expect(container).toHaveTextContent("۲۰۲۶");
    expect(container).not.toHaveTextContent("2026");
  });

  it("the sideways-scrolling steps can be reached from the keyboard", () => {
    render(
      <LocaleProvider locale="fa">
        <CaseStudy project={getProject("scrapegpt")!} />
      </LocaleProvider>,
    );
    expect(screen.getByRole("region", { name: dict.fa.projects.howItWorks })).toHaveAttribute(
      "tabindex",
      "0",
    );
  });
});

describe("technical notes", () => {
  it.each(["en", "fa"] as const)("every project page has its own, in %s", (locale) => {
    for (const p of projects) {
      const notes = locale === "fa" ? p.fa.tech : p.tech;
      expect(notes?.length, p.slug).toBeGreaterThanOrEqual(4);
      const { unmount } = render(
        <LocaleProvider locale={locale}>
          <CaseStudy project={p} />
        </LocaleProvider>,
      );
      expect(screen.getByText(dict[locale].projects.tech)).toBeInTheDocument();
      for (const n of notes!) expect(screen.getByText(n.title)).toBeInTheDocument();
      unmount();
    }
  });
});
