// @vitest-environment node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { localizedPath } from "@/lib/locale";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import nextConfig from "@/next.config";
import vercel from "@/vercel.json";

describe("next.config", () => {
  it("sends baseline security headers on every route and hides X-Powered-By", async () => {
    expect(nextConfig.poweredByHeader).toBe(false);
    const [rule] = await nextConfig.headers!();
    expect(rule!.source).toBe("/:path*");
    expect(Object.fromEntries(rule!.headers.map((h) => [h.key, h.value]))).toEqual({
      "X-Frame-Options": "DENY",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    });
  });

  it("saves the résumés under his name, on top of the security headers", async () => {
    const [security, ...rules] = await nextConfig.headers!();
    expect(security!.source).toBe("/:path*");
    expect(rules).toEqual([
      {
        source: site.resume.en,
        headers: [
          { key: "Content-Disposition", value: 'inline; filename="Sina-Amareh-Resume.pdf"' },
        ],
      },
      {
        source: site.resume.fa,
        headers: [
          { key: "Content-Disposition", value: 'inline; filename="Sina-Amareh-Resume-FA.pdf"' },
        ],
      },
    ]);
    for (const file of Object.values(site.resume))
      expect(existsSync(`public${file}`), `${file} is missing: run \`npm run resume\``).toBe(true);
  });

  it("sends RubricEval's old address to its page, in both languages, for good", async () => {
    const page = "/projects/rubric-eval";
    expect(projects.map((p) => `/projects/${p.slug}`)).toContain(page);
    expect(await nextConfig.redirects!()).toEqual(
      (["en", "fa"] as const).map((lang) => ({
        source: localizedPath("/projects/github-code-review", lang),
        destination: localizedPath(page, lang),
        permanent: true,
      })),
    );
  });

  it("answers /favicon.ico with the tab icon", async () => {
    expect(await nextConfig.rewrites!()).toEqual([
      { source: "/favicon.ico", destination: "/icon.png" },
    ]);
    expect(existsSync("app/icon.png")).toBe(true);
  });

  it("doesn't let the router guess routes, which the /en rewrite breaks", () => {
    // With it on, English one-segment links (/projects, /privacy) prefetch as
    // /[lang]=projects and 404 in production (not in dev, which doesn't prefetch).
    expect(nextConfig.experimental?.optimisticRouting).toBe(false);
  });

  it("keeps next dev from rewriting AGENTS.md, which already carries the docs rule", () => {
    expect(nextConfig.agentRules).toBe(false);
    expect(readFileSync("AGENTS.md", "utf8")).toContain("node_modules/next/dist/docs/");
  });
});

describe("vercel.json", () => {
  it("runs the unit tests before the build, so a red test blocks the deploy", () => {
    // Pushing main deploys; GitHub Actions results don't stop Vercel.
    expect(vercel.buildCommand).toMatch(/^npm test && /);
    expect(vercel.crons).toContainEqual({ path: "/api/cron/digest", schedule: "0 7 * * *" });
  });

  it("runs them without the deploy's secrets or tuned limits", () => {
    // vitest.config.ts drops every variable .env.example documents; CI sets fakes
    // to prove it. A variable the code reads but the file misses would slip through.
    const example = readFileSync(".env.example", "utf8");
    const files = ["app", "lib", "scripts"]
      .flatMap((dir) =>
        readdirSync(dir, { recursive: true, encoding: "utf8" }).map((f) => `${dir}/${f}`),
      )
      .concat("proxy.ts")
      .filter((f) => /\.tsx?$/.test(f));
    const read = new Set(
      files.flatMap((f) =>
        [...readFileSync(f, "utf8").matchAll(/process\.env\.([A-Z]\w*)/g)].map((m) => m[1]),
      ),
    );
    read.delete("NODE_ENV"); // pinned to "test" instead
    expect(read.size).toBeGreaterThan(15);
    for (const name of read) {
      expect(example, `${name} is missing from .env.example`).toContain(name);
      expect(process.env[name], name).toBeUndefined();
    }
    expect(Object.keys(process.env).filter((k) => /REST(_API)?_(URL|TOKEN)$/.test(k))).toEqual([]);
  });
});
