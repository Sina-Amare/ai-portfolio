import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  // 90 is for the project screens: their small text blurs at the default 75.
  images: {
    qualities: [75, 90],
    // Closer steps than Next's own between 1200 and 2560, where `screenSizes` needs them.
    deviceSizes: [640, 750, 828, 1080, 1200, 1400, 1600, 1920, 2560],
  },
  // `next dev` would otherwise append its "read the bundled docs" block to
  // AGENTS.md whenever it detects a coding agent. AGENTS.md §1 already says it.
  agentRules: false,
  experimental: {
    // The router learns "/[lang]" from /fa and then guesses that English /projects
    // and /privacy are that route too, so their prefetch 404s (the proxy rewrites
    // them to /en/...). Ask the server for each route instead.
    optimisticRouting: false,
  },
  // Baseline hardening on every route. No CSP yet: the inline JSON-LD and theme
  // script would need nonces (parked in docs/yagni.md).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      // The name a saved résumé gets: "resume.pdf" would be lost among everyone else's.
      {
        source: "/resume.pdf",
        headers: [
          { key: "Content-Disposition", value: 'inline; filename="Sina-Amareh-Resume.pdf"' },
        ],
      },
      {
        source: "/resume-fa.pdf",
        headers: [
          { key: "Content-Disposition", value: 'inline; filename="Sina-Amareh-Resume-FA.pdf"' },
        ],
      },
    ];
  },
  // RubricEval's page used its repository's old name.
  async redirects() {
    return ["", "/fa"].map((lang) => ({
      source: `${lang}/projects/github-code-review`,
      destination: `${lang}/projects/rubric-eval`,
      permanent: true,
    }));
  },
  // Browsers ask for this address by themselves when a tab shows a PDF, like the résumé.
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon.png" }];
  },
};

export default nextConfig;
