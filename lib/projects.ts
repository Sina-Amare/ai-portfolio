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
  /** Bento sizing on the projects grid; "full" is the row with the moving screens. */
  span: "full" | "wide" | "normal";
  /** One-line outcome. */
  summary: string;
  /** Persian summary. */
  summaryFa: string;
  problem: string;
  role: string;
  highlights: { title: string; body: string }[];
  outcomes: string[];
  /** Steps rendered as a CSS/SVG pipeline diagram on the case study. */
  architecture: string[];
  /** Persian versions of the deep case-study content (tech terms stay Latin). */
  fa: {
    problem: string;
    role: string;
    highlights: { title: string; body: string }[];
    outcomes: string[];
    architecture: string[];
  };
  /** Card cover screenshot (projects grid + home). Optional — cards render
   *  text-only when absent. */
  cover?: string;
  /** Optional screenshots / videos for the case-study gallery. */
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
    span: "full",
    summary:
      "Most foreign services charge in dollars, and people in Iran pay in toman. PremShop closes that gap. I built all of it, from the storefront to the admin panel, and I run the business.",
    summaryFa:
      "جایی برای خرید اشتراک سرویس‌های خارجی با تومان. از ویترین و پنل مدیریت تا ربات تلگرامش رو خودم ساختم و خودم هم می‌گردونمش.",
    problem:
      "Most foreign services charge in dollars, and people in Iran pay in toman, the local money. A shop can stand in between, but then the buyer has a new worry: paying and getting nothing. So the system does the careful part. It keeps account details safe and holds me to what the product page promised.",
    role: "I'm the founder. The idea, the product, the code and the daily running of the shop are all mine.",
    highlights: [
      {
        title: "The last item sells once",
        body: "If two people buy the last item at the same moment, one gets it and the other's cart stays as it was. The stock and the discount are claimed together, or not at all.",
      },
      {
        title: "The database guards the money",
        body: "PostgreSQL itself refuses a refund larger than the payment, or one marked done without a recorded transfer, even if the code above it has a mistake.",
      },
      {
        title: "Account details stay private",
        body: "What a buyer receives is stored encrypted and opens with a one-time code. Every look at it is recorded, mine included, and it is deleted when its time is up.",
      },
      {
        title: "Every release is rehearsed",
        body: "Each code change goes to a test machine first. A broken version is sent on purpose to see the working one come back, and a backup is restored.",
      },
    ],
    outcomes: [
      "Live at premshop.ir, with accounts, checkout, delivery, warranty, refunds and renewals.",
      "One panel runs the whole shop, from orders and payments to reviews and reports.",
      "A Telegram bot keeps customers posted on their orders.",
      "Automated tests run on every code change, many of them in a real browser.",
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
        "بیشتر سرویس‌های خارجی پولشون رو به دلار می‌گیرن و خریدار ایرانی تومان داره. یه فروشگاه می‌تونه این وسط کار رو راه بندازه، ولی خریدار یه نگرانی دیگه پیدا می‌کنه: نکنه پول بدم و چیزی دستم نرسه؟ برای همین هر جا دقت می‌خواد، کار رو سپردم به خود سیستم. اطلاعات اکانت رو امن نگه می‌داره و حواسش هست قولی که توی صفحهٔ محصول دادم یادم نره.",
      role: "همه‌ش با خودمه: ایده، طراحی محصول، کدنویسی و گردوندن هر روز فروشگاه.",
      highlights: [
        {
          title: "آخرین موجودی دو بار فروخته نمی‌شه",
          body: "اگه دو نفر هم‌زمان آخرین موجودی رو بخوان، سفارش یکی ثبت می‌شه و سبد خرید اون یکی دست‌نخورده می‌مونه. موجودی و تخفیف هم یا با هم کم می‌شن یا هیچ‌کدوم.",
        },
        {
          title: "حساب پول با خود دیتابیسه",
          body: "بازپرداخت نمی‌تونه از مبلغ خرید بیشتر بشه و تا واریزش ثبت نشه، انجام‌شده حساب نمی‌شه. این رو خود PostgreSQL نگه می‌داره، حتی اگه جای دیگهٔ کد اشتباهی باشه.",
        },
        {
          title: "اطلاعات خریدار محرمانه می‌مونه",
          body: "چیزی که خریدار تحویل می‌گیره رمزنگاری‌شده ذخیره می‌شه و با کد یک‌بارمصرف باز می‌شه. هر کسی بازش کنه ثبت می‌شه، حتی خودم. مهلتش هم که تموم بشه، پاک می‌شه.",
        },
        {
          title: "هر نسخه اول تمرین می‌شه",
          body: "هر تغییر اول روی یه ماشین آزمایشی بالا میاد. اونجا عمداً یه نسخهٔ خراب هم فرستاده می‌شه تا معلوم بشه نسخهٔ سالم خودش برمی‌گرده یا نه. یه بکاپ هم بازیابی می‌شه.",
        },
      ],
      outcomes: [
        "فروشگاه روی premshop.ir بازه؛ با حساب کاربری، ثبت سفارش، تحویل، گارانتی، بازپرداخت و تمدید.",
        "همه‌چیز از یه پنل اداره می‌شه، از سفارش و پرداخت تا نظر خریدارها و گزارش.",
        "یه ربات تلگرام هم داره که مشتری رو از وضعیت سفارشش باخبر می‌کنه.",
        "با هر تغییر کد تست‌های خودکار اجرا می‌شن، خیلی‌هاشون توی مرورگر واقعی.",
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
        caption:
          "The home page. The headline says “dollar subscriptions, paid in toman”. Every screen here uses sample data, prices included.",
        captionFa: "صفحهٔ اول فروشگاه. همهٔ این تصویرها با اطلاعات و قیمت‌های نمونه گرفته شدن.",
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
        caption:
          "A delivered order. The buyer opens the account details here with a one-time code.",
        captionFa:
          "یه سفارش تحویل‌شده. خریدار همین‌جا با یه کد یک‌بارمصرف، اطلاعات خریدش رو باز می‌کنه.",
      },
      {
        type: "image",
        src: "/projects/premshop/panel.webp",
        caption:
          "The panel I run the shop from, with the orders waiting for delivery and their deadlines.",
        captionFa: "پنلی که فروشگاه رو باهاش می‌گردونم، با سفارش‌های توی صف تحویل و مهلت هر کدوم.",
      },
      {
        type: "image",
        src: "/projects/premshop/phone.webp",
        caption: "The same shop on a phone.",
        captionFa: "همون فروشگاه روی موبایل.",
      },
    ],
  },
  {
    slug: "scrapegpt",
    name: "ScrapeGPT",
    tagline: "Turns web pages into clean tables. AI suggests what to extract, you approve.",
    taglineFa:
      "صفحه‌های وب رو به جدول تمیز تبدیل می‌کنه. AI پیشنهاد می‌ده چی رو برداره، تأییدش با خودته.",
    year: 2026,
    stack: ["FastAPI", "PostgreSQL", "LiteLLM", "React", "TypeScript", "Playwright", "SQLAlchemy"],
    repo: "https://github.com/Sina-Amare/scrape-gpt",
    featured: true,
    span: "wide",
    summary:
      "Paste a link, choose the columns you want, and download the data as CSV, JSON or Excel. Whatever the AI suggests is tested on the real page first.",
    summaryFa:
      "لینک صفحه رو می‌دی، ستون‌هایی رو که می‌خوای انتخاب می‌کنی و فایل CSV یا JSON یا Excel می‌گیری. پیشنهادهای AI هم اول روی خود صفحه امتحان می‌شن.",
    problem:
      "Copying data from a website by hand is slow. The usual fix is a script that keeps an address, called a selector, for each piece of data on the page. When the site changes its layout, that script can quietly hand you an empty file. I wanted a tool that finds the selectors itself and tells me when it comes back with nothing.",
    role: "I designed and built all of it: the backend that fetches and crawls pages, the AI step, and the web app you work in.",
    highlights: [
      {
        title: "AI suggests, code checks",
        body: "The AI reads a short summary of the page and suggests a selector for each column. ScrapeGPT tries them all on the real page. If one finds nothing, it tries a simpler form when that's safe; if that fails too, the column reaches you switched off, with a warning.",
      },
      {
        title: "An empty table counts as a failure",
        body: "If the sample check finds no rows, the full run won't start. A run that ends with no rows is marked as failed, and it says why: nothing matched, every page failed, or the site blocked it. Tests check that each of these ends as a failure.",
      },
      {
        title: "After a crash, it picks up where it stopped",
        body: "A page is reserved for five minutes at a time, so one left half done goes back in line. A check every minute finds stuck runs and restarts them, up to three times. Your earlier results stay in place until a new run succeeds.",
      },
      {
        title: "It keeps links out of your own network",
        body: "A pasted link could point at your private network, an attack known as SSRF. ScrapeGPT refuses private addresses and checks every redirect and the address it really connects to. Two optional browser tools can't be checked that way, so they need a firewall.",
      },
    ],
    outcomes: [
      "More than 750 automated tests, all passing in the last recorded run.",
      "In the run pictured here, it read 96 foods from one calories.info page and kept a link to the source on every row.",
      "With the optional browser installed, it can flip a page's own switches, like Metric and Imperial, and read each version.",
      "It's open source under the MIT license, and you run it yourself with your own AI key, which is stored encrypted.",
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
      role: "همه‌ش رو خودم طراحی کردم و ساختم: بک‌اندی که صفحه‌ها رو می‌گیره و می‌خونه، بخش AI و وب‌اپی که توش کار می‌کنی.",
      highlights: [
        {
          title: "AI پیشنهاد می‌ده، کد چک می‌کنه",
          body: "مدل یه خلاصهٔ کوتاه از صفحه رو می‌خونه و برای هر ستون یه selector پیشنهاد می‌ده. برنامه همه رو روی خود صفحه امتحان می‌کنه و اگه یکی چیزی پیدا نکنه، تا جایی که بشه ساده‌ترش می‌کنه و دوباره امتحان می‌کنه. باز هم نشد، تیک اون ستون رو برمی‌داره و بهت هشدار می‌ده.",
        },
        {
          title: "جدول خالی رو نتیجه حساب نمی‌کنه",
          body: "اگه امتحان اولیه هیچ ردیفی پیدا نکنه، استخراج اصلی شروع نمی‌شه. اگه آخر کار هم ردیفی نباشه، اجرا ناموفق ثبت می‌شه و دلیلش رو می‌بینی: چیزی پیدا نشده، همهٔ صفحه‌ها خطا دادن یا سایت جلوش رو گرفته. تست‌ها چک می‌کنن که هر سه حالت ناموفق ثبت بشن.",
        },
        {
          title: "وسط کار قطع بشه، از همون‌جا ادامه می‌ده",
          body: "هر صفحه فقط پنج دقیقه رزرو می‌مونه، برای همین صفحهٔ نیمه‌کاره برمی‌گرده توی صف. هر دقیقه هم دنبال کارهای گیرکرده می‌گرده و تا سه بار دوباره راهشون می‌ندازه. نتیجهٔ قبلیت تا وقتی اجرای جدید موفق نشده، سر جاش می‌مونه.",
        },
        {
          title: "حواسش هست لینک سر از شبکهٔ خودت درنیاره",
          body: "ممکنه یه لینک به‌جای سایت، به شبکهٔ داخلی خودت اشاره کنه؛ به این حمله می‌گن SSRF. برنامه آدرس داخلی رو قبول نمی‌کنه و هر redirect و آدرسی رو که واقعاً بهش وصل می‌شه هم بررسی می‌کنه. دو تا ابزار اختیاری مرورگر این بررسی آخر رو ندارن و فایروال می‌خوان.",
        },
      ],
      outcomes: [
        "بیشتر از ۷۵۰ تست خودکار داره که توی آخرین اجرای ثبت‌شده همه‌شون پاس شدن.",
        "توی اجرایی که عکسش رو می‌بینی، ۹۶ خوراکی رو از یه صفحهٔ calories.info خونده و لینک منبع رو کنار هر ردیف نگه داشته.",
        "اگه مرورگر اختیاریش رو نصب کنی، دکمه‌های خود صفحه مثل Metric و Imperial رو هم می‌زنه و هر حالت رو جدا می‌خونه.",
        "متن‌بازه (مجوز MIT) و خودت اجراش می‌کنی، با کلید AI خودت که رمزنگاری‌شده ذخیره می‌شه.",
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
    tagline: "Your own Telegram, with an AI co-pilot beside every chat",
    taglineFa: "تلگرام خودت، با یه دستیار AI کنار هر چت",
    year: 2025,
    stack: ["Python", "Telethon", "FastAPI", "JavaScript", "Gemini", "OpenRouter", "Docker"],
    repo: "https://github.com/Sina-Amare/aigram",
    featured: true,
    span: "normal",
    summary:
      "Read and send your Telegram messages in a web app you run yourself. Ask AI for a summary, a translation or an answer; you see it first and decide what to send.",
    summaryFa:
      "پیام‌های تلگرامت رو توی وب‌اپ خودت می‌خونی و می‌فرستی. از AI خلاصه و ترجمه می‌گیری یا سؤال می‌پرسی؛ جواب اول به خودت نشون داده می‌شه و ارسالش دست توئه.",
    problem:
      "To get AI help with a Telegram chat, you usually copy the text into another app, or you give someone else's bot access to your account. I put the AI next to the chat instead, in a web app you run yourself. Your login and your AI keys stay with you.",
    role: "I built all of it in Python and plain JavaScript: the Telegram connection, the web app, the AI part and the tests.",
    highlights: [
      {
        title: "AI answers come to you first",
        body: "In the web app, an AI answer opens in a side panel and stays there until you decide what to do with it. A test runs every AI action and fails if any of them sends a message.",
      },
      {
        title: "The web app sends from one place only",
        body: "Telegram can limit an account that sends too much, so one module does all the sending, editing and deleting, and a test looks for stray send calls. Reads and writes share one speed limit. If Telegram asks for a wait, it waits or tells you how long.",
      },
      {
        title: "Live updates without extra requests",
        body: "The web app and the Telegram client run in one process and share one login. New messages and typing indicators come from the stream Telegram already sends. If the browser can't get its live link back, the page asks every six seconds instead.",
      },
      {
        title: "When a quota runs out, a backup steps in",
        body: "Free AI quotas run out quickly, so you can add up to four keys per service. When one hits its limit, Aigram tries a lighter Gemini model or the next key, and if Gemini still fails, OpenRouter answers. A line under each summary or answer names the model.",
      },
    ],
    outcomes: [
      "More than 300 automated tests run on every push.",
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
      role: "همه‌ش رو خودم با Python و جاوااسکریپت ساده ساختم: اتصال به تلگرام، وب‌اپ، بخش AI و تست‌ها.",
      highlights: [
        {
          title: "جواب AI اول به خودت می‌رسه",
          body: "توی وب‌اپ، جواب کنار چت باز می‌شه و همون‌جا می‌مونه تا خودت تصمیم بگیری باهاش چی‌کار کنی. یه تست همهٔ کارهای AI رو اجرا می‌کنه و اگه یکی‌شون پیامی بفرسته، خطا می‌ده.",
        },
        {
          title: "وب‌اپ فقط از یه مسیر پیام می‌فرسته",
          body: "تلگرام ممکنه اکانتی رو که زیاد پیام می‌فرسته محدود کنه. برای همین توی وب‌اپ فقط یه بخش از کد پیام می‌فرسته، ویرایش یا پاک می‌کنه و یه تست حواسش به بقیهٔ کد هست. بین درخواست‌ها هم فاصله می‌ندازه و اگه تلگرام بگه صبر کن، صبر می‌کنه یا می‌گه چقدر طول می‌کشه.",
        },
        {
          title: "پیام تازه بدون درخواست اضافه می‌رسه",
          body: "وب‌اپ و اتصال تلگرام توی یه برنامه و با یه لاگین کار می‌کنن. پیام تازه و «در حال نوشتن» از همون جریانی میاد که تلگرام خودش می‌فرسته. اگه اتصال زندهٔ مرورگر قطع بشه و برنگرده، صفحه هر شش ثانیه یه بار خودش سر می‌زنه.",
        },
        {
          title: "سهمیهٔ یه کلید تموم بشه، کار نمی‌خوابه",
          body: "سهمیهٔ رایگان AI کمه، برای همین هر سرویس تا چهار کلید می‌گیره. تموم که بشه، برنامه می‌ره سراغ یه مدل سبک‌تر Gemini یا کلید بعدی و اگه Gemini کلاً جواب نده، OpenRouter جاش رو می‌گیره. زیر خلاصه‌ها و جواب‌ها هم نوشته کدوم مدل جواب داده.",
        },
      ],
      outcomes: [
        "با هر push بیشتر از ۳۰۰ تست خودکار اجرا می‌شه.",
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
        src: "/projects/aigram/chat-mobile.webp",
        caption: "The same chat on a phone. The app installs from the browser.",
        captionFa: "همون چت روی گوشی؛ برنامه از مرورگر نصب می‌شه",
      },
    ],
  },
  {
    slug: "promptamp",
    name: "PromptAmp",
    tagline: "Turns rough drafts into clear prompts, right in the browser",
    taglineFa: "درخواست خامت رو همون‌جا توی مرورگر به یه prompt واضح تبدیل می‌کنه.",
    year: 2026,
    stack: ["TypeScript", "Manifest V3", "Playwright", "WXT", "Vitest"],
    repo: "https://github.com/Sina-Amare/promptamp",
    live: "https://addons.mozilla.org/firefox/addon/promptamp-ai-prompt-enhancer/",
    featured: true,
    span: "normal",
    summary:
      "A browser extension that rewrites a rough draft as a clear prompt, right where you typed it. You compare the two and choose. It works with your own API key.",
    summaryFa:
      "یه اکستنشن مرورگر که درخواست خامت رو همون‌جا که نوشتی به یه prompt واضح تبدیل می‌کنه. هر دو نسخه رو می‌بینی و خودت انتخاب می‌کنی. با کلید API خودت کار می‌کنه.",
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
        body: "You can set up several AI services in order. If one rejects your key or your quota runs out, the next one gets the draft and you are told. If a model refuses, it stops there on purpose. I didn't want a tool that asks around until some model says yes. Tests cover both.",
      },
      {
        title: "Pasted code should come back unchanged",
        body: "Drafts often mix a short request with pasted code or a log. The model is told to copy that part exactly and rewrite only the request. Before you accept, you can see every change word by word. A separate script tests the rule on real models.",
      },
      {
        title: "Your key stays away from web pages",
        body: "PromptAmp has no server, accounts or tracking. Your key is saved in your browser and sent only to its AI service. The code on web pages never touches it, and an automatic check enforces that. The extension can only reach a short list of AI services and addresses you approve.",
      },
    ],
    outcomes: [
      "Published on Firefox Add-ons, free and open source (MIT).",
      "More than 450 automated tests run on every change, over 100 of them in a real browser.",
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
          body: "می‌تونی چند سرویس AI رو به‌ترتیب اضافه کنی. اگه یکی کلیدت رو قبول نکنه یا سهمیه‌ت تموم بشه، متنت می‌ره برای بعدی و بهت هم می‌گه. ولی اگه خود مدل درخواست رو رد کنه، عمداً سراغ سرویس دیگه نمی‌ره. نمی‌خواستم ابزاری بسازم که اون‌قدر بپرسه تا یکی قبول کنه. هر دو حالت تست شده.",
        },
        {
          title: "کدی که paste کردی باید همون بمونه",
          body: "خیلی وقت‌ها کنار یه درخواست کوتاه، کد یا لاگ هم paste می‌کنی. از مدل خواستم اون بخش رو عیناً نگه داره و فقط درخواست رو بهتر بنویسه. قبل از تأیید می‌تونی کلمه‌به‌کلمه ببینی چی عوض شده. یه اسکریپت جدا هم همین رو روی مدل‌های واقعی امتحان می‌کنه.",
        },
        {
          title: "کلیدت دست صفحه‌های وب نمی‌افته",
          body: "نه سرور مرکزی داره، نه اکانت می‌خواد، نه آماری ازت جمع می‌کنه. کلیدت توی مرورگر خودت می‌مونه و فقط برای همون سرویس AI می‌ره. کدی که روی صفحه‌های وب اجرا می‌شه بهش دست نمی‌زنه و یه چک خودکار مراقب همینه. فقط هم به چند سرویس مشخص و آدرسی که خودت تأیید کنی وصل می‌شه.",
        },
      ],
      outcomes: [
        "روی Firefox Add-ons منتشر شده، هم رایگانه هم متن‌باز (MIT).",
        "با هر تغییر، بیشتر از ۴۵۰ تست خودکار اجرا می‌شه که بیشتر از ۱۰۰تاش توی مرورگر واقعیه.",
        "نسخه‌های Firefox و Chrome و Edge از یک کد ساخته می‌شن و با هر تغییر، ساخت هر سه‌تاشون هم چک می‌شه.",
      ],
      architecture: ["درخواست خام", "زدن دکمه", "سرویس AI خودت", "مقایسه", "تأیید", "درج و بررسی"],
    },
    cover: "/projects/promptamp/preserve.webp",
    media: [
      {
        type: "image",
        src: "/projects/promptamp/preserve.webp",
        caption:
          "Two example drafts with code in them, one in English and one in Persian. The request is rewritten and the code is kept.",
        captionFa:
          "دو نمونه که توشون کد هست، یکی انگلیسی و یکی فارسی. درخواست بهتر نوشته شده و کد همون مونده.",
      },
      {
        type: "image",
        src: "/projects/promptamp/languages.webp",
        caption:
          "A rough English draft and a rough Persian one. The Persian draft becomes an English prompt, and the café's name stays in Persian.",
        captionFa:
          "یه درخواست خام انگلیسی و یکی فارسی. از متن فارسی یه prompt انگلیسی دراومده و اسم کافه فارسی مونده.",
      },
    ],
  },
  {
    slug: "rubric-eval",
    name: "RubricEval",
    tagline: "Reviews code against a rubric and shows the evidence for every score",
    taglineFa: "کد رو با فهرست معیارهای خودت (rubric) بررسی می‌کنه و برای هر نمره مدرک نشون می‌ده.",
    year: 2025,
    stack: ["FastAPI", "PostgreSQL", "LiteLLM", "Next.js", "Python", "TypeScript", "SQLAlchemy"],
    repo: "https://github.com/Sina-Amare/rubric-eval",
    featured: true,
    span: "wide",
    summary:
      "A web app that reviews code against criteria you write. An AI model grades each one, its evidence is checked against the files, and fixed rules decide.",
    summaryFa:
      "یه وب‌اپ برای بررسی کد. معیارها رو تو می‌نویسی، مدل AI به هر کدوم نمره می‌ده و تصمیم آخر با قانون‌های ثابته. مدرک هر نمره هم با فایل‌های اصلی چک می‌شه.",
    problem:
      "Ask an AI model to review some code and you get an opinion. Change a few words in the question and the opinion can change too, with no way to see why. In RubricEval you first write a rubric, a list of what matters and how much. The model grades one criterion at a time, and ordinary code makes the final decision.",
    role: "I designed and built all of it: the FastAPI backend, the job queue, the grading engine and the Next.js web app.",
    highlights: [
      {
        title: "The model grades, code decides",
        body: "Some criteria are must-pass checks, and the rest have weights. The model grades them one at a time. Then a small function with no AI in it decides: accept, reject or review by hand. The same grades always give the same decision, and unit tests cover the rules.",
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
        body: "Reviews wait in a queue in the database, and a worker takes each one on a five-minute lease. If it crashes, the next worker to start after the lease ends runs the review again, and a test covers this. The live page also catches up after a dropped connection.",
      },
    ],
    outcomes: [
      "More than 75 backend tests run on every change, along with a small golden set: two sample projects with a known answer.",
      "The whole flow runs offline with a built-in test model, so you can try it without an API key.",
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
          body: "بعضی معیارها شرط لازمن و بقیه وزن دارن. مدل به هر کدوم جدا نمره می‌ده. بعد یه تابع کوچیک که هیچ AI توش نیست تصمیم می‌گیره: قبول، رد یا بازبینی دستی. نمره‌ها یکی باشن، تصمیم هم همیشه یکیه. قانون‌هاش هم تست دارن.",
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
          body: "کارها توی صفی داخل دیتابیس می‌مونن و هر worker کارش رو با مهلت پنج‌دقیقه‌ای برمی‌داره. اگه crash کنه، اولین worker که بعد از این مهلت بالا بیاد همون ارزیابی رو از اول اجرا می‌کنه و این هم تست شده. صفحهٔ زنده هم بعد از قطع و وصل شدن عقب نمی‌مونه.",
        },
      ],
      outcomes: [
        "با هر تغییر، بیشتر از ۷۵ تست بک‌اند اجرا می‌شه، همراه با یه golden set کوچیک: دو پروژهٔ نمونه که جوابشون از قبل معلومه.",
        "کل مسیر بدون اینترنت هم با یه مدل آزمایشی اجرا می‌شه، پس برای امتحان کردنش کلید API لازم نیست.",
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
          "The live view at the end of a review: five criteria graded, then the decision. A sample project, graded by the built-in test model.",
        captionFa:
          "صفحهٔ زنده، آخر یه ارزیابی: پنج معیار نمره گرفتن و تصمیم مشخص شده. پروژه نمونه‌ست و مدل آزمایشی برنامه بهش نمره داده.",
      },
      {
        type: "image",
        src: "/projects/rubric-eval/report.webp",
        caption:
          "The report for the same sample. Each grade points to a line of code, highlighted in the submitted file.",
        captionFa: "گزارش همون نمونه. هر نمره به یه خط کد می‌رسه و همون خط توی فایل پررنگ می‌شه.",
      },
      {
        type: "image",
        src: "/projects/rubric-eval/task-builder.webp",
        caption:
          "Building a rubric: one must-pass check, four weighted criteria, and the scores needed for accept or review.",
        captionFa:
          "ساخت rubric با یک شرط لازم و چهار معیار وزن‌دار. نمرهٔ لازم برای قبول یا بازبینی هم همین‌جا تعیین می‌شه.",
      },
      {
        type: "image",
        src: "/projects/rubric-eval/dashboard.webp",
        caption: "The start page, with three sample rubrics and the latest review.",
        captionFa: "صفحهٔ اول، با سه rubric نمونه و آخرین ارزیابی.",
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
    span: "normal",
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
          "A scene on a wide screen: the picture in an arch and the story beside it, one line at a time. The samples use public-domain paintings.",
        captionFa:
          "یه صحنه روی صفحهٔ بزرگ: تصویر توی قاب قوسی و داستان کنارش، خط به خط. نمونه‌ها با نقاشی‌هایی ساخته شدن که استفاده ازشون آزاده.",
      },
      {
        type: "image",
        src: "/projects/for-you/gate.webp",
        caption:
          "The sample's first screen: one question under a stained-glass window like those in old Persian houses. The right answer lights it pane by pane, and the story begins.",
        captionFa:
          "اولین صفحهٔ نمونه: یه سؤال زیر یه پنجرهٔ ارسی. جواب که درست باشه، شیشه‌های رنگیش یکی‌یکی روشن می‌شن و داستان شروع می‌شه.",
      },
      {
        type: "image",
        src: "/projects/for-you/interlude.webp",
        caption:
          "From the English sample: “Do you love me? Tick one.” When you reach for No, it runs away with a new excuse. Here it has turned into “insufficient postage”.",
        captionFa:
          "نمونهٔ انگلیسی می‌پرسه «دوستم داری؟» و دستت که سمت «نه» می‌ره، دکمه با یه بهونهٔ جدید فرار می‌کنه. اینجا می‌گه «تمبرش کمه».",
      },
      {
        type: "image",
        src: "/projects/for-you/gallery.webp",
        caption:
          "The shared wall after the film, here with the sample paintings. Both people can keep adding photos, each with a short caption.",
        captionFa:
          "دیوار عکس مشترک بعد از فیلم، اینجا با نقاشی‌های نمونه. هر دو نفر می‌تونن عکس اضافه کنن و زیرش یه خط بنویسن.",
      },
      {
        type: "image",
        src: "/projects/for-you/scene-fa.webp",
        caption:
          "The Persian sample, with miniature paintings. It was written in Persian from the start, and the whole layout runs right to left.",
        captionFa:
          "نمونهٔ فارسی با نقاشی‌های مینیاتور. متنش از اول به فارسی نوشته شده و کل چیدمانش راست‌به‌چپه.",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
