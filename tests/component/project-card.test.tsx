import { describe, it, expect } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Search } from "lucide-react";
import { LocaleProvider } from "@/components/locale-provider";
import { ProjectCard, ProjectCardView } from "@/components/projects/project-card";
import { getProject } from "@/lib/projects";

describe("ProjectCardView", () => {
  it("links the whole card, draws the focus ring on the card, and skips GitHub without a repo", () => {
    render(
      <LocaleProvider locale="en">
        <ProjectCardView
          href="/projects#agent"
          label="Agent — tagline"
          eyebrow="Workplace agent"
          name="Agent"
          tagline="tagline"
          summary="summary"
          stack={["Python"]}
          icon={Search}
        />
      </LocaleProvider>,
    );

    const link = screen.getByRole("link", { name: "Agent — tagline" });
    expect(link).toHaveAttribute("href", "/projects#agent");
    // The link's own ring is clipped by the card's overflow-hidden (ui-1).
    expect(link.parentElement).toHaveClass("has-[>a:focus-visible]:outline-2");
    expect(screen.queryByRole("link", { name: /GitHub/ })).toBeNull();
  });
});

describe("ProjectCard", () => {
  it("links to the case study in the page's language", () => {
    render(
      <LocaleProvider locale="fa">
        <ProjectCard project={getProject("scrapegpt")!} />
      </LocaleProvider>,
    );
    expect(screen.getAllByRole("link")[0]).toHaveAttribute("href", "/fa/projects/scrapegpt");
  });

  it("serves the screens resized to the card, not the full-size files", () => {
    const { container } = render(
      <LocaleProvider locale="en">
        <ProjectCard project={getProject("scrapegpt")!} />
      </LocaleProvider>,
    );
    const img = container.querySelector("img")!;
    expect(img.getAttribute("srcset")).toContain("/_next/image?url=");
    expect(img.getAttribute("sizes")).toBe(
      "(min-width: 1180px) 853px, (min-width: 640px) 78vw, 140vw",
    );
  });

  it("slides through the project's screens, with controls the whole-card link doesn't cover", () => {
    const project = getProject("scrapegpt")!;
    const [first, second] = project.media!;
    render(
      <LocaleProvider locale="en">
        <ProjectCard project={project} />
      </LocaleProvider>,
    );
    const bars = project.media!.map((m) => screen.getByRole("button", { name: m.caption }));
    expect(bars[0]).toHaveAttribute("aria-current", "true");
    expect(bars[0]!.closest(".pointer-events-auto")).not.toBeNull();

    fireEvent.click(bars[1]!);
    expect(bars[1]).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("img", { name: second!.caption })).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: first!.caption })).toBeNull();
  });
});
