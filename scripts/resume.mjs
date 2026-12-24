/**
 * Renders the résumés → public/resume.pdf and public/resume-fa.pdf (one A4 page each,
 * tagged, selectable text).
 *
 * The words live in resume/*.html: edit them there, then run `npm run resume`.
 * The phone number is not in the source, because bots harvest plain text from public
 * repositories: it comes from RESUME_PHONE in .env.local, and is left out when unset.
 */
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const outDir = process.argv[2] ?? "public";
const phone = process.env.RESUME_PHONE?.trim();

const browser = await chromium.launch();
const page = await browser.newPage();
for (const name of ["resume", "resume-fa"]) {
  await page.goto(pathToFileURL(`resume/${name}.html`).href);
  await page.evaluate((phone) => {
    if (!phone) return;
    const link = Object.assign(document.createElement("a"), {
      href: `tel:${phone.replace(/[^+\d]/g, "")}`,
      textContent: phone,
      dir: "ltr",
    });
    document.getElementById("phone").append(" · ", link);
  }, phone);
  await page.evaluate(() => document.fonts.ready);
  const path = `${outDir}/${name}.pdf`;
  const pdf = await page.pdf({ path, preferCSSPageSize: true, tagged: true, outline: true });
  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b(?!s)/g)?.length;
  console.log(`saved ${path}: ${pages} page(s), phone ${phone ? "included" : "left out"}`);
  if (pages !== 1) process.exitCode = 1; // One page is the rule.
}
await browser.close();
