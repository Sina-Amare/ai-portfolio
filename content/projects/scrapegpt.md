# ScrapeGPT

## What ScrapeGPT is
ScrapeGPT is a self-hosted, AI-assisted web data-extraction app that Sina built (FastAPI + PostgreSQL backend, React/TypeScript frontend). Instead of hand-writing brittle CSS selectors, the user pastes a URL and an LLM analyzes the page and proposes the extraction fields and selectors; the user reviews and edits them, previews the result, and runs an extraction on that page or, if they choose, on more pages of the same site. The results export as CSV, JSON, XLSX or Markdown. It is AI-assisted, not fully autonomous: the AI proposes, the human reviews and confirms.

## The problem it solves
Scrapers built on hand-written selectors are fragile: a small layout change and they silently return nothing, and writing them by hand for every site is slow. ScrapeGPT lets an LLM discover the selectors from the page itself, then tries each one on the real page, so a wrong AI guess is repaired or flagged, and a run that finds no rows is reported as failed.

## How the AI selector works
The whole page is never sent to the LLM. ScrapeGPT first builds a short "DOM summary" of at most 10,000 characters: it removes scripts, styles and other noise, then lists headings, CSS classes that appear three or more times (likely list items), a few short HTML samples, table samples, links and pagination candidates. The LLM is asked for a strict JSON schema: a repeated-item selector plus candidate fields, each with its own selector, data type, and a confidence score. This is the "AI selector": the model discovers structure rather than the user hardcoding it.

## Why it's resilient (self-healing selectors)
ScrapeGPT never trusts the AI's selectors blindly. Every selector is re-run against the real fetched HTML: if the repeated-item selector matches nothing its confidence is capped; if a field selector misses, it's automatically relaxed (dropping over-specified trailing tags) and only demoted if it still fails. On top of that there's a multi-tier extraction fallback: repeated-container extraction, then whole-page field extraction, then a table-structure fallback that reads the largest real table by column and fuzzy-matches field labels to headers. So an imperfect AI guess can still produce rows. A field that still finds nothing reaches the user unselected, with a warning, and a table run that ends with no rows is marked as failed.

## Dynamic, interaction-aware scraping
Beyond static HTML, ScrapeGPT detects interactive on-page controls: toggles, segmented buttons, and dropdowns (for example "Metric / Imperial" or "per 100 g / per serving"). These switches start turned off. When the user turns one on, ScrapeGPT flips it in a real browser (an optional install), waits for the page to change, and reads each version. Rows it could not confirm carry a data-quality note. It suggests going past the first page only when that page really has links to follow (page numbers, sibling lists or detail pages), and it never suggests a whole-site crawl by itself. The crawler stays same-origin.

## Safety and security
Security is built in. SSRF hardening blocks private, loopback, and cloud-metadata addresses, validates every redirect hop, and checks the IP address it really connects to, which defends against DNS rebinding. That last check covers plain downloads and Chromium. Two optional tools, Camoufox and FlareSolverr, cannot be checked this way and need a firewall. Provider API keys are bring-your-own and stored Fernet-encrypted (never plaintext); all LLM calls go through LiteLLM, so it works with the providers LiteLLM supports, with JSON repair, schema validation with retries, rate-limit backoff, and secrets removed from logs and error messages. It does not solve CAPTCHAs itself.

## Crawl scope and trust signals
ScrapeGPT walks the user through a guided workspace: Review → Fields → Scope → Check → Extract. The user picks the crawl scope from five options: this page only (the default), a paginated list, related list pages, a listing with its detail pages, or the entire website. Anything wider than one page has to be confirmed first. Before extracting, a preview lists the links found on the starting page (up to 100 in and 100 out) with the reason each one is included or left out. After extraction, results carry field-coverage trust signals so the user can see how complete the data actually is, and records are served server-side paginated.

