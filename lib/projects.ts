/** A screenshot or video shown in the case-study gallery. Drop files in
 *  public/projects/<slug>/ and reference them here. A video needs a poster
 *  image: it is the gallery thumbnail (next/image can't resize an .mp4). */
export type MediaItem = { src: string; caption?: string; captionFa?: string } & (
  | { type: "image" }
  | { type: "video"; poster: string }
);

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  /** Persian tagline (proper nouns / tech terms stay in Latin). */
  taglineFa: string;
  year: number;
  stack: string[];
  repo: string;
  /** Where people can use it. */
  live?: string;
  featured: boolean;
  /** One-line outcome. */
  summary: string;
  /** Persian summary. */
  summaryFa: string;
  problem: string;
  role: string;
  highlights: { title: string; body: string }[];
  /** How it was built, for readers who write code: choices and their reasons. */
  tech?: { title: string; body: string }[];
  outcomes: string[];
  /** Steps rendered as a CSS/SVG pipeline diagram on the case study. */
  architecture: string[];
  /** Persian versions of the deep case-study content (tech terms stay Latin). */
  fa: {
    problem: string;
    role: string;
    highlights: { title: string; body: string }[];
    tech?: { title: string; body: string }[];
    outcomes: string[];
    architecture: string[];
  };
  /** The screenshot on the link-preview cards (scripts/og.ts). */
  cover?: string;
  /** Real screens: the slides on the cards and the case-study gallery. */
  media?: MediaItem[];
};

