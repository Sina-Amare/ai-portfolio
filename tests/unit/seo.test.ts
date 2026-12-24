// @vitest-environment node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import manifest from "@/app/manifest";
import { dict } from "@/lib/dictionary";
import { LOCALES } from "@/lib/locale";
import { pageCopy } from "@/lib/page-copy";
import { projects } from "@/lib/projects";
import { absoluteUrl, homeJsonLd, pageMetadata, searchSnippet } from "@/lib/seo";
import { site } from "@/lib/site";

const copy = { title: "ScrapeGPT", description: "An LLM-assisted scraper." };
const origin = new URL(site.url).origin;

describe("pageMetadata", () => {
  it("gives every page its own canonical and the full hreflang set", () => {
    const en = pageMetadata("en", "/projects/scrapegpt", copy);
    expect(en.alternates).toEqual({
      canonical: "/projects/scrapegpt",
      languages: {
        en: "/projects/scrapegpt",
        fa: "/fa/projects/scrapegpt",
        "x-default": "/projects/scrapegpt",
      },
    });
    const fa = pageMetadata("fa", "/projects/scrapegpt", copy);
    expect(fa.alternates?.canonical).toBe("/fa/projects/scrapegpt");
    expect(fa.alternates?.languages).toEqual(en.alternates?.languages);
  });

  it("sets link-preview fields explicitly so nothing is inherited from the home page", () => {
    const m = pageMetadata("fa", "/projects/scrapegpt", copy);
    const og = m.openGraph as Record<string, unknown>;
    expect(og.url).toBe("/fa/projects/scrapegpt");
    expect(og.title).toBe("ScrapeGPT — سینا آماره");
    expect(og.siteName).toBe("سینا آماره");
    expect(og.locale).toBe("fa_IR");
    expect(og.alternateLocale).toEqual(["en_US"]);
    expect(og.images).toEqual([
      expect.objectContaining({ url: "/og/scrapegpt-fa.jpg", alt: "ScrapeGPT — سینا آماره" }),
    ]);
    const tw = m.twitter as Record<string, unknown>;
    expect(tw.title).toBe(og.title);
    expect(tw.images).toEqual(og.images);
    expect(m.title).toEqual({ absolute: "ScrapeGPT — سینا آماره" });
  });

  it("names Sina in Latin on English pages", () => {
    const m = pageMetadata("en", "/projects/scrapegpt", copy);
    expect(m.title).toEqual({ absolute: "ScrapeGPT — Sina Amareh" });
    expect((m.openGraph as Record<string, unknown>).siteName).toBe("Sina Amareh");
  });

  it("uses the home title as-is and the site's own card for English", () => {
    const m = pageMetadata("en", "/", { title: "Home title", description: "d" });
    expect(m.title).toEqual({ absolute: "Home title" });
    expect(m.alternates?.canonical).toBe("/");
    expect((m.openGraph as Record<string, unknown>).images).toEqual([
      expect.objectContaining({ url: "/og/home-en.jpg" }),
    ]);
  });

  it("names him and his one title on the home page, in both languages", () => {
    expect(pageCopy.en.home.title).toBe("Sina Amareh — Backend & AI Engineer");
    expect(pageCopy.fa.home.title).toBe("سینا آماره — مهندس بک‌اند و AI");
  });

  it("never says PremShop is still getting ready: it is launched", () => {
    const words = JSON.stringify([projects, dict, pageCopy]);
    const old =
      /[^"]*(getting ready|pre-?launch|hasn't opened|آماده‌ش می‌کنم|هنوز باز نشده)[^"]*/gi;
    expect(words.match(old)).toBeNull();
  });

  it("keeps descriptions short enough for a search result", () => {
    for (const lang of LOCALES) {
      const texts = [
        pageCopy[lang].home.description,
        pageCopy[lang].projects.description,
        pageCopy[lang].privacy.meta,
        ...projects.map((p) => searchSnippet(lang === "fa" ? p.summaryFa : p.summary)),
      ];
      for (const text of texts) {
        expect(text.length, text).toBeLessThanOrEqual(160);
        expect(text).toMatch(/[.؟]$/); // whole sentences, never cut
      }
    }
  });
});

describe("absoluteUrl", () => {
  it("prints the root as the bare origin, like Next's canonical", () => {
    expect(absoluteUrl("/")).toBe(new URL(site.url).origin);
    expect(absoluteUrl("/fa/projects")).toBe(`${new URL(site.url).origin}/fa/projects`);
  });
});

