# Business Intelligence Agents

## Purpose and value

Business Intelligence Agents is one of two workplace agent systems Sina designed and built end to end, in 2025 (the codebase is private, and he doesn't name the company). It analyzes the data of every department against predefined business criteria, such as KPIs, targets and ratios, and reports what changed, what deserves attention and what to do next. It is a multi-agent system: specialist agents for people operations, finance and campaigns write Persian reports with concrete recommendations. Department data and past reports lived in different tools, and managers needed more than fresh numbers: what changed and why, and for their corrections to carry into the next report. The system ran daily, weekly, and monthly analyses unattended and published the reports to shared spreadsheets in right-to-left Persian. No quantified business impact is claimed.

## Workflow and engineering decisions

The pipeline: fetch each department's data via MCP, measure it against the business criteria, specialist agents, Persian report, manager review, feedback memory. Sina built an MCP server that exposes department data, report history, and saved manager feedback as tools, used LangGraph to orchestrate the specialist agents, and deployed the scheduler in Docker.

The Business Intelligence Agents judge each department by criteria that are set before the analysis runs. The people-operations agent evaluates each team against the KPIs that team defined for itself. The campaign agent compares cost per view with its target and suggests where to move budget. The finance agent works with more than 20 financial ratios and period-over-period changes, ignores bank fees and small charges through a materiality filter, flags unusual individual transactions, and separates fixed from variable costs. The reports stay reliable because code does all of the arithmetic before the LLM sees anything, so the model only explains the numbers and never calculates them.

Manager corrections are stored as explicit review notes and retrieved on the next run, so each report builds on the feedback given to the last one. Learning from feedback here means retrieving those notes, not retraining a model, and the manager keeps the final say.

## ایجنت‌های تحلیل و گزارش‌گیری چی کار می‌کنن و چه مشکلی رو حل کردن

«ایجنت‌های تحلیل و گزارش‌گیری» یکی از دو ایجنت کاریه که سینا سال ۲۰۲۵ خودش ساخته (کدش خصوصیه و اسم شرکت رو نمی‌گه). داده‌های همهٔ واحدها رو با معیارهای از پیش تعیین‌شدهٔ کسب‌وکار، مثل KPIها، هدف‌ها و نسبت‌ها، می‌سنجه و می‌گه چی عوض شده، کجا نیاز به توجه داره و قدم بعدی چیه. ایجنت‌های تخصصی منابع انسانی، مالی و کمپین‌ها گزارش فارسی با پیشنهادهای مشخص می‌نویسن. داده‌ها و گزارش‌های قبلی توی چند ابزار پخش بود و عدد تازه به‌تنهایی به کار مدیرها نمی‌اومد. سیستم تحلیل‌های روزانه، هفتگی و ماهانه رو خودکار اجرا می‌کرد و گزارش‌ها رو توی شیت‌های مشترک منتشر می‌کرد.

سینا خودش یه MCP server ساخته که داده‌ها، گزارش‌های قبلی و بازخوردهای مدیر رو به‌شکل tool در اختیار ایجنت‌ها می‌ذاره، و با LangGraph کارشون رو هماهنگ می‌کنه. معیارهای هر واحد قبل از تحلیل مشخصه: ایجنت منابع انسانی هر تیم رو با KPIهای خود اون تیم می‌سنجه و ایجنت کمپین هزینهٔ هر بازدید رو با هدفش مقایسه می‌کنه و برای جابه‌جایی بودجه پیشنهاد می‌ده. ایجنت مالی با بیش از ۲۰ نسبت مالی و تغییر نسبت به دورهٔ قبل کار می‌کنه، کارمزد بانکی و تراکنش‌های کوچیک رو کنار می‌ذاره، تراکنش‌های غیرعادی رو علامت می‌زنه و هزینه‌ها رو به ثابت و متغیر تفکیک می‌کنه. همهٔ حساب‌ها رو کد انجام می‌ده و LLM فقط توضیحشون می‌ده. اصلاح‌های مدیر به‌شکل یادداشت ذخیره می‌شن و اجرای بعدی اون‌ها رو می‌خونه؛ «یاد گرفتن» اینجا یعنی استفاده از همین یادداشت‌ها، نه آموزش دوبارهٔ مدل، و حرف آخر با خود مدیره.
