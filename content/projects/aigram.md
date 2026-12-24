# Aigram

## What Aigram is
Aigram is a self-hosted, installable AI messenger that Sina built in Python (it was formerly called SakaiBot; the GitHub repo is now github.com/Sina-Amare/aigram, and the Python package and its command-line tool are named `aigram` too). It runs as a userbot on your own Telegram account (via Telethon/MTProto, not the Bot API), wrapped in a glassy, installable web app. Unlike the original slash-command-only userbot, Aigram is now a real messenger you can read and send from, with grouped bubbles, inline media, replies, live updates, dark and light themes, and an AI co-pilot in every chat. The principle is "your account, your keys, your server": nobody else holds your session.

## The problem it solves
Getting AI help with a Telegram chat usually means copying the text into another app, or giving someone else's bot access to the account. Aigram puts the AI next to the chat, in an app you run yourself: analyze a chat, ask about its history, prompt anything, translate, generate images, do voice. In the web app the answer opens in a side panel, and nothing is sent until you send it. Commands typed inside Telegram itself are different: they answer in the chat.

## A real messenger, not just a bot
The web app feels like a genuine Telegram client: a chat sidebar with last-message previews, grouped message bubbles, date separators and relative timestamps, inline photos/stickers/video/voice/files, a per-message menu (reply, copy, edit, forward, delete), and a profile view with shared-media tabs, in a light or dark theme. New messages, live typing indicators, and online/last-seen presence are pushed over Server-Sent Events with no polling (and a polling fallback if the stream drops). It is an installable PWA (service worker, manifest, icons), so over a free Cloudflare Tunnel you can add it to your phone's home screen and use the full messenger on mobile.

## AI in every chat (the commands)
The AI is reached from an ✨ AI sheet inside any chat, where results open in the panel, or as /commands typed in Telegram itself, which answer in that chat:
- /prompt: ask the AI anything, with optional deep-thinking (reasoning) and web-search modes.
- /translate: translate text, returning Persian phonetics, with automatic source-language detection.
- /analyze: analyze the last N messages, with selectable modes (general, fun/roast, romance, and a deep-thinking mode).
- /tellme: answer a question from the chat's own history (the last N messages are given to the model).
- /image: generate an image (flux or sdxl); the prompt is auto-enhanced by an LLM first.
- /tts and /stt: two-way voice, turn text into speech, and a voice note into text. The /stt command typed in Telegram can also add a summary, which is off by default.