## How the pipeline runs
The flow is: validate the URL and fetch it (static httpx, escalating to a stealth browser only if needed) → build the DOM summary → the LLM proposes selectors and fields → re-validate and self-heal selectors against the real HTML → the user reviews fields, picks scope from the frontier preview, and previews a sample → bounded same-origin crawling, where each worker holds a page in PostgreSQL for five minutes and a page cut off halfway goes back to the queue, with inserts that can't create duplicate rows (ON CONFLICT DO NOTHING) and a check every minute for stuck runs → results export to CSV / JSON / XLSX, with an honest failure taxonomy (no-records, bot-blocked, all-pages-failed → the project is marked FAILED) instead of a misleading empty success.

## ScrapeGPT tech stack
FastAPI, PostgreSQL (async SQLAlchemy + Alembic migrations), httpx and BeautifulSoup/lxml for parsing, optional Playwright/camoufox for JS-heavy pages, LiteLLM for provider-agnostic LLM calls, JWT auth, Prometheus metrics, and a React 18 + Vite + Tailwind frontend. The backend and the frontend each have their own test suite.

## ScrapeGPT tests and verification
ScrapeGPT has automated tests on both sides: the backend with pytest and pytest-asyncio, and the frontend with React Testing Library, next to type checks, lint and a build. An end-to-end check has also run the live HTTP API against a real public site, and its README keeps the last recorded results. The repository has no CI workflow, so the tests are run by hand.

## A real ScrapeGPT run
The README shows a live run against calories.info: in a single pass ScrapeGPT read 96 foods from one page, with their calories and a link back to the source page on every row. The quality panel for that run showed 100% progress, 96 records and 100% coverage for every extracted field. Records are paginated server-side and export to CSV, JSON or XLSX in one click.

## ScrapeGPT limitations and what's next
ScrapeGPT is made for one server. Runs happen inside the app, with no separate job queue, so if the app stops, a run waits until it is back and then continues. It does not solve CAPTCHAs itself, and it does not read a site's robots.txt, so checking that a page may be collected is up to the user. Its quality score counts filled and empty cells and cannot tell whether a value is right. Analyzing a new page needs a real AI provider key. For pages behind a login, users can save their own session cookies for one site at a time, stored encrypted; they are used only when a page is opened in a browser. Not built yet: choosing fields by clicking on the page, a live progress stream, and a one-command Docker setup. An older /scrape pipeline stays only for compatibility.

## ScrapeGPT logging, auth and licence
ScrapeGPT uses JWT access and refresh tokens for sign-in and writes structured logs with correlation IDs (request, user, project and page). Sign-ins and every reveal of a stored provider key are logged, and secrets are removed from the logs. Logs can also be written as JSON. The code is open source under the MIT licence at github.com/Sina-Amare/scrape-gpt.

## ScrapeGPT چیه و چطور کار می‌کنه
با ScrapeGPT صفحه‌های وب به دادهٔ مرتب تبدیل می‌شن، بدون اینکه لازم باشه کسی scraper بنویسه. لینک رو می‌دی، AI می‌گه چه اطلاعاتی می‌شه ازش برداشت، خودت تأیید می‌کنی و تعیین می‌کنی تا کجا بره: همین صفحه، یه لیست چندصفحه‌ای یا کل سایت. آخرش هم خروجی CSV، JSON یا Excel می‌گیری و هر ردیف لینک صفحهٔ منبعش رو داره.

AI فقط پیشنهاد می‌ده و کد چک می‌کنه: به‌جای کل صفحه، یه خلاصهٔ حداکثر ۱۰ هزار کاراکتری به مدل می‌رسه و هر selector روی خود صفحه امتحان می‌شه. صفحه‌ها اول با یه درخواست ساده گرفته می‌شن و فقط اگه لازم باشه، مرورگر واقعی باز می‌شه. اگه وسط کار قطع بشه، صفحه‌های نیمه‌کاره برمی‌گردن توی صف. با FastAPI، PostgreSQL و React ساخته شده، متن‌بازه (MIT) و روی سیستم خودت اجرا می‌شه: github.com/Sina-Amare/scrape-gpt