describe("sitemap", () => {
  it("lists every page in both languages with hreflang and no fake lastmod", async () => {
    const { default: sitemap } = await import("@/app/sitemap");
    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    expect(urls).toEqual(expect.arrayContaining([origin, `${origin}/fa`, `${origin}/privacy`]));
    for (const { slug } of projects) {
      expect(urls).toContain(`${origin}/projects/${slug}`);
      expect(urls).toContain(`${origin}/fa/projects/${slug}`);
    }
    expect(entries.every((e) => e.lastModified === undefined)).toBe(true);
    const fa = entries.find((e) => e.url === `${origin}/fa/projects`)!;
    expect(fa.alternates?.languages).toEqual({
      en: `${origin}/projects`,
      fa: `${origin}/fa/projects`,
      "x-default": `${origin}/projects`,
    });
  });
});

describe("link-preview cards", () => {
  // scripts/og.ts draws them in Chromium, since Satori reverses Persian word order.
  const pages = ["/", "/projects", "/privacy", ...projects.map((p) => `/projects/${p.slug}`)];

  it("has a light 1200×630 JPEG for every page in both languages", () => {
    for (const path of pages)
      for (const lang of LOCALES) {
        const og = pageMetadata(lang, path, copy).openGraph as { images: { url: string }[] };
        const file = `public${og.images[0]!.url}`;
        expect(existsSync(file), `${file} is missing: run \`npm run og\``).toBe(true);
        const jpeg = readFileSync(file);
        const size = jpeg.indexOf("ffc0001108", "hex") + 5; // the frame header, then height and width
        expect([jpeg.readUInt16BE(size + 2), jpeg.readUInt16BE(size)], file).toEqual([1200, 630]);
        expect(jpeg.length, file).toBeLessThan(300_000);
      }
  });

  it("keeps no card of a project that is gone", () => {
    const names = ["home", ...projects.map((p) => p.slug)];
    const expected = names.flatMap((name) => LOCALES.map((lang) => `${name}-${lang}.jpg`));
    expect(readdirSync("public/og").sort()).toEqual(expected.sort());
  });
});

describe("tab icon", () => {
  it("is the 96×96 file the manifest names", () => {
    const [icon] = manifest().icons!;
    expect(icon).toEqual({ src: "/icon.png", sizes: "96x96", type: "image/png" });
    const png = readFileSync(`app${icon!.src}`);
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([96, 96]);
  });
});

describe("home page structured data", () => {
  type Node = Record<string, unknown>;
  const graph = (lang: "en" | "fa") => JSON.parse(homeJsonLd(lang))["@graph"] as [Node, Node];

  it("marks the page as his profile and names the site", () => {
    for (const lang of LOCALES) {
      const [website, page] = graph(lang);
      expect(website).toMatchObject({ "@type": "WebSite", name: "Sina Amareh", url: origin });
      expect(page).toMatchObject({
        "@type": "ProfilePage",
        url: lang === "fa" ? `${origin}/fa` : origin,
      });
      expect(page.mainEntity).toMatchObject({
        "@type": "Person",
        "@id": `${origin}/#person`,
        name: "Sina Amareh",
        alternateName: ["Sina Amare", "سینا آماره"],
        jobTitle: site.role,
        sameAs: [
          "https://github.com/Sina-Amare",
          "https://www.linkedin.com/in/sina-amare-909987286/",
        ],
        worksFor: { name: "PremShop", url: "https://premshop.ir" },
      });
    }
  });

  it("claims only what the page shows", () => {
    const person = graph("en")[1].mainEntity as Record<string, { name: string }> & {
      knowsAbout: string[];
      image: string;
    };
    const shown =
      JSON.stringify([dict.en, pageCopy.en.home]) +
      readFileSync("components/home/about.tsx", "utf8");
    for (const claim of [
      ...person.knowsAbout,
      person.alumniOf!.name,
      person.affiliation!.name,
      person.worksFor!.name,
      person.description,
    ])
      expect(shown).toContain(claim);
    expect(person.knowsAbout).toEqual(expect.arrayContaining(["Python", "RAG"]));
    expect(existsSync(`public${new URL(person.image).pathname}`)).toBe(true);
  });

  it("can't close its script tag early", () => {
    expect(homeJsonLd("en")).not.toContain("<");
  });

  it("is on the home page and nowhere else", () => {
    const files = ["app", "components"].flatMap((dir) =>
      readdirSync(dir, { recursive: true, encoding: "utf8" })
        .filter((f) => f.endsWith(".tsx"))
        .map((f) => `${dir}/${f}`),
    );
    const withData = files.filter((f) => readFileSync(f, "utf8").includes("application/ld+json"));
    expect(withData).toEqual(["app/[lang]/page.tsx"]);
  });
});