The panel keeps the last 40 results and can filter them by kind (Analyze, Ask, Translate, Prompt, Image, Voice, Transcribe). Text results survive a reload; images and audio last only for the session. If a backup provider or model answered, a line under the result says so (translations don't show it).

## One path to Telegram in the web app
Architecturally, the FastAPI web app and the Telethon client share a single MTProto session on the same asyncio event loop: one client, never a second login. The AI core returns values; the panel is a clean consumer that renders them. In the web app, one module (messenger_service.py) does all the sending, editing, forwarding and deleting. An automated test fails if a send call appears in any other web app file except the one that listens for typed commands. Writes share the same pacing as reads: at most three requests at once, at least 0.35 seconds apart. When Telegram asks for a wait (FloodWait) of up to two minutes, Aigram waits and tries once more; a longer wait is shown to the user. Commands typed inside Telegram have their own handlers, which also send.

## Why it's resilient
Aigram runs on Google Gemini as the primary provider with OpenRouter as fallback, and rotates up to four API keys per provider. A Gemini key that hits its daily limit rests until the quota resets at midnight Pacific time, and when Gemini fails, a text request goes to OpenRouter. Defaults are pinned to free-tier-friendly models (gemini-2.5-flash / gemini-2.5-flash-lite). Keys and models are managed live in a Keys & Providers panel: add, test, and hot-swap them with no file editing and no restart.

## Self-host, private, and free
Aigram is built to be cheap and private to run: a setup wizard logs you in and writes config, and it deploys to a ~€1.49 crypto VPS (no credit card), a home device, Termux, or a Raspberry Pi, reachable over a Cloudflare Tunnel, including an explicitly Iran-friendly path. Because it logs in as a real account (a userbot), the README is candid that this is against Telegram's ToS and carries ban risk, which is why the web app sends from one place and paces its requests. Pacing lowers that risk but can't remove it.

## Aigram tech stack
Python on Telethon (userbot on your own account), a FastAPI backend with a build-step-free vanilla-JS PWA front end on a shared asyncio loop, Google Gemini and OpenRouter as the two LLM providers (primary → fallback) with up to 4-key rotation each, image generation via external Cloudflare Worker endpoints, speech-to-text and text-to-speech for voice, a Click + Rich CLI (`aigram setup` / `panel` / `monitor`), Pydantic settings, Docker/compose deployment, and a pytest suite (with live Playwright E2E against real Chromium). It began as a command bot and grew into a full messenger.

## Aigram testing and CI
Aigram has a pytest suite, including panel and web tests. By default the live tests are skipped; they are opt-in, need real credentials, and drive a real Chromium through Playwright against a real Telegram account and real LLMs. They only ever send to your own Saved Messages, never to a third party. A CI workflow (quality.yml) byte-compiles the source, runs the test suite and runs the Ruff linter on every push. Contributions follow Black, Ruff and MyPy with Conventional Commits, and new features should come with tests. The README screenshots are generated from an invented demo account (a mock Telegram client with fake contacts and messages), so no real chat ever appears in them.

## Aigram risks and limits
Aigram signs in as a real Telegram account, which makes it a userbot. Its README states plainly that this is against Telegram's Terms of Service and can get an account limited or banned, and advises using an account you're willing to risk, running from a stable IP, avoiding bulk or automated sending, and keeping the panel's access token private. Request pacing and FloodWait handling reduce the risk but can't remove it. Each user hosts their own instance, so no one else holds the session. Self-hosting does not keep AI requests private, though: the messages a user asks about go to Google Gemini or OpenRouter, voice notes go to Google's speech service, and image prompts go to a Cloudflare Worker (for Flux, a public community one unless the user sets their own). In very long chats the oldest messages are left out to fit the model's limit, and the panel does not say so yet. On the AI side, the defaults stay on Gemini 2.5 Flash models because the newer Gemini 3.x Flash models have small free quotas that rate-limit quickly.

## Aigram requirements, caching and licence
Aigram needs Python 3.10 or newer, FFmpeg for the audio features, and Telegram API credentials from my.telegram.org; it runs with Docker Compose or a plain virtualenv. It self-hosts its Inter and Vazirmatn fonts so the panel makes no external requests, keeps a disk cache of avatars, thumbnails and chat media to cut Telegram API calls, and its service worker keeps a copy of the app shell so the app can still open offline. It's open source under the MIT licence (2025–2026) at github.com/Sina-Amare/aigram.

## Aigram چیه و چه کارهایی می‌کنه
با Aigram یه پیام‌رسان کامل برای اکانت تلگرام خودت داری، که روی سرور خودت اجرا می‌شه و روی گوشی هم نصب می‌شه. توی هر چت می‌تونی از AI دربارهٔ حرف‌های قبلی بپرسی، خلاصه و ترجمه بگیری، عکس بسازی یا با ویس کار کنی. توی وب‌اپ جواب AI کنار چت باز می‌شه و تا خودت نفرستیش، طرف مقابل چیزی نمی‌بینه.

سهمیهٔ رایگان AI که تموم بشه، برنامه می‌ره سراغ یه مدل سبک‌تر یا کلید بعدی، و اگه Gemini کلاً جواب نده OpenRouter جاش رو می‌گیره. پیام‌ها فقط از یه مسیر فرستاده می‌شن و بین درخواست‌ها فاصله می‌افته. تلگرام ممکنه اکانتی رو که با برنامهٔ غیررسمی کار می‌کنه محدود کنه یا ببنده؛ این کار خطر رو کمتر می‌کنه ولی صفر نمی‌کنه. با Python، Telethon و FastAPI ساخته شده و متن‌بازه (MIT): github.com/Sina-Amare/aigram