export const projects: Project[] = [
  {
    slug: "premshop",
    name: "PremShop",
    tagline: "My own online shop for digital subscriptions and gift cards",
    taglineFa: "فروشگاه آنلاین خودم برای اشتراک و گیفت‌کارت",
    year: 2026,
    stack: ["Python", "Django", "PostgreSQL", "Redis", "Tailwind CSS", "Docker", "GitHub Actions"],
    repo: "https://github.com/Sina-Amare/premshop",
    live: "https://premshop.ir",
    featured: true,
    summary:
      "An online shop where people in Iran buy subscriptions and gift cards for foreign services and pay in toman. The idea, the whole platform and the launch were mine, and I run the business.",
    summaryFa:
      "اینجا می‌شه اشتراک و گیفت‌کارت سرویس‌های خارجی رو با تومان خرید. از ایده و طراحی تا کدنویسی و راه‌اندازی با خودم بود و الان هم خودم می‌گردونمش.",
    problem:
      "Most foreign services charge in dollars, and people in Iran pay in toman, the local money. A shop can stand in between, but the buyer still worries about paying and getting nothing. So trust came first when I designed it: the delivery time and the warranty are clear before anyone pays, every order can be followed step by step, and account details reach the buyer safely.",
    role: "I'm the founder. I came up with the idea, designed the product, built the storefront, the admin panel and the Telegram bot, launched it, and run it day to day.",
    highlights: [
      {
        title: "From the first order to the renewal",
        body: "Cart, checkout, order tracking, delivery, warranty claims, refunds, reviews and renewals work as one system. A buyer can renew a subscription with one click and gets a reminder before it ends.",
      },
      {
        title: "A search made for Persian typing",
        body: "People type the same Persian word in different ways: with Arabic letters, without half-spaces, with Persian or English digits, with a small typo. The search is built to find the product anyway.",
      },
      {
        title: "The shop in Telegram",
        body: "Buyers can sign in with Telegram and follow their orders in the bot. News about an order goes to Telegram first, and to email if it doesn't get through.",
      },
      {
        title: "Built for one person to run",
        body: "Products, orders, refunds, reviews and reports share one panel. Campaigns start on schedule, reminders go out on their own, and new orders can be paused for a holiday.",
      },
    ],
    tech: [
      {
        title: "One codebase, two processes",
        body: "Django renders the pages itself, with no separate front end. Order news, renewal reminders and the Telegram bot run in a second process with Huey and Redis, so no buyer waits for them.",
      },
      {
        title: "A failed message can't touch an order",
        body: "Messages about an order go into a queue in PostgreSQL after the change itself is saved. If Telegram or the mail server is down, the order stays as it is and the message is tried again, up to six times over several hours.",
      },
      {
        title: "The database guards the money",
        body: "Refunds can't add up to more than the payment, and an order's history can't be edited. PostgreSQL triggers enforce both, so even a bug in the Python code can't get past them.",
      },
      {
        title: "One spelling for every way of typing",
        body: "Product names are stored in one simplified spelling, and a search goes through the same step: Arabic letters, half-spaces, vowel marks and three kinds of digits become one form. PostgreSQL's trigram matching then handles typos.",
      },
      {
        title: "Releases are rehearsed first",
        body: "GitHub Actions builds the Docker image and plays through a deploy, a broken version that has to fall back on its own, a rollback and a restore from backup.",
      },
    ],
    outcomes: [
      "Launched and open at premshop.ir.",
      "The delivery time and the warranty are clear before anyone pays.",
      "Every change is tested with GitHub Actions and shipped with Docker.",
    ],
    architecture: [
      "Cart",
      "Checkout",
      "Payment confirmed",
      "Encrypted delivery",
      "One-time code",
      "Warranty or renewal",
    ],
    fa: {
      problem:
        "بیشتر سرویس‌های خارجی پولشون رو به دلار می‌گیرن و خریدار ایرانی تومان داره. یه فروشگاه می‌تونه این وسط کار رو راه بندازه، ولی خریدار نگرانه که پول بده و چیزی دستش نرسه. برای همین موقع ساختنش اعتماد خریدار از همه‌چیز مهم‌تر بود: زمان تحویل و گارانتی قبل از پرداخت معلومه، سفارش قدم‌به‌قدم پیگیری می‌شه و اطلاعات اکانت امن به دست خریدار می‌رسه.",
      role: "ایده‌ش از خودم بود. محصول رو طراحی کردم، سایت و پنل مدیریت و ربات تلگرامش رو ساختم و الان هم می‌گردونمش.",
      highlights: [
        {
          title: "از سفارش تا تمدید",
          body: "سبد خرید، ثبت و پیگیری سفارش، تحویل، گارانتی، بازپرداخت، نظر خریدارها و تمدید همه توی یه سیستمه. خریدار اشتراکش رو با یه کلیک تمدید می‌کنه و قبل از تموم شدنش هم یادآوری می‌گیره.",
        },
        {
          title: "جستجویی که فارسی تایپ کردن رو می‌فهمه",
          body: "هر کسی یه جور تایپ می‌کنه: با حروف عربی، بدون نیم‌فاصله، با عدد فارسی یا انگلیسی، با یه غلط کوچیک. جستجو طوری ساخته شده که با همهٔ این‌ها محصول رو پیدا کنه.",
        },
        {
          title: "فروشگاه توی تلگرام",
          body: "خریدار می‌تونه با تلگرام وارد بشه و سفارشش رو توی همون ربات دنبال کنه. خبر سفارش اول به تلگرام می‌ره و اگه نرسه، ایمیل می‌شه.",
        },
        {
          title: "یه نفر می‌تونه اداره‌ش کنه",
          body: "محصول، سفارش، بازپرداخت، نظر خریدارها و گزارش‌ها توی یه پنله. کمپین‌ها سر وقت شروع می‌شن، یادآوری‌ها خودکار می‌رن و برای تعطیلات هم می‌شه ثبت سفارش رو نگه داشت.",
        },
      ],
      tech: [
        {
          title: "یه کد، دو تا پروسه",
          body: "صفحه‌ها رو خود Django رندر می‌کنه و فرانت جدا نداره. خبر سفارش‌ها، یادآوری تمدید و ربات تلگرام توی یه پروسهٔ جدا با Huey و Redis اجرا می‌شن تا خریدار منتظر هیچ‌کدومشون نمونه.",
        },
        {
          title: "قطعی تلگرام به سفارش کاری نداره",
          body: "پیام‌های هر سفارش بعد از ذخیره شدن خود تغییر، توی یه صف داخل PostgreSQL می‌رن. اگه تلگرام یا ایمیل قطع باشه، سفارش سر جاشه و پیام توی چند ساعت تا شش بار دوباره امتحان می‌شه.",
        },
        {
          title: "قانون‌های پول توی خود دیتابیسه",
          body: "جمع بازپرداخت‌ها از مبلغ پرداخت بیشتر نمی‌شه و سابقهٔ سفارش رو هم نمی‌شه دست‌کاری کرد. این‌ها رو triggerهای PostgreSQL نگه می‌دارن، پس حتی یه باگ توی کد Python هم ازشون رد نمی‌شه.",
        },
        {
          title: "یه املا برای همه جور تایپ کردن",
          body: "اسم محصول‌ها با یه املای یکدست ذخیره می‌شه و عبارت جستجو هم از همون مرحله رد می‌شه: حروف عربی، نیم‌فاصله، اعراب و سه جور رقم یه شکل می‌شن. غلط تایپی رو هم trigram خود PostgreSQL پیدا می‌کنه.",
        },
        {
          title: "هر انتشار اول تمرین می‌شه",
          body: "روی GitHub Actions ایمیج Docker ساخته می‌شه و این مراحل اجرا می‌شن: انتشار، نسخهٔ خرابی که باید خودش به نسخهٔ قبل برگرده، rollback و برگردوندن بکاپ.",
        },
      ],
      outcomes: [
        "راه افتاده و روی premshop.ir بازه.",
        "زمان تحویل و گارانتی قبل از پرداخت معلومه.",
        "هر تغییر با GitHub Actions تست می‌شه و با Docker منتشر می‌شه.",
      ],
      architecture: [
        "سبد خرید",
        "ثبت سفارش",
        "تأیید پرداخت",
        "تحویل اطلاعات رمزشده",
        "کد یک‌بارمصرف",
        "گارانتی یا تمدید",
      ],
    },
    cover: "/projects/premshop/storefront.webp",
    media: [
      {
        type: "image",
        src: "/projects/premshop/storefront.webp",
        caption: "The storefront. Products and prices in these pictures are samples.",
        captionFa: "صفحهٔ اول فروشگاه؛ محصول‌ها و قیمت‌های این عکس‌ها نمونه‌ان.",
      },
      {
        type: "image",
        src: "/projects/premshop/product.webp",
        caption: "A product page, with its plans, delivery time and warranty.",
        captionFa: "صفحهٔ یه محصول با پلن‌ها، زمان تحویل و گارانتیش.",
      },
      {
        type: "image",
        src: "/projects/premshop/checkout.webp",
        caption: "The items and the total, right before the order is placed.",
        captionFa: "محصول‌ها و جمع مبلغ، درست قبل از ثبت سفارش.",
      },
      {
        type: "image",
        src: "/projects/premshop/order.webp",
        caption: "The order page, where the customer opens what they bought.",
        captionFa: "صفحهٔ سفارش، جایی که خریدار اطلاعات خریدش رو می‌بینه.",
      },
      {
        type: "image",
        src: "/projects/premshop/panel.webp",
        caption:
          "The panel I run the shop with, nearest delivery deadline first. The orders are made up.",
        captionFa:
          "پنلی که فروشگاه رو باهاش می‌چرخونم؛ نزدیک‌ترین مهلت تحویل اول میاد. سفارش‌ها ساختگی‌ان.",
      },
      {
        type: "image",
        src: "/projects/premshop/phone.webp",
        caption: "The shop on a phone: the home page, a product and a delivered order.",
        captionFa: "فروشگاه روی موبایل: صفحهٔ اول، یه محصول و یه سفارش تحویل‌شده.",
      },
    ],
  },
  {
    slug: "scrapegpt",
    name: "ScrapeGPT",
    tagline: "AI-assisted web scraping, from a link to a clean table",
    taglineFa: "استخراج داده از وب با کمک AI؛ از لینک صفحه تا جدول تمیز",
    year: 2026,
    stack: ["FastAPI", "PostgreSQL", "LiteLLM", "React", "TypeScript", "Playwright", "SQLAlchemy"],
    repo: "https://github.com/Sina-Amare/scrape-gpt",
    featured: true,
    summary:
      "A web app that turns web pages into structured data. Give it a link and the AI works out what can be extracted. You review the plan, choose how far it crawls, and export CSV, JSON or Excel.",
    summaryFa:
      "یه وب‌اپ که صفحه‌های وب رو به دادهٔ مرتب تبدیل می‌کنه. لینک رو می‌دی، AI می‌گه چه اطلاعاتی می‌شه ازش برداشت، خودت تأیید می‌کنی و تعیین می‌کنی چند صفحه رو بخونه، آخرش هم خروجی CSV یا JSON یا Excel می‌گیری.",
    problem:
      "Copying data from a website by hand is slow. The usual fix is a script that keeps an address, called a selector, for each piece of data on the page. When the site changes its layout, that script can quietly hand you an empty file. I wanted a tool that finds the selectors itself and tells me when it comes back with nothing.",
    role: "I designed and built the full stack: a FastAPI and PostgreSQL backend that fetches and crawls pages, an AI layer that works with different model providers, and the React web app.",
    highlights: [
      {
        title: "AI suggests, code checks",
        body: "The AI reads a short summary of the page and suggests a selector for each column. ScrapeGPT tries them all on the real page. If one finds nothing, it tries a simpler form when that's safe; if that fails too, the column reaches you switched off, with a warning.",
      },
      {
        title: "You can trace every row",
        body: "Each row keeps a link to the page it came from, and every column shows how completely it was filled. You can judge the data before you export it.",
      },
      {
        title: "After a crash, it picks up where it stopped",
        body: "If the app stops in the middle of a run, the unfinished pages go back in the queue. A check every minute finds stuck runs and restarts them, up to three times. Your earlier results stay in place until a new run succeeds.",
      },
      {
        title: "From one page to a whole site",
        body: "You choose how far it goes: this page, a numbered list, a list with its detail pages, or the whole site. Before it starts, it shows which links it found and why each one is in or out.",
      },
    ],
    tech: [
      {
        title: "The model never gets the whole page",
        body: "Scripts and styles are removed and the page becomes a summary of at most 10,000 characters: headings, repeated classes, sample rows and links. That's enough to find the structure, and every call stays small.",
      },
      {
        title: "Three ways to read a page",
        body: "It looks for repeated items first. If that doesn't work, it reads each column across the whole page, and after that the largest real table, matching its headers to your columns.",
      },
      {
        title: "Each page has a five-minute lease",
        body: "A worker takes a page in PostgreSQL for five minutes. If it stops, the time runs out and the page goes back in the queue. Rows are written with ON CONFLICT DO NOTHING, so a second try doesn't save anything twice.",
      },
      {
        title: "A light request first, a browser when needed",
        body: "Pages are fetched with httpx. Only the ones that need JavaScript move up to a real browser, which is slower and heavier.",
      },
      {
        title: "Links into your own network are refused",
        body: "A pasted link could point at a private address, an attack known as SSRF. The built-in fetcher checks every redirect and the address it really connects to, which also stops DNS rebinding.",
      },
    ],
    outcomes: [
      "The results download as CSV, JSON or Excel.",
      "With a real browser attached, it works a page's own controls, like a Metric and Imperial switch, and reads each version.",
      "Open source (MIT) and self-hosted. You bring your own AI key, and it is stored encrypted.",
    ],
    architecture: [
      "Paste a link",
      "Safe fetch",
      "AI suggestions",
      "Check on the page",
      "You approve",
      "Clean table",
    ],
    fa: {
      problem:
        "اینکه اطلاعات یه سایت رو دستی کپی کنی، خیلی وقت می‌بره. راه معمولش اینه که یه برنامه بنویسی و آدرس هر تیکهٔ صفحه رو بهش بدی؛ به این آدرس می‌گن selector. ولی چیدمان سایت که عوض بشه، همون برنامه ممکنه بی‌سروصدا یه فایل خالی بهت بده. می‌خواستم ابزاری داشته باشم که selectorها رو خودش پیدا کنه و اگه دست‌خالی برگشت، بهم بگه.",
      role: "کل سیستم رو خودم طراحی کردم و ساختم: بک‌اند با FastAPI و PostgreSQL که صفحه‌ها رو می‌گیره و می‌خونه، بخش AI که با سرویس‌های مختلف کار می‌کنه و وب‌اپش با React.",
      highlights: [
        {
          title: "AI پیشنهاد می‌ده، کد چک می‌کنه",
          body: "مدل یه خلاصهٔ کوتاه از صفحه رو می‌خونه و برای هر ستون یه selector پیشنهاد می‌ده. برنامه همه رو روی خود صفحه امتحان می‌کنه و اگه یکی چیزی پیدا نکنه، تا جایی که بشه ساده‌ترش می‌کنه و دوباره امتحان می‌کنه. باز هم نشد، تیک اون ستون رو برمی‌داره و بهت هشدار می‌ده.",
        },
        {
          title: "معلومه هر ردیف از کجا اومده",
          body: "هر ردیف لینک صفحهٔ منبعش رو داره و کنار هر ستون نوشته چقدر کامل پر شده. قبل از دانلود می‌بینی داده‌ای که گرفتی چقدر قابل اعتماده.",
        },
        {
          title: "وسط کار قطع بشه، از همون‌جا ادامه می‌ده",
          body: "اگه برنامه وسط کار قطع بشه، صفحه‌های نیمه‌کاره برمی‌گردن توی صف. هر دقیقه هم دنبال کارهای گیرکرده می‌گرده و تا سه بار دوباره راهشون می‌ندازه. نتیجهٔ قبلیت تا وقتی اجرای جدید موفق نشده، سر جاش می‌مونه.",
        },
        {
          title: "از یه صفحه تا کل سایت",
          body: "خودت می‌گی تا کجا بره: همین صفحه، یه لیست چندصفحه‌ای، لیست با صفحهٔ جزئیات هر مورد، یا کل سایت. قبل از شروع هم نشونت می‌ده چه لینک‌هایی پیدا کرده و هر کدوم رو چرا می‌خونه یا نمی‌خونه.",
        },
      ],
      tech: [
        {
          title: "کل صفحه رو به مدل نمی‌دم",
          body: "اسکریپت و استایل حذف می‌شه و صفحه می‌شه یه خلاصه، حداکثر ۱۰ هزار کاراکتر: تیترها، کلاس‌های تکراری، چند ردیف نمونه و لینک‌ها. برای پیدا کردن ساختار صفحه همین کافیه و هر درخواست هم سبک می‌مونه.",
        },
        {
          title: "سه راه برای خوندن صفحه",
          body: "اول دنبال بخش‌های تکراری می‌گرده. نشد، هر ستون رو توی کل صفحه می‌خونه. باز هم نشد، می‌ره سراغ بزرگ‌ترین جدول صفحه و سرستون‌هاش رو با ستون‌هایی که خواستی جور می‌کنه.",
        },
        {
          title: "هر صفحه پنج دقیقه مهلت داره",
          body: "هر worker یه صفحه رو توی PostgreSQL برای پنج دقیقه برمی‌داره. اگه وسطش قطع بشه، مهلت که تموم شد صفحه برمی‌گرده توی صف. ردیف‌ها هم با ON CONFLICT DO NOTHING ذخیره می‌شن تا دوباره‌کاری، ردیف تکراری نسازه.",
        },
        {
          title: "مرورگر فقط وقتی لازمه",
          body: "صفحه‌ها اول با یه درخواست سادهٔ httpx گرفته می‌شن. فقط اونایی که بدون JavaScript کامل باز نمی‌شن می‌رن سراغ مرورگر واقعی که کندتر و سنگین‌تره.",
        },
        {
          title: "لینک شبکهٔ داخلی رو باز نمی‌کنه",
          body: "یه لینک ممکنه به‌جای سایت به شبکهٔ داخلی خودت اشاره کنه؛ به این حمله می‌گن SSRF. برنامه هر redirect و آدرسی رو که واقعاً بهش وصل می‌شه چک می‌کنه و جلوی DNS rebinding رو هم می‌گیره.",
        },
      ],
      outcomes: [
        "خروجی رو CSV، JSON یا Excel می‌گیری.",
        "با مرورگر واقعی هم کار می‌کنه؛ دکمه‌های خود صفحه، مثلاً Metric و Imperial، رو می‌زنه و هر حالت رو جدا می‌خونه.",
        "متن‌بازه (MIT) و روی سیستم خودت اجرا می‌شه، با کلید AI خودت که رمزنگاری‌شده ذخیره می‌شه.",
      ],
      architecture: [
        "لینک صفحه",
        "دریافت امن",
        "پیشنهاد AI",
        "امتحان روی صفحه",
        "تأیید خودت",
        "جدول تمیز",
      ],
    },
    cover: "/projects/scrapegpt/extraction-results.webp",
    media: [
      {
        type: "image",
        src: "/projects/scrapegpt/extraction-results.webp",
        caption: "96 foods read from one page, each with a link to its source, ready to download.",
        captionFa: "۹۶ خوراکی از یه صفحه، هر کدوم با لینک منبع و آمادهٔ دانلود",
      },
      {
        type: "image",
        src: "/projects/scrapegpt/workspace.webp",
        caption: "The AI has read a page and says how sure it is, before you choose any columns.",
        captionFa: "مدل صفحه رو خونده و می‌گه چقدر مطمئنه؛ ستون‌ها رو بعدش خودت انتخاب می‌کنی",
      },
      {
        type: "image",
        src: "/projects/scrapegpt/quality.webp",
        caption: "After a run: how many pages and rows it read, and how full each column is.",
        captionFa: "بعد از اجرا: چند صفحه و چند ردیف خونده و هر ستون چقدر پره",
      },
      {
        type: "image",
        src: "/projects/scrapegpt/providers.webp",
        caption: "Your own AI keys, stored encrypted, with a button to test each one.",
        captionFa: "کلیدهای AI خودت، رمزنگاری‌شده و هر کدوم با دکمهٔ تست",
      },
    ],
  },
  {
    slug: "aigram",
    name: "Aigram",
    tagline: "A self-hosted Telegram messenger with AI in every chat",
    taglineFa: "پیام‌رسان تلگرام روی سرور خودت، با AI توی هر چت",
    year: 2025,
    stack: ["Python", "Telethon", "FastAPI", "JavaScript", "Gemini", "OpenRouter", "Docker"],
    repo: "https://github.com/Sina-Amare/aigram",
    featured: true,
    summary:
      "A full messenger for your own Telegram account that runs on your own server and installs on your phone. Inside any chat, the AI can answer questions about the history, summarize, translate, create images and work with voice.",
    summaryFa:
      "یه پیام‌رسان کامل برای اکانت تلگرام خودت، که روی سرور خودت اجرا می‌شه و روی گوشی هم نصب می‌شه. توی هر چت می‌تونی از AI دربارهٔ حرف‌های قبلی بپرسی، خلاصه و ترجمه بگیری، عکس بسازی یا با ویس کار کنی.",
    problem:
      "To get AI help with a Telegram chat, you usually copy the text into another app, or you give someone else's bot access to your account. I put the AI next to the chat instead, in a web app you run yourself. Your login and your AI keys stay with you.",
    role: "I built it end to end in Python and JavaScript: the Telegram connection, the FastAPI web app, the AI layer with its fallback between providers, and the tests.",
    highlights: [
      {
        title: "AI answers come to you first",
        body: "In the web app, an AI answer opens in a side panel and stays there until you decide what to do with it. The other person sees nothing unless you send it.",
      },
      {
        title: "The web app sends from one place only",
        body: "Telegram can limit or ban an account that runs through an unofficial app like this. So all sending, editing and deleting in the web app goes through one path that keeps a steady pace. That lowers the risk but doesn't remove it. If Telegram asks for a wait, it waits or tells you how long.",
      },
      {
        title: "Live updates without extra requests",
        body: "The web app and the Telegram client run in one process and share one login. New messages and typing indicators come from the stream Telegram already sends.",
      },
      {
        title: "When a quota runs out, a backup steps in",
        body: "Free AI quotas run out quickly, so you can add up to four keys per service. When one hits its limit, Aigram tries a lighter Gemini model or the next key, and if Gemini still fails, OpenRouter answers. A line under each summary or answer names the model.",
      },
    ],
    tech: [
      {
        title: "The AI part doesn't know where it's running",
        body: "It returns a result and the caller decides what to do with it: the web app shows it in a panel, and a command typed in Telegram posts it in the chat.",
      },
      {
        title: "Live updates over SSE",
        body: "New messages, typing and online status arrive over one Server-Sent Events connection. If the browser doesn't support it or the connection closes, the app switches to polling.",
      },
      {
        title: "One throttle for every request",
        body: "At most three requests run at a time, with at least 0.35 seconds between them. When Telegram answers with FloodWait, a short wait is waited out and tried once more. A long one is shown to you.",
      },
      {
        title: "A test watches the send path",
        body: "If a send call turns up in a file that isn't allowed to make one, an automated test fails.",
      },
      {
        title: "A web app with no build step",
        body: "It's plain JavaScript with a service worker, so it installs from the browser and its shell opens offline. Avatars and media are cached on disk, which means fewer requests to Telegram.",
      },
    ],
    outcomes: [
      "It installs on a phone from the browser, and the guide covers running it on a small server, a home computer, a Raspberry Pi or an Android phone.",
      "By default it only listens on your own machine, and it refuses to open to a network without HTTPS.",
      "It's open source under the MIT license.",
    ],
    architecture: [
      "Open a chat",
      "Pick an AI action",
      "Find a working key",
      "AI answers",
      "Read it in the panel",
      "Send it if you want",
    ],
    fa: {
      problem:
        "وسط یه چت که از AI کمک بخوای، معمولاً باید متن رو ببری توی یه برنامهٔ دیگه یا اکانتت رو بدی دست ربات یه نفر دیگه. من دستیار رو گذاشتم کنار خود چت، توی وب‌اپی که خودت اجراش می‌کنی. این‌طوری هم اکانتت دست خودت می‌مونه، هم کلیدهای AI.",
      role: "از اول تا آخرش رو خودم با Python و جاوااسکریپت ساختم: اتصال به تلگرام، وب‌اپ با FastAPI، بخش AI که اگه یه سرویس جواب نده می‌ره سراغ بعدی، و تست‌ها.",
      highlights: [
        {
          title: "جواب AI اول به خودت می‌رسه",
          body: "توی وب‌اپ، جواب کنار چت باز می‌شه و همون‌جا می‌مونه تا خودت تصمیم بگیری باهاش چی‌کار کنی. تا نفرستیش، طرف مقابل چیزی نمی‌بینه.",
        },
        {
          title: "وب‌اپ فقط از یه مسیر پیام می‌فرسته",
          body: "تلگرام ممکنه اکانتی رو که با برنامهٔ غیررسمی کار می‌کنه محدود کنه یا ببنده. برای همین فرستادن، ویرایش و پاک کردن پیام توی وب‌اپ فقط از یه مسیر رد می‌شه که بین درخواست‌ها فاصله می‌ندازه. این کار خطر رو کمتر می‌کنه، ولی صفر نمی‌کنه. اگه تلگرام بگه صبر کن، صبر می‌کنه یا می‌گه چقدر طول می‌کشه.",
        },
        {
          title: "پیام تازه بدون درخواست اضافه می‌رسه",
          body: "وب‌اپ و اتصال تلگرام توی یه برنامه و با یه لاگین کار می‌کنن. پیام تازه و «در حال نوشتن» از همون جریانی میاد که تلگرام خودش می‌فرسته.",
        },
        {
          title: "سهمیهٔ یه کلید تموم بشه، کار نمی‌خوابه",
          body: "سهمیهٔ رایگان AI کمه، برای همین هر سرویس تا چهار کلید می‌گیره. تموم که بشه، برنامه می‌ره سراغ یه مدل سبک‌تر Gemini یا کلید بعدی و اگه Gemini کلاً جواب نده، OpenRouter جاش رو می‌گیره. زیر خلاصه‌ها و جواب‌ها هم نوشته کدوم مدل جواب داده.",
        },
      ],
      tech: [
        {
          title: "بخش AI نمی‌دونه کجا اجرا می‌شه",
          body: "فقط نتیجه رو برمی‌گردونه و بقیه‌ش با کسیه که صداش زده: وب‌اپ جواب رو توی پنل نشون می‌ده و دستوری که توی خود تلگرام نوشتی، توی همون چت جواب می‌ده.",
        },
        {
          title: "به‌روزرسانی زنده با SSE",
          body: "پیام تازه، «در حال نوشتن» و آنلاین بودن از یه اتصال SSE میاد. اگه مرورگر پشتیبانیش نکنه یا اتصال بسته بشه، برنامه خودش می‌ره روی polling.",
        },
        {
          title: "یه صف برای همهٔ درخواست‌ها",
          body: "حداکثر سه درخواست هم‌زمان، با دست‌کم ۰٫۳۵ ثانیه فاصله. اگه تلگرام FloodWait بده، انتظار کوتاه رو صبر می‌کنه و یه بار دیگه امتحان می‌کنه. انتظار طولانی رو هم به خودت می‌گه.",
        },
        {
          title: "یه تست مراقب مسیر ارساله",
          body: "اگه جایی از کد وب‌اپ که اجازه‌ش رو نداره بخواد پیام بفرسته، تست خودکار رد می‌شه.",
        },
        {
          title: "وب‌اپ بدون مرحلهٔ build",
          body: "با جاوااسکریپت خالص و یه service worker نوشته شده؛ از مرورگر نصب می‌شه و آفلاین هم باز می‌شه. عکس‌ها و فایل‌ها روی دیسک کش می‌شن تا درخواست کمتری به تلگرام بره.",
        },
      ],
      outcomes: [
        "از مرورگر روی گوشی نصب می‌شه و راهنماش می‌گه چطور روی یه سرور کوچیک، کامپیوتر خونه، رزبری‌پای یا گوشی اندرویدی اجراش کنی.",
        "در حالت عادی فقط روی دستگاه خودت باز می‌شه و بدون HTTPS روی شبکه بالا نمیاد.",
        "متن‌بازه، با مجوز MIT.",
      ],
      architecture: [
        "باز کردن چت",
        "انتخاب کار از منوی AI",
        "پیدا کردن کلید سالم",
        "جواب AI",
        "خوندن توی پنل",
        "ارسال با خودت",
      ],
    },
    cover: "/projects/aigram/chat-dark.webp",
    media: [
      {
        type: "image",
        src: "/projects/aigram/chat-dark.webp",
        caption:
          "Your chats in the web app, with the AI panel on the right. The contacts are invented.",
        captionFa: "چت‌هات توی وب‌اپ، با پنل AI کنارشون؛ مخاطب‌ها ساختگی‌ان",
      },
      {
        type: "image",
        src: "/projects/aigram/ai-result.webp",
        caption: "A translation, an answer and a chat summary in the panel, for you to read first.",
        captionFa: "ترجمه، جواب و خلاصهٔ چت توی پنل؛ اول خودت همه رو می‌خونی",
      },
      {
        type: "image",
        src: "/projects/aigram/ai-sheet.webp",
        caption:
          "The AI menu: choose how many messages it reads, then get a summary or ask a question.",
        captionFa: "منوی AI: می‌گی چند پیام رو بخونه، بعد خلاصه می‌گیری یا سؤال می‌پرسی",
      },
      {
        type: "image",
        src: "/projects/aigram/phone.webp",
        caption: "The same chat and a summary on a phone. The app installs from the browser.",
        captionFa: "همون چت و خلاصه‌ش روی گوشی؛ برنامه از مرورگر نصب می‌شه",
      },
    ],
  },
  {
    slug: "promptamp",
    name: "PromptAmp",
    tagline: "A browser extension that turns rough drafts into clear prompts",
    taglineFa: "اکستنشن مرورگری که درخواست خام رو به یه prompt دقیق تبدیل می‌کنه",
    year: 2026,
    stack: ["TypeScript", "Manifest V3", "Playwright", "WXT", "Vitest"],
    repo: "https://github.com/Sina-Amare/promptamp",
    live: "https://addons.mozilla.org/firefox/addon/promptamp-ai-prompt-enhancer/",
    featured: true,
    summary:
      "It works right inside the text box, on ChatGPT and almost any other site. One click rewrites your draft, you compare the two versions, and nothing changes until you accept. It works with OpenAI, Anthropic, Gemini and most other AI services, using your own key.",
    summaryFa:
      "همون‌جا توی کادر متن کار می‌کنه، روی ChatGPT و تقریباً هر سایت دیگه. با یه کلیک متنت از نو نوشته می‌شه، دو نسخه رو مقایسه می‌کنی و تا قبول نکنی چیزی عوض نمی‌شه. با OpenAI و Anthropic و Gemini و بیشتر سرویس‌های AI دیگه کار می‌کنه، با کلید خودت.",
    problem:
      "In the middle of work, people type a half-finished request into an AI tool and get a vague answer. There is plenty of advice on writing better prompts, but few people stop to read it at that moment. PromptAmp puts the help inside the text box: one button writes a clearer version, and nothing changes until you accept it.",
    role: "I designed and built the whole extension in TypeScript: the code that writes into other sites' text boxes, the connections to AI services, the settings and the tests.",
    highlights: [
      {
        title: "Writing into other sites' editors",
        body: "Some editors silently drop text that a script puts in. PromptAmp has five ways to insert it, tries the ones that suit the editor and reads the field back each time. If none works, your draft is restored. Tested on real React, Quill, Lexical and CodeMirror fields.",
      },
      {
        title: "If one AI service fails, the next takes over",
        body: "You can set up several AI services in order. If one rejects your key or your quota runs out, the next one gets the draft and you are told. If a model refuses, it stops there on purpose. I didn't want a tool that asks around until some model says yes.",
      },
      {
        title: "Pasted code should come back unchanged",
        body: "Drafts often mix a short request with pasted code or a log. The model is told to copy that part exactly and rewrite only the request. Before you accept, you can see every change word by word.",
      },
      {
        title: "Your key stays away from web pages",
        body: "PromptAmp has no server, accounts or tracking. Your key is saved in your browser and sent only to its AI service. The code on web pages never touches it, and an automatic check enforces that. The extension can only reach a short list of AI services and addresses you approve.",
      },
    ],
    tech: [
      {
        title: "Why el.value = text isn't enough",
        body: "React fields and editors like ProseMirror keep their own copy of the text, so a direct change is undone or ignored. The text goes in through the browser's input events instead, and for Monaco and CodeMirror a small bridge talks to the editor itself.",
      },
      {
        title: "Two request formats for every service",
        body: "OpenAI's and Anthropic's. Every other difference between the services sits in one table, so adding one means adding data, not a new code path.",
      },
      {
        title: "Every error has a kind",
        body: "A rejected key, a used-up quota, a refusal and a network fault are told apart. That decides whether the next service takes over, and what the message tells you to do.",
      },
      {
        title: "The panel lives in a shadow root",
        body: "It opens on other people's pages, so it's plain TypeScript inside a shadow root. The page's styles don't break it, and there's no framework to load.",
      },
      {
        title: "Gemini's thinking mode is off",
        body: "Rewriting a prompt doesn't need long reasoning, and with it on the panel stayed empty for seconds. Each service can carry request settings of its own.",
      },
    ],
    outcomes: [
      "Published on Firefox Add-ons, free and open source (MIT).",
      "The same code builds for Firefox, Chrome and Edge, and automatic checks build all three each time.",
    ],
    architecture: [
      "Rough draft",
      "Press the button",
      "Your AI service",
      "Compare",
      "Accept",
      "Insert and check",
    ],
    fa: {
      problem:
        "وسط کار با ابزارهای AI، خیلی وقت‌ها یه درخواست نصفه‌نیمه می‌نویسی و جواب مبهم می‌گیری. راهنمای prompt نوشتن زیاده، ولی همون لحظه کمتر کسی می‌ره سراغش. PromptAmp این کمک رو میاره همون‌جایی که داری می‌نویسی: یه دکمه می‌زنی، نسخهٔ واضح‌ترش رو می‌بینی و تا تأیید نکنی چیزی عوض نمی‌شه.",
      role: "کل اکستنشن رو خودم طراحی کردم و با TypeScript ساختم: بخشی که توی ادیتور سایت‌های دیگه متن می‌نویسه، اتصال به سرویس‌های AI، تنظیمات و تست‌ها.",
      highlights: [
        {
          title: "نوشتن توی ادیتور سایت‌های دیگه",
          body: "بعضی ادیتورها متنی رو که اکستنشن می‌نویسه بی‌سروصدا دور می‌ریزن. PromptAmp پنج روش داره، مناسب‌هاش رو یکی‌یکی امتحان می‌کنه و هر بار چک می‌کنه متن واقعاً نشسته باشه. اگه هیچ‌کدوم جواب نده، نوشتهٔ خودت برمی‌گرده. روی فیلدهای واقعی React و Quill و Lexical و CodeMirror تست شده.",
        },
        {
          title: "اگه یه سرویس AI جواب نده، نوبت بعدیه",
          body: "می‌تونی چند سرویس AI رو به‌ترتیب اضافه کنی. اگه یکی کلیدت رو قبول نکنه یا سهمیه‌ت تموم بشه، متنت می‌ره برای بعدی و بهت هم می‌گه. ولی اگه خود مدل درخواست رو رد کنه، عمداً سراغ سرویس دیگه نمی‌ره. نمی‌خواستم ابزاری بسازم که اون‌قدر بپرسه تا یکی قبول کنه.",
        },
        {
          title: "کدی که paste کردی باید همون بمونه",
          body: "خیلی وقت‌ها کنار یه درخواست کوتاه، کد یا لاگ هم paste می‌کنی. از مدل خواستم اون بخش رو عیناً نگه داره و فقط درخواست رو بهتر بنویسه. قبل از تأیید می‌تونی کلمه‌به‌کلمه ببینی چی عوض شده.",
        },
        {
          title: "کلیدت دست صفحه‌های وب نمی‌افته",
          body: "نه سرور مرکزی داره، نه اکانت می‌خواد، نه آماری ازت جمع می‌کنه. کلیدت توی مرورگر خودت می‌مونه و فقط برای همون سرویس AI می‌ره. کدی که روی صفحه‌های وب اجرا می‌شه بهش دست نمی‌زنه و یه چک خودکار مراقب همینه. فقط هم به چند سرویس مشخص و آدرسی که خودت تأیید کنی وصل می‌شه.",
        },
      ],
      tech: [
        {
          title: "چرا el.value = text کافی نیست",
          body: "فیلدهای React و ادیتورهایی مثل ProseMirror نسخهٔ خودشون از متن رو دارن و تغییر مستقیم رو برمی‌گردونن یا اصلاً نمی‌بینن. برای همین متن از راه رویدادهای ورودی مرورگر نوشته می‌شه و برای Monaco و CodeMirror یه پل کوچیک مستقیم با ادیتور کار می‌کنه.",
        },
        {
          title: "دو فرمت درخواست برای همهٔ سرویس‌ها",
          body: "یا فرمت OpenAI یا فرمت Anthropic. بقیهٔ تفاوت‌ها توی یه جدوله، پس سرویس جدید فقط چند خط داده می‌خواد، نه کد تازه.",
        },
        {
          title: "هر خطا نوع خودش رو داره",
          body: "کلید اشتباه، تموم شدن سهمیه، رد شدن از طرف مدل و قطعی شبکه از هم جدا می‌شن. همین مشخص می‌کنه نوبت سرویس بعدی بشه یا نه و پیام خطا چه راهی پیشنهاد بده.",
        },
        {
          title: "پنل داخل یه shadow root ساخته شده",
          body: "چون روی صفحهٔ سایت‌های دیگه باز می‌شه، با TypeScript خالص و توی یه shadow root نوشتمش تا استایل اون سایت به‌همش نریزه و فریم‌ورکی هم لود نشه.",
        },
        {
          title: "حالت thinking توی Gemini خاموشه",
          body: "بازنویسی یه prompt استدلال طولانی نمی‌خواد و وقتی روشن بود، پنل چند ثانیه خالی می‌موند. هر سرویس می‌تونه تنظیم‌های خودش رو توی درخواست داشته باشه.",
        },
      ],
      outcomes: [
        "روی Firefox Add-ons منتشر شده، هم رایگانه هم متن‌باز (MIT).",
        "نسخه‌های Firefox و Chrome و Edge از یک کد ساخته می‌شن و با هر تغییر، ساخت هر سه‌تاشون هم چک می‌شه.",
      ],
      architecture: ["درخواست خام", "زدن دکمه", "سرویس AI خودت", "مقایسه", "تأیید", "درج و بررسی"],
    },
    cover: "/projects/promptamp/rewrite.webp",
    media: [
      {
        type: "image",
        src: "/projects/promptamp/rewrite.webp",
        caption: "A sample request, and the clearer version waiting for your OK.",
        captionFa: "یه درخواست نمونه و نسخهٔ واضح‌ترش که منتظر تأییدته",
      },
      {
        type: "image",
        src: "/projects/promptamp/changes.webp",
        caption: "The same rewrite, word by word: what was added and what was taken out.",
        captionFa: "همون بازنویسی، کلمه‌به‌کلمه: چی اضافه شده و چی حذف",
      },
      {
        type: "image",
        src: "/projects/promptamp/code.webp",
        caption: "A sample with code in it: the request is rewritten and the code stays.",
        captionFa: "یه نمونه با کد: درخواست بهتر نوشته شده و کد همون مونده",
      },
      {
        type: "image",
        src: "/projects/promptamp/persian.webp",
        caption: "A Persian draft works too.",
        captionFa: "با متن فارسی هم کار می‌کنه",
      },
      {
        type: "image",
        src: "/projects/promptamp/services.webp",
        caption: "The order your AI services are tried in.",
        captionFa: "ترتیب سرویس‌های AI که یکی‌یکی امتحان می‌شن",
      },
    ],
  },
  {
    slug: "rubric-eval",
    name: "RubricEval",
    tagline: "An AI code-review platform that shows the evidence for every score",
    taglineFa: "پلتفرم بررسی کد با AI که برای هر نمره مدرک نشون می‌ده",
    year: 2025,
    stack: ["FastAPI", "PostgreSQL", "LiteLLM", "Next.js", "Python", "TypeScript", "SQLAlchemy"],
    repo: "https://github.com/Sina-Amare/rubric-eval",
    featured: true,
    summary:
      "Write your criteria, submit a GitHub repository or a ZIP file, and watch the AI grade each one live. Every score comes with evidence from the code itself, and fixed rules make the final decision.",
    summaryFa:
      "معیارهات رو می‌نویسی، ریپوی GitHub یا فایل ZIP رو می‌دی و نمره دادن AI رو زنده می‌بینی. هر نمره مدرکی از خود کد داره و قبول یا رد شدن آخر کار با قانون‌های ثابته.",
    problem:
      "Ask an AI model to review some code and you get an opinion. Change a few words in the question and the opinion can change too, with no way to see why. In RubricEval you first write a rubric, a list of what matters and how much. The model grades one criterion at a time, and ordinary code makes the final decision.",
    role: "I designed and built all of it: the FastAPI backend, the job queue, the grading engine and the Next.js web app.",
    highlights: [
      {
        title: "The model grades, code decides",
        body: "Some criteria are must-pass checks, and the rest have weights. The model grades them one at a time. Then a small function with no AI in it decides: accept, reject or review by hand. The same grades always give the same decision.",
      },
      {
        title: "Every quote is checked",
        body: "A model can make evidence up. So for each grade it is asked for a file, the line numbers and the exact words. The program looks them up in the submitted code, and the report marks anything it can't find as unverified.",
      },
      {
        title: "Old results can be traced",
        body: "A published rubric gets a version number and a hash, a kind of fingerprint of its content. Every review stores that hash with the model and prompt version. If the rubric changes later, you can still see what an old result was based on.",
      },
      {
        title: "A crash doesn't lose the review",
        body: "Reviews wait in a queue in the database. If the program crashes during one, that review is found and run again after a restart, once its five-minute reservation has run out. The live page also catches up after a dropped connection.",
      },
    ],
    tech: [
      {
        title: "The engine isn't tied to any AI service",
        body: "It asks an interface for grades and doesn't know what answers: a real model through LiteLLM, or a test model that needs no network. That's what lets the whole flow run offline and in CI.",
      },
      {
        title: "Only the files that matter",
        body: "A repository rarely fits in one prompt. For each criterion, the model gets a map of the project and the files that score highest for it, 34,000 characters at most by default.",
      },
      {
        title: "PostgreSQL is the job queue",
        body: "Workers claim jobs with FOR UPDATE SKIP LOCKED, so several can share one queue with no extra service to run. On SQLite, jobs go one at a time.",
      },
      {
        title: "A live view that can be replayed",
        body: "Each step is saved as an event and streamed over SSE. After a dropped connection, the browser sends Last-Event-ID and gets what it missed.",
      },
      {
        title: "Made to work with cheaper models",
        body: "Some of them are bad at JSON. The schema goes into the prompt, JSON mode is dropped for models that reject it, and a recovery step pulls the answer out of messy text.",
      },
    ],
    outcomes: [
      "Turns code review into a process you can repeat and trace, from the criteria to the final decision.",
      "Every change to its code is tested on two sample projects, one that should pass and one that should fail, with a test model in place of the AI.",
      "The whole flow also runs offline with a built-in test model, so you can try it without an API key.",
      "Open source (MIT), and it starts with Docker Compose.",
    ],
    architecture: [
      "Repo or ZIP",
      "Pick relevant files",
      "Grade each criterion",
      "Check the evidence",
      "Apply fixed rules",
      "Report",
    ],
    fa: {
      problem:
        "وقتی از یه مدل AI می‌خوای کدی رو بررسی کنه، فقط یه نظر می‌گیری. چند کلمه از سؤالت رو عوض کنی، ممکنه نظرش هم عوض بشه و نفهمی چرا. توی RubricEval اول یه rubric می‌نویسی، یعنی فهرست معیارها و اهمیت هر کدوم. مدل به هر معیار جدا نمره می‌ده و تصمیم آخر رو کد معمولی می‌گیره.",
      role: "کل پلتفرم رو خودم طراحی کردم و ساختم: بک‌اند با FastAPI، صف کارها، موتور نمره‌دهی و وب‌اپ با Next.js.",
      highlights: [
        {
          title: "مدل نمره می‌ده، کد تصمیم می‌گیره",
          body: "بعضی معیارها شرط لازمن و بقیه وزن دارن. مدل به هر کدوم جدا نمره می‌ده. بعد یه تابع کوچیک که هیچ AI توش نیست تصمیم می‌گیره: قبول، رد یا بازبینی دستی. نمره‌ها یکی باشن، تصمیم هم همیشه یکیه.",
        },
        {
          title: "هر مدرک با فایل اصلی چک می‌شه",
          body: "مدل ممکنه از خودش مدرک بسازه. برای همین، با هر نمره اسم فایل، شمارهٔ خط و عین متن رو هم ازش می‌خوام. برنامه دنبال همون‌ها توی کدی که فرستادی می‌گرده و اگه پیداشون نکنه، مدرک توی گزارش برچسب «تأییدنشده» می‌خوره.",
        },
        {
          title: "معلومه هر نتیجه از کجا اومده",
          body: "هر rubric که منتشر می‌کنی یه شمارهٔ نسخه و یه hash داره که مثل اثر انگشت محتواشه. کنار هر نتیجه، همین hash با اسم مدل و نسخهٔ prompt ثبت می‌شه. اگه بعداً معیارها رو عوض کنی، باز معلومه نتیجهٔ قبلی با چی گرفته شده.",
        },
        {
          title: "ارزیابی وسط کار گم نمی‌شه",
          body: "ارزیابی‌ها توی یه صف داخل دیتابیس می‌مونن. اگه برنامه وسط یکی‌شون قطع بشه، بعد از راه افتادن دوباره و تموم شدن مهلت پنج‌دقیقه‌ایش، همون ارزیابی از اول اجرا می‌شه. صفحهٔ زنده هم بعد از قطع و وصل شدن عقب نمی‌مونه.",
        },
      ],
      tech: [
        {
          title: "موتور نمره‌دهی به سرویس خاصی وابسته نیست",
          body: "از یه interface نمره می‌خواد و نمی‌دونه پشتش چیه: یه مدل واقعی با LiteLLM یا یه مدل آزمایشی بدون اینترنت. برای همین کل مسیر آفلاین و توی CI هم اجرا می‌شه.",
        },
        {
          title: "فقط فایل‌های مرتبط",
          body: "یه ریپو معمولاً توی یه prompt جا نمی‌شه. برای هر معیار، نقشهٔ پروژه و فایل‌هایی که بیشترین ربط رو بهش دارن می‌ره برای مدل؛ در حالت عادی حداکثر ۳۴ هزار کاراکتر.",
        },
        {
          title: "صف کارها توی خود PostgreSQL",
          body: "چند worker با FOR UPDATE SKIP LOCKED از یه صف کار برمی‌دارن و سرویس جدایی برای صف لازم نیست. روی SQLite هم کارها یکی‌یکی جلو می‌رن.",
        },
        {
          title: "صفحهٔ زنده از همون‌جا ادامه می‌ده",
          body: "هر مرحله ذخیره و با SSE فرستاده می‌شه. اگه اتصال قطع و وصل بشه، مرورگر Last-Event-ID رو می‌فرسته و هر چی جا مونده رو می‌گیره.",
        },
        {
          title: "با مدل‌های ارزون‌تر هم کار می‌کنه",
          body: "بعضی‌هاشون JSON درست تحویل نمی‌دن. برای همین schema رو توی prompt می‌ذارم، JSON mode برای مدلی که قبولش نمی‌کنه خاموش می‌شه و یه مرحله هم جواب رو از متن به‌هم‌ریخته بیرون می‌کشه.",
        },
      ],
      outcomes: [
        "بررسی کد می‌شه یه کار تکرارپذیر که از معیارها تا تصمیم آخرش معلومه.",
        "هر تغییر کدش روی دو پروژهٔ نمونه تست می‌شه، یکی که باید قبول بشه و یکی که باید رد بشه، با یه مدل آزمایشی به‌جای AI.",
        "کل مسیر بدون اینترنت و با یه مدل آزمایشی هم اجرا می‌شه، پس برای امتحان کردنش کلید API لازم نیست.",
        "متن‌بازه (MIT) و با Docker Compose بالا میاد.",
      ],
      architecture: [
        "ریپو یا ZIP",
        "انتخاب فایل‌ها",
        "نمره به هر معیار",
        "چک کردن مدرک‌ها",
        "قانون‌های ثابت",
        "گزارش",
      ],
    },
    cover: "/projects/rubric-eval/live-evaluation.webp",
    media: [
      {
        type: "image",
        src: "/projects/rubric-eval/live-evaluation.webp",
        caption:
          "A review as it finishes: every criterion graded, then the decision. A sample project, graded by the built-in test model.",
        captionFa:
          "صفحهٔ زندهٔ یه ارزیابی: معیارها نمره گرفتن و تصمیم مشخص شده. پروژه نمونه‌ست و مدل آزمایشی برنامه بهش نمره داده.",
      },
      {
        type: "image",
        src: "/projects/rubric-eval/report.webp",
        caption:
          "The report for the same sample. Each grade points to a line of code in the submitted file.",
        captionFa: "گزارش همون نمونه. هر نمره به یه خط از کدی که فرستاده شده می‌رسه.",
      },
      {
        type: "image",
        src: "/projects/rubric-eval/task-builder.webp",
        caption: "Building a rubric: one must-pass check and weighted criteria.",
        captionFa: "ساخت rubric با یک شرط لازم و چند معیار وزن‌دار.",
      },
      {
        type: "image",
        src: "/projects/rubric-eval/submit.webp",
        caption: "Handing in work: a public GitHub repository or a ZIP file.",
        captionFa: "تحویل کار: یه ریپوی عمومی GitHub یا یه فایل ZIP.",
      },
      {
        type: "image",
        src: "/projects/rubric-eval/dashboard.webp",
        caption: "The start page, with sample rubrics and the latest reviews.",
        captionFa: "صفحهٔ اول، با rubricهای نمونه و آخرین ارزیابی‌ها.",
      },
    ],
  },
  {
    slug: "for-you",
    name: "For You",
    tagline:
      "An encrypted love letter that plays like a short film, made from your own photos and words",
    taglineFa:
      "یه نامهٔ عاشقانه با عکس‌ها و حرف‌های خودت، که رمزنگاری‌شده‌ست و مثل یه فیلم کوتاه پخش می‌شه.",
    year: 2026,
    stack: [
      "JavaScript",
      "Web Crypto",
      "Web Animations",
      "Web Audio",
      "Canvas",
      "Node.js",
      "ffmpeg",
    ],
    repo: "https://github.com/Sina-Amare/for-you",
    featured: false,
    summary:
      "Your photos and words become a small website that plays like a film. It opens with one question, and the story stays encrypted until the answer is right.",
    summaryFa:
      "با عکس‌ها و حرف‌هات یه سایت کوچیک می‌سازی که مثل فیلم پخش می‌شه. اولش یه سؤال می‌پرسه و تا جواب درست رو نگیره، داستان رمزنگاری‌شده می‌مونه.",
    problem:
      "A love letter should stay private, but free website hosting is usually public. On GitHub Pages, for example, anyone can open a page and read its files. I wanted the lock to be part of the content itself, with no server to run and no sign-up for the reader. I also wanted reading the letter to feel like watching a short film.",
    role: "I designed and built all of it: the lock, the build script, the film and its sound effects, the shared photo wall, and the English and Persian versions.",
    highlights: [
      {
        title: "The answer is the key",
        body: "Your photos and words are encrypted on your own computer with AES-256, a standard cipher. The reader's browser opens them with a key made from the answer, which is never sent to a server. Each try costs 600,000 rounds of hashing (PBKDF2) to slow guessing down.",
      },
      {
        title: "One lock for both sides",
        body: "The same small module encrypts on your computer and decrypts in the browser, so the two sides can't drift apart. A self-test checks that a wrong answer opens nothing, and that the right one still works when it's typed in capitals or with Arabic letters.",
      },
      {
        title: "A shared photo wall with no server to run",
        body: "If you switch it on, you and the reader can both keep adding photos after the film. Each one is encrypted in the browser and saved to a private GitHub repository you own. The access token travels inside the encrypted story, so nobody has to log in.",
      },
      {
        title: "Film effects for an ordinary phone",
        body: "Photos come into focus slowly, the way prints develop, and fogged glass clears under your finger. The blurred copy of each photo is made when you build the site, so the sharp one just fades in over it. That's lighter work for a phone than a live blur.",
      },
    ],
    tech: [
      {
        title: "One random key, locked once per answer",
        body: "The story is encrypted with a random AES-256-GCM key, and each accepted answer locks its own copy of that key. The browser opens it with Web Crypto's unwrapKey, so the raw key never reaches the page's code.",
      },
      {
        title: "Persian lines that appear word by word",
        body: "Each word is animated on its own, and that would reverse an English phrase inside a Persian line. Words that run the other way are kept together in one isolated piece.",
      },
      {
        title: "What the browser already has",
        body: "Web Crypto does the lock, the Web Animations API the movement, Web Audio the sound and canvas the fogged glass.",
      },
      {
        title: "One script builds the site",
        body: "A Node.js script resizes the photos with ffmpeg, converts them to WebP and encrypts everything. What comes out is static files, so any host with HTTPS will do.",
      },
    ],
    outcomes: [
      "It's open source under the MIT licence, so you can make your own: photos in a folder, words in one file, one command.",
      "Two complete samples come with it, one in English and one in Persian, made with public-domain paintings from The Met in New York.",
      "In Persian, the layout and swipes run right to left and the photo wall's dates follow the Persian calendar.",
      "The page uses no framework and no libraries, and all of its code comes to about 170 KB.",
    ],
    architecture: [
      "Photos and words",
      "One build command",
      "Encrypted files",
      "Free static hosting",
      "The right answer",
      "The film plays",
    ],
    fa: {
      problem:
        "نامهٔ عاشقانه رو فقط یه نفر باید بخونه، ولی سایتی که رایگان بالا می‌ره معمولاً جلوی چشم همه‌ست. مثلاً روی GitHub Pages هر کسی می‌تونه صفحه رو باز کنه و فایل‌هاش رو ببینه. می‌خواستم قفل توی خود محتوا باشه تا نه سرور لازم باشه، نه کسی که نامه رو می‌خونه مجبور بشه اکانت بسازه. دلم می‌خواست خوندنش هم مثل دیدن یه فیلم کوتاه باشه.",
      role: "همه‌ش رو خودم طراحی کردم و ساختم: قفل، اسکریپتی که سایت رو می‌سازه، فیلم و جلوه‌های صوتیش، دیوار عکس مشترک و نسخه‌های فارسی و انگلیسی.",
      highlights: [
        {
          title: "کلید قفل همون جوابه",
          body: "عکس‌ها و حرف‌هات روی کامپیوتر خودت با روش استاندارد AES-256 رمزنگاری می‌شن. مرورگر گیرنده با کلیدی بازشون می‌کنه که از روی جواب ساخته می‌شه و خود جواب به هیچ سروری فرستاده نمی‌شه. هر حدس ۶۰۰ هزار دور محاسبه (PBKDF2) می‌خواد، برای همین حدس زدن کند پیش می‌ره.",
        },
        {
          title: "یه قفل برای هر دو طرف",
          body: "همون کدی که روی کامپیوترت رمزنگاری می‌کنه، توی مرورگر هم قفل رو باز می‌کنه، پس دو طرف همیشه با هم جورن. یه تست هم چک می‌کنه که جواب غلط چیزی رو باز نکنه و جواب درست، چه با حروف بزرگ انگلیسی نوشته بشه چه با حروف عربی، قبول بشه.",
        },
        {
          title: "دیوار عکس مشترک، بدون سرور",
          body: "اگه فعالش کنی، بعد از فیلم هر دو نفر می‌تونن عکس اضافه کنن. هر عکس توی مرورگر رمزنگاری می‌شه و می‌ره توی یه ریپوی خصوصی GitHub که مال خودته. کلید دسترسی به ریپو هم داخل همون داستان رمزنگاری‌شده‌ست، برای همین لازم نیست کسی وارد اکانتی بشه.",
        },
        {
          title: "جلوه‌های فیلم روی گوشی معمولی",
          body: "عکس‌ها آروم‌آروم واضح می‌شن، انگار توی تاریک‌خونه ظاهرشون می‌کنی، و بخار روی شیشه با انگشتت پاک می‌شه. نسخهٔ تار هر عکس همون موقع ساخت سایت آماده می‌شه و عکس واضح فقط آروم روش میاد. این‌طوری کار گوشی سبک‌تره.",
        },
      ],
      tech: [
        {
          title: "یه کلید تصادفی، برای هر جواب یه قفل",
          body: "داستان با یه کلید تصادفی AES-256-GCM رمزنگاری می‌شه و هر جواب قابل قبول، یه نسخه از همون کلید رو قفل می‌کنه. مرورگر با unwrapKey بازش می‌کنه و خود کلید دست کد صفحه نمی‌افته.",
        },
        {
          title: "متن فارسی که کلمه‌به‌کلمه میاد",
          body: "هر کلمه انیمیشن خودش رو داره و همین می‌تونه ترتیب یه عبارت انگلیسی وسط جملهٔ فارسی رو برعکس کنه. کلمه‌هایی که جهتشون فرق داره با هم توی یه تکهٔ جدا می‌مونن.",
        },
        {
          title: "همه‌چیز با ابزارهای خود مرورگر",
          body: "قفل با Web Crypto، حرکت‌ها با Web Animations، صدا با Web Audio و شیشهٔ بخارگرفته با canvas.",
        },
        {
          title: "یه اسکریپت کل سایت رو می‌سازه",
          body: "عکس‌ها با ffmpeg کوچیک و به WebP تبدیل می‌شن و همه‌چیز رمزنگاری می‌شه. خروجی چند تا فایل استاتیکه و روی هر هاستی که HTTPS داشته باشه بالا میاد.",
        },
      ],
      outcomes: [
        "متن‌بازه (مجوز MIT) و خودت هم می‌تونی یکی بسازی: عکس‌ها توی یه پوشه، حرف‌ها توی یه فایل، بعد هم یه دستور.",
        "دو تا نمونهٔ کامل همراهشه، یکی انگلیسی و یکی فارسی، با نقاشی‌های موزهٔ متروپولیتن نیویورک که استفاده ازشون آزاده.",
        "توی نسخهٔ فارسی، چیدمان و ورق زدن راست‌به‌چپه و تاریخ‌های دیوار عکس شمسی‌ان.",
        "صفحه‌ش نه فریم‌ورک داره، نه کتابخونهٔ آماده، و همهٔ کدش حدود ۱۷۰ کیلوبایته.",
      ],
      architecture: [
        "عکس‌ها و حرف‌ها",
        "ساخت با یه دستور",
        "فایل‌های رمزنگاری‌شده",
        "هاست رایگان",
        "جواب درست",
        "پخش فیلم",
      ],
    },
    cover: "/projects/for-you/desktop.webp",
    media: [
      {
        type: "image",
        src: "/projects/for-you/desktop.webp",
        caption:
          "A scene from the example story. The paintings are from The Met’s open collection.",
        captionFa: "یه صحنه از داستان نمونه؛ نقاشی‌ها از مجموعهٔ آزاد موزهٔ متروپولیتنه",
      },
      {
        type: "image",
        src: "/projects/for-you/gate.webp",
        caption: "The locked page. The right answer is the key.",
        captionFa: "صفحهٔ قفل؛ کلیدش جواب درسته",
      },
      {
        type: "image",
        src: "/projects/for-you/interlude.webp",
        caption: "“Do you love me? Tick one.” The No button runs away with an excuse.",
        captionFa: "بازی «دوستم داری؟»؛ دکمهٔ «نه» هر بار با یه بهونه فرار می‌کنه",
      },
      {
        type: "image",
        src: "/projects/for-you/gallery.webp",
        caption: "The shared photo wall that opens after the film.",
        captionFa: "دیوار عکس مشترک که بعد از فیلم باز می‌شه",
      },
      {
        type: "image",
        src: "/projects/for-you/scene-fa.webp",
        caption: "The Persian story reads right to left.",
        captionFa: "نسخهٔ فارسی، راست‌به‌چپ",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
