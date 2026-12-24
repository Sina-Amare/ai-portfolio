import type { Metadata } from "next";
import { site } from "@/lib/site";
import { pageCopy } from "@/lib/page-copy";
import { localizedPath, type Locale } from "@/lib/locale";

const OG_LOCALE = { en: "en_US", fa: "fa_IR" } as const;

/** Absolute URL of a site path. The root is the bare origin, the same form Next prints for canonicals. */
export function absoluteUrl(path: string): string {
  const url = new URL(path, site.url);
  return url.pathname === "/" && !url.search ? url.origin : url.href;
}

/** hreflang map for a bare path. English doubles as x-default: it's the unprefixed URL. */
export function languageAlternates(path: string) {
  return { en: path, fa: localizedPath(path, "fa"), "x-default": path };
}

/** As many whole sentences of `text` as a search result shows (about 160 characters). */
export function searchSnippet(text: string, max = 160): string {
  const [first = text, ...rest] = text.match(/[^.!?؟]+[.!?؟]+\s*/g) ?? [text];
  let out = first;
  for (const sentence of rest) {
    if ((out + sentence).trim().length > max) break;
    out += sentence;
  }
  return out.trim();
}

/**
 * Full metadata for one localized page. Everything a link preview reads is set
 * explicitly because Next merges metadata shallowly: a page that sets
 * `openGraph` replaces the parent's whole object (images included), and a
 * parent's canonical or twitter title would otherwise leak into every child.
 * `title` is the page name; pass the home page's full title for "/".
 */
export function pageMetadata(
  lang: Locale,
  path: string,
  copy: { title: string; description: string },
): Metadata {
  const name = site.localName[lang];
  const title = path === "/" ? copy.title : `${copy.title} — ${name}`;
  const url = localizedPath(path, lang);
  // scripts/og.ts draws the cards: one per project, and one for every other page.
  const slug = path.match(/^\/projects\/(.+)/)?.[1];
  const images = [
    {
      url: `/og/${slug ?? "home"}-${lang}.jpg`,
      width: 1200,
      height: 630,
      alt: slug ? title : pageCopy[lang].home.title,
    },
  ];
  return {
    title: { absolute: title },
    description: copy.description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: name,
      url,
      title,
      description: copy.description,
      locale: OG_LOCALE[lang],
      alternateLocale: [OG_LOCALE[lang === "fa" ? "en" : "fa"]],
      images,
    },
    twitter: { card: "summary_large_image", title, description: copy.description, images },
  };
}

/**
 * The home page's structured data: whose site this is, for search engines. Only facts the
 * page itself shows. He studies at Azad University now, so that is an affiliation, not alumniOf.
 */
export function homeJsonLd(lang: Locale): string {
  const origin = absoluteUrl("/");
  const person = { "@id": `${origin}/#person` };
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: origin,
        name: site.name,
        alternateName: [site.localName.fa, "sinaamareh.ir"],
        inLanguage: ["en", "fa"],
        publisher: person,
      },
      {
        "@type": "ProfilePage",
        url: absoluteUrl(localizedPath("/", lang)),
        inLanguage: lang,
        isPartOf: { "@id": `${origin}/#website` },
        mainEntity: {
          "@type": "Person",
          ...person,
          name: site.name,
          alternateName: ["Sina Amare", site.localName.fa],
          url: origin,
          image: absoluteUrl("/portrait.jpg"),
          description: pageCopy[lang].home.description,
          jobTitle: site.role,
          email: site.email,
          sameAs: [site.socials.github, site.socials.linkedin],
          knowsAbout: [
            "Python",
            "Django",
            "FastAPI",
            "PostgreSQL",
            "AI agents",
            "LangGraph",
            "MCP",
            "RAG",
          ],
          knowsLanguage: ["en", "fa"],
          worksFor: {
            "@type": "OnlineStore",
            name: "PremShop",
            url: "https://premshop.ir",
            founder: person,
          },
          alumniOf: { "@type": "CollegeOrUniversity", name: "University of Guilan" },
          affiliation: {
            "@type": "CollegeOrUniversity",
            name: "Islamic Azad University, Science and Research Branch",
          },
          address: { "@type": "PostalAddress", addressLocality: "Tehran", addressCountry: "IR" },
        },
      },
    ],
  }).replace(/</g, "\\u003c");
}
