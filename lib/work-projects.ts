import { BarChart3, Search, type LucideIcon } from "lucide-react";
import type { Project } from "@/lib/projects";

/** Public, anonymized account of a private workplace project: the same deep
 *  content as a case study, plus the card fields. */
export type WorkProjectCopy = Project["fa"] & {
  name: string;
  tagline: string;
  summary: string;
};

export type WorkProject = {
  id: string;
  year: number;
  icon: LucideIcon;
  stack: string[];
  en: WorkProjectCopy;
  fa: WorkProjectCopy;
};

export const workProjects: WorkProject[] = [
  {
    id: "business-intelligence-agents",
    year: 2025,
    icon: BarChart3,
    stack: ["Python", "LangGraph", "MCP", "LLM", "Docker"],
    en: {
      name: "Business Intelligence Agents",
      tagline: "AI agents that review every department and tell managers what to do next",
      summary:
        "These agents analyze every department against criteria the business has already set, then write each manager a report in Persian: what changed, what needs attention and what to do next. They get their data through an MCP server I built.",
      problem:
        "Department data and past reports lived in different tools, and managers needed more than fresh numbers. They wanted to know what had changed, why, and what to do about it. They also wanted their corrections to carry into the next report instead of getting lost.",
      role: "I designed the system and built it end to end: a server that hands the agents their data through MCP (a standard way to connect AI to tools), the LangGraph workflow, the calculations, the Persian prompts and the scheduled Docker job.",
      highlights: [
        {
          title: "The business sets the criteria",
          body: "Each department is measured against targets the company defined in advance. The people-operations agent uses each team's own KPIs, and the campaign agent compares cost per view with its target.",
        },
        {
          title: "Code does the arithmetic",
          body: "More than 20 financial ratios, and the change since the last period, are calculated in code. The model's job is to explain what they mean and what to do about them.",
        },
        {
          title: "The finance report skips the noise",
          body: "Bank fees and small charges are left out, unusual transactions are flagged one by one, and costs are split into fixed and variable. That keeps the report on what really affects the business.",
        },
        {
          title: "A memory the manager can read",
          body: "A manager's corrections are saved as plain notes and read again on the next run. It's clear what the agents remember, and the manager has the final say.",
        },
      ],
      outcomes: [
        "Daily, weekly and monthly reports ran on a schedule, with nobody putting them together by hand.",
        "Reports went to the team's shared spreadsheets in right-to-left Persian.",
        "Each report used the feedback given on the last one.",
      ],
      architecture: [
        "Fetch data with MCP",
        "Measure against criteria",
        "Specialist agents",
        "Persian report",
        "Manager review",
        "Feedback notes",
      ],
    },
    fa: {
      name: "ایجنت‌های تحلیل و گزارش‌گیری",
      tagline: "ایجنت‌هایی که همهٔ دپارتمان‌ها رو تحلیل می‌کنن و به مدیر می‌گن قدم بعدی چیه",
      summary:
        "چند تا ایجنت، داده‌های همهٔ دپارتمان‌ها رو با معیارهایی که خود کسب‌وکار از قبل تعیین کرده می‌سنجن و برای مدیر گزارش می‌نویسن: چی عوض شده، کجا باید دقت کرد و قدم بعدی چیه. داده‌ها رو هم از یه MCP server می‌گیرن که خودم ساختم.",
      problem:
        "داده‌ها و گزارش‌های قبلی هر واحد توی چند ابزار مختلف پخش بود و عدد تازه به‌تنهایی به کار مدیرها نمی‌اومد. می‌خواستن بدونن چی عوض شده، چرا، و قدم بعدی چیه. اصلاحی هم که روی یه گزارش می‌گفتن باید توی گزارش بعدی حساب می‌شد و گم نمی‌شد.",
      role: "سیستم رو خودم طراحی کردم و ساختم: سروری که داده‌ها رو با MCP (یه استاندارد برای وصل کردن AI به ابزارها) به ایجنت‌ها می‌ده، workflow با LangGraph، محاسبه‌ها، promptهای فارسی و اجرای زمان‌بندی‌شده با Docker.",
      highlights: [
        {
          title: "معیار رو خود کسب‌وکار تعیین کرده",
          body: "هر دپارتمان با هدف‌هایی سنجیده می‌شه که شرکت از قبل گذاشته. ایجنت منابع انسانی KPIهای خود هر تیم رو ملاک می‌ذاره و ایجنت کمپین هزینهٔ هر بازدید رو با هدفش مقایسه می‌کنه.",
        },
        {
          title: "حساب‌وکتاب با کده",
          body: "بیشتر از ۲۰ نسبت مالی و تفاوتشون با دورهٔ قبل رو کد حساب می‌کنه. کار مدل اینه که بگه این عددها یعنی چی و باید چی‌کار کرد.",
        },
        {
          title: "تراکنش‌های مهم، نه همهٔ تراکنش‌ها",
          body: "کارمزد بانکی و هزینه‌های جزئی کنار گذاشته می‌شن، تراکنش‌های غیرعادی تک‌به‌تک علامت می‌خورن و هزینه‌ها به ثابت و متغیر تقسیم می‌شن. گزارش مالی دربارهٔ چیزی حرف می‌زنه که واقعاً روی کسب‌وکار اثر داره.",
        },
        {
          title: "حافظه‌ای که مدیر می‌تونه بخونه",
          body: "اصلاح‌های مدیر یادداشت می‌شن و دفعهٔ بعد ایجنت‌ها اول همون‌ها رو می‌خونن. معلومه چی یادشون مونده و حرف آخر هم با خود مدیره.",
        },
      ],
      outcomes: [
        "گزارش‌های روزانه، هفتگی و ماهانه طبق زمان‌بندی ساخته می‌شدن و لازم نبود کسی دستی جمعشون کنه.",
        "گزارش‌ها فارسی و راست‌چین توی شیت‌های مشترک تیم منتشر می‌شدن.",
        "هر گزارش از بازخوردی که روی گزارش قبلی داده شده بود استفاده می‌کرد.",
      ],
      architecture: [
        "گرفتن داده با MCP",
        "سنجش با معیارها",
        "ایجنت‌های تخصصی",
        "گزارش فارسی",
        "بازبینی مدیر",
        "یادداشت بازخورد",
      ],
    },
  },
  {
    id: "social-research-agent",
    year: 2025,
    icon: Search,
    stack: ["Python", "LangGraph", "LLM", "Docker"],
    en: {
      name: "Social Research Agent",
      tagline: "An AI agent that follows a team's topics on X and reports back every day",
      summary:
        "Every day it searches X for the topics, people and communities a team cares about, filters out the noise, and writes a short brief with a link to every source. It can also research a specific question on demand.",
      problem:
        "A team had to keep up with several fast-moving subjects on X (Twitter), across topic categories, specific people, communities and trends. That meant running the same searches by hand every day, reading a lot of noise and still missing posts that mattered. Focused questions, such as what a group of accounts was saying about a topic, took even longer.",
      role: "I designed and built it end to end: the workflow in LangGraph (a library for multi-step AI agents), the code that collects and filters posts, the prompts, and the scheduled Docker job that produces the daily brief.",
      highlights: [
        {
          title: "Code checks facts, the model judges",
          body: "Fixed rules decide whether a post is new, in the right language and not a repeat. The model gets only the two questions it is good at: is this worth a person's attention, and which topic does it belong to?",
        },
        {
          title: "The same finding appears once",
          body: "Links that were already sent are skipped, and a thread counts as one item. A post found through both a topic search and an account search shows up in the brief once.",
        },
        {
          title: "Every result can be checked",
          body: "Each result has a summary of up to 200 characters, two or three sentences on why it matters, and the original text with its link. The reader can check the source before acting on it.",
        },
        {
          title: "Tests run without the network",
          body: "The data sources sit behind a small interface with a stand-in version (a mock), so tests run the whole pipeline offline. Retries and a cache keep a short API failure from breaking the daily run.",
        },
      ],
      outcomes: [
        "A daily brief with source links took the place of repeated manual searches.",
        "Questions about a topic, a set of accounts or their followers could be answered on demand.",
        "Every finding was one click from the original post, so the team could check it before acting.",
      ],
      architecture: [
        "Set the scope",
        "Collect posts",
        "Rule-based filter",
        "Model judges relevance",
        "Summarize",
        "Send with source links",
      ],
    },
    fa: {
      name: "ایجنت رصد شبکه‌های اجتماعی",
      tagline: "ایجنتی که موضوع‌های مهم تیم رو توی X دنبال می‌کنه و هر روز گزارش می‌ده",
      summary:
        "هر روز موضوع‌ها، آدم‌ها و کامیونیتی‌هایی رو که برای تیم مهمن توی X می‌گرده، پست‌های بی‌ربط رو کنار می‌ذاره و یه گزارش کوتاه با لینک منبع می‌نویسه. سؤال مشخصی هم باشه، همون موقع دنبال جوابش می‌گرده.",
      problem:
        "تیم چند موضوع داغ رو توی X (توییتر) دنبال می‌کرد: دسته‌های موضوعی، آدم‌های مشخص، کامیونیتی‌ها و ترندها. برای عقب نموندن باید هر روز همون جست‌وجوها رو دستی تکرار می‌کرد، از بین کلی پست بی‌ربط رد می‌شد و باز هم ممکن بود پست مهمی از قلم بیفته. سؤال‌های مشخص، مثلاً اینکه چند تا حساب دربارهٔ یه موضوع چی می‌گن، از این هم وقت‌گیرتر بود.",
      role: "از طراحی تا اجرا با خودم بود: workflow با LangGraph (کتابخونه‌ای برای ایجنت‌های چندمرحله‌ای)، جمع‌آوری و فیلتر پست‌ها، promptها و اجرای زمان‌بندی‌شده با Docker که گزارش هر روز رو می‌سازه.",
      highlights: [
        {
          title: "واقعیت با کد، قضاوت با مدل",
          body: "تازه بودن، زبان و تکراری نبودن هر پست رو قانون‌های ثابت چک می‌کنن. از مدل فقط چیزی رو می‌پرسم که واقعاً کارشه: این پست ارزش وقت گذاشتن داره یا نه، و موضوعش چیه.",
        },
        {
          title: "هیچ پستی دو بار نمیاد",
          body: "لینک‌هایی که قبلاً فرستاده شدن کنار می‌رن و هر رشته‌توییت یک مورد حساب می‌شه. پستی که هم از جست‌وجوی موضوع پیدا بشه هم از جست‌وجوی حساب‌ها، فقط یک بار توی گزارش میاد.",
        },
        {
          title: "هر نتیجه با منبعش",
          body: "هر نتیجه یه خلاصهٔ حداکثر ۲۰۰ کاراکتری داره، دو سه جمله دربارهٔ اینکه چرا مهمه، و متن اصلی با لینکش. خواننده قبل از هر تصمیمی می‌تونه منبع رو ببینه.",
        },
        {
          title: "کل مسیر بدون شبکه تست می‌شه",
          body: "منبع‌های داده پشت یه interface کوچیک هستن که نسخهٔ آزمایشی (mock) هم داره. برای همین تست‌ها کل مسیر رو بدون شبکه اجرا می‌کنن. تلاش دوباره و cache هم نمی‌ذارن یه خطای موقت API اجرای اون روز رو خراب کنه.",
        },
      ],
      outcomes: [
        "یه گزارش روزانه با لینک منبع، جای جست‌وجوهای دستی و تکراری رو گرفت.",
        "سؤال‌های مشخص دربارهٔ یه موضوع، چند تا حساب یا فالوئرهاشون هر وقت لازم بود جواب داده می‌شد.",
        "هر نتیجه فقط یه کلیک با پست اصلی فاصله داشت و تیم قبل از هر کاری می‌تونست خود پست رو ببینه.",
      ],
      architecture: [
        "تعیین محدوده",
        "جمع‌آوری پست‌ها",
        "فیلتر با قانون ثابت",
        "سنجش با مدل",
        "خلاصه",
        "ارسال با لینک منبع",
      ],
    },
  },
];
