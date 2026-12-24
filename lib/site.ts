/**
 * Central site configuration — single source of truth for identity, links, and SEO.
 */
export const site = {
  name: "Sina Amareh",
  /** The name in each page's language: tab titles, link previews, the footer.
   *  The Latin name stays the visual brand (nav logo, hero chip). */
  localName: { en: "Sina Amareh", fa: "سینا آماره" },
  firstName: "Sina",
  role: "Backend & AI Engineer",
  tagline: "Backend & AI engineer",
  shortBio:
    "I take backend and AI products from idea to launch, including my own online shop, PremShop.",
  email: "sinaamareh0263@gmail.com",
  location: "Tehran, Iran",
  timezone: "UTC+3:30",
  availability: "Open to backend / AI engineering roles · Remote-friendly",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  /** The résumé in each page's language. */
  resume: { en: "/resume.pdf", fa: "/resume-fa.pdf" },
  socials: {
    github: "https://github.com/Sina-Amare",
    linkedin: "https://www.linkedin.com/in/sina-amare-909987286/",
    email: "mailto:sinaamareh0263@gmail.com",
    // Opens Gmail's compose window pre-addressed — avoids the OS "pick an app"
    // dialog that a bare mailto: triggers on many machines.
    emailCompose: "https://mail.google.com/mail/?view=cm&fs=1&to=sinaamareh0263@gmail.com",
  },
} as const;

export type Site = typeof site;
