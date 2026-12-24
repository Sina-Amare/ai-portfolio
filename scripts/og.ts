/**
 * Renders the pictures that stand for the site elsewhere:
 *   public/og/<name>-<lang>.jpg  link-preview cards (1200×630): "home" and one per project
 *   app/icon.png                 the tab icon (96×96)
 *
 * Run `npm run og` after changing the role, the headline, or a project's name, tagline or
 * cover (needs network for Google Fonts). A project without a cover gets a text-only card.
 * Chromium instead of next/og: Satori puts Persian words in reverse order and has no bold font.
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, rm } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { ui } from "../lib/i18n";
import { LOCALES, dirOf, type Locale } from "../lib/locale";
import { projects } from "../lib/projects";
import { site } from "../lib/site";

const OUT = "public/og";

const FONTS = `<meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&family=Inter:wght@500&family=JetBrains+Mono:wght@500&family=Vazirmatn:wght@500;700&display=block">`;

const CSS = `<style>
  * { margin: 0; box-sizing: border-box; }
  body { --glow: 96%; --warm: 0%; width: 1200px; height: 630px; overflow: hidden; padding: 60px 72px;
    display: flex; flex-direction: column; color: #f6f6f8; font: 500 36px/1.4 Inter, Vazirmatn;
    background: radial-gradient(660px 520px at var(--glow) -6%, rgb(245 181 68 / 0.36), rgb(245 181 68 / 0.12) 45%, transparent 72%),
      radial-gradient(640px 440px at var(--warm) 112%, rgb(255 170 80 / 0.2), transparent 70%), #0a0a0b; }
  h1, b { font-family: "Bricolage Grotesque", Vazirmatn; font-weight: 700; letter-spacing: -0.03em; }
  h1 { margin-top: auto; font-size: 100px; line-height: 1.1; text-wrap: balance; }
  h1 + p, .shot > p { margin-top: 12px; color: #c9c9d0; text-wrap: pretty; }
  header { display: flex; align-items: center; gap: 24px; }
  header > :not(h1) { flex: none; }
  header img { width: 112px; height: 112px; border-radius: 50%; object-fit: cover; object-position: 57% 22%;
    box-shadow: 0 0 0 6px rgb(245 181 68 / 0.2); }
  b { display: block; font-size: 50px; line-height: 1.2; letter-spacing: -0.02em; }
  header p, address { color: #f5b544; }
  address { margin-inline-start: auto; font: 500 32px "JetBrains Mono"; }

  .site h1 { color: #f5b544; font-size: 78px; }
  .site h1::first-line { color: #f6f6f8; }

  .shot { padding-block: 0; }
  .shot header { margin-top: auto; }
  .shot h1 { margin: 0; margin-inline-end: auto; font-size: 80px; }
  .shot header img { width: 76px; height: 76px; }
  .shot b { font-size: 32px; }
  .shot address { font-size: 24px; }
  /* On PremShop's cover this ends between the whole headline and the sample price. */
  .cover { flex: none; height: 340px; margin-top: auto; object-fit: cover; object-position: top;
    border: solid rgb(255 255 255 / 0.18); border-width: 1px 1px 0; border-radius: 18px 18px 0 0;
    box-shadow: 0 0 90px -6px rgb(245 181 68 / 0.3); }

  [dir="rtl"] body { --glow: 4%; --warm: 100%; font-family: Vazirmatn; line-height: 1.6; }
  [dir="rtl"] :is(h1, b) { letter-spacing: 0; }
  [dir="rtl"] .site h1 { font: 700 88px/1.4 Vazirmatn; }
</style>`;

const ICON = `<style>
  body { margin: 0; }
  div { display: grid; place-items: center; width: 96px; height: 96px; border-radius: 21px;
    background: linear-gradient(135deg, #f5b544, #ffc869); color: #1a1206; font: 700 76px/1 "Bricolage Grotesque"; }
</style><div>S</div>`;

const image = async (path: string) =>
  `data:image/*;base64,${await readFile(`public${path}`, "base64")}`;

async function main() {
  const portrait = await image("/portrait.jpg");
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

  async function show(html: string) {
    await page.setContent(`<!doctype html>${html}`, { waitUntil: "networkidle" });
    const fonts = await page.evaluate(async () =>
      Array.from(await document.fonts.ready, (font) => font.status),
    );
    if (!fonts.includes("loaded") || fonts.includes("error"))
      throw new Error("A font from Google Fonts didn't load.");
  }

  async function card(name: string, lang: Locale, title: string, text?: string, cover?: string) {
    const me = `<img src="${portrait}"><div><b>${site.localName[lang]}</b>`;
    const address = "<address>sinaamareh.ir</address>";
    const line = text ? `<p>${text}</p>` : "";
    const body = cover
      ? `<body class="shot"><header><h1>${title}</h1>${me}${address}</div></header>${line}
         <img class="cover" src="${await image(cover)}">`
      : `<body class="${name === "home" ? "site" : ""}">
         <header>${me}<p>${{ en: site.role, fa: "مهندس بک‌اند و AI" }[lang]}</p></div>${address}</header><h1>${title}</h1>${line}`;
    await show(`<html lang="${lang}" dir="${dirOf(lang)}">${FONTS}${CSS}${body}`);
    await page.screenshot({ path: `${OUT}/${name}-${lang}.jpg`, quality: 90 });
  }

  await rm(OUT, { recursive: true, force: true }); // A renamed project must not leave its old card.
  await mkdir(OUT, { recursive: true });
  for (const lang of LOCALES) await card("home", lang, ui[lang].heroHeadline);
  for (const p of projects) {
    const cover = p.cover && existsSync(`public${p.cover}`) ? p.cover : undefined;
    if (!cover) console.warn(`${p.slug}: no cover picture yet, so its cards are text only`);
    for (const lang of LOCALES)
      await card(p.slug, lang, p.name, lang === "fa" ? p.taglineFa : p.tagline, cover);
  }

  await page.setViewportSize({ width: 96, height: 96 });
  await show(FONTS + ICON);
  await page.screenshot({ path: "app/icon.png", omitBackground: true });

  await browser.close();
  console.log(`saved ${LOCALES.length * (projects.length + 1)} cards and the tab icon`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
