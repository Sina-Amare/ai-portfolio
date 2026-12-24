// @vitest-environment node
import { existsSync, readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { projects, type Project } from "@/lib/projects";
import { workProjects } from "@/lib/work-projects";

/**
 * The case-study page and the chatbot must send people to the same repo. GitHub
 * redirects a renamed repo, so a stale link still "works" and nobody notices.
 */
describe("project repo links", () => {
  it.each(projects.map((p) => [p.slug, p.repo]))(
    "%s: the chatbot's note names the page's repo",
    (slug, repo) => {
      const note = readFileSync(`content/projects/${slug}.md`, "utf8");
      expect(note).toContain(repo.replace(/^https:\/\//, ""));
    },
  );
});

describe("project pages", () => {
  it("every picture a page names is in public/", () => {
    const files = projects.flatMap((p) => [
      p.cover,
      ...(p.media ?? []).flatMap((m) => (m.type === "video" ? [m.src, m.poster] : m.src)),
    ]);
    expect(files.filter((f) => f && !existsSync(`public${f}`))).toEqual([]);
  });

  it("both languages tell the same story: as many steps, decisions and results", () => {
    const shape = (c: Project["fa"]) => [
      c.architecture.length,
      c.highlights.length,
      c.outcomes.length,
    ];
    for (const p of projects) expect(shape(p.fa), p.slug).toEqual(shape(p));
    for (const p of workProjects) expect(shape(p.fa), p.id).toEqual(shape(p.en));
  });

  it("PremShop is open, and nothing on its page says otherwise", () => {
    const shop = projects.find((p) => p.slug === "premshop")!;
    expect(shop.live).toBe("https://premshop.ir");
    expect(JSON.stringify(shop)).not.toMatch(
      /pre-?launch|getting ready|not open|hasn't opened|هنوز باز نشده/i,
    );
  });
});
