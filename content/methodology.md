# How Sina works

## How Sina works with AI agents
Sina builds software with AI coding agents. The tools he uses are Claude Code, Codex, Cursor and Antigravity. They do much of the building, inside a process he runs. Agents are fast, and they can be wrong with complete confidence, so he puts his trust in the process around them: a clear brief, an independent review, and proof before anything ships. A change is written down, approved and tested, and anything beyond a small edit is then read by a second agent that did not build it. Sina decides what gets built and answers for the result. The public summary of the process is at github.com/Sina-Amare/Sina-Amare/blob/main/WORKFLOW.md. The full version, with the scripts that enforce it, is private.

## Sina's five rules for building with AI agents
1. I decide, agents build. Sina chooses what gets built, in what order, and when it is done.
2. No builder signs off its own code. A second agent that had no part in the build reads the change and tries to break it.
3. Done means proven. Automated tests and checks have to pass on the exact version that ships.
4. Risky changes wait for me. Anything that touches money, sign-in or other people's data waits until Sina has read the review.
5. Mistakes become rules. When something really goes wrong, the lesson becomes a rule, and an automatic check wherever it can.

## Who reviews the code that AI agents write
Four roles keep the building and the checking apart. Sina decides what gets built, in what order, and when it is done. The builder agent writes the brief, then the tests, then the code. The reviewer is a fresh agent with no part in the build: it reads the brief before Sina says go, then checks the change against it and tries to break it. The overseer is a third agent, called in when the stakes are high or when builder and reviewer still disagree, and Sina can overrule it. A change that touches money, sign-in or personal data also waits until Sina has read the review himself.

## The path of one change, from brief to release
1. Brief: before any code, the agent explains the change in plain language: the goal, what it touches, the risks, the tests it will write first, and how to know it is done.
2. Go: Sina says go, in words. Silence does not count.
3. Build: the tests come first and have to fail for the right reason, then the code, on its own branch.
4. Checks: formatting, types, tests, security and a production build run on the exact commit.
5. Review: the findings come back as one numbered list, each with where it breaks, how to trigger it, what it costs and the smallest fix.
6. Fix: show the failure first, then the same check passing.
7. Ship: green checks and a clear review merge the change.
8. Close: a report says what changed, what proves it and what is still open.

## When Sina uses AI coding agents
AI coding agents are one of Sina's skills, not a separate kind of project. He uses Claude Code, Codex, Cursor or Antigravity wherever they help, at work and in his own projects, and matches the care to the risk: a wording change gets a quick read, a payment flow gets the deep review. Whatever wrote the code, the design, the decisions and the result are his.

## Lessons that became rules in Sina's process
Sina adds a rule only after something has really gone wrong. Green tests are not a working system: email, payments and the interface are proven only in real use. Prove the check: a test that should catch a bug has to fail when the bug is put back. Look at it: anything visible is checked at phone and desktop width, with real content. A backup is a restore you have done. An agent remembers nothing, so plans, decisions and open questions live in files that every agent reads. One step at a time, because a long stretch without supervision multiplies its own mistakes.

## How Sina starts a new project
Sina starts with the problem, not the tools. He writes down what it is for, who will use it and what can go wrong, and looks at how others have solved it. Then he picks the tech stack from what the project really needs, plans the data and the main parts, and builds a small first version that works from end to end. After that it grows in small steps, each one tested before the next. When something breaks he looks for the root cause instead of patching the symptom, and he keeps things simple.

## Turnaround and availability
Sina usually replies to messages within about a day. He has time for new backend and AI projects and roles. He works remotely from Tehran (UTC+3:30) and has worked remotely before, at Arnikup and through Mercor.

## سینا با ایجنت‌های AI چطور کار می‌کنه
سینا تصمیم می‌گیره و ایجنت‌های AI می‌سازن؛ مسئولیت نتیجه هم با خودشه. هر کار با یه توضیح کوتاه و نوشته‌شده شروع می‌شه و تا سینا تأییدش نکنه، کدی نوشته نمی‌شه. بعد یه ایجنت روی یه شاخهٔ جدا اول تست‌ها رو می‌نویسه و بعد کد رو. یه ایجنت دیگه که تو ساختنش نقشی نداشته، کار رو می‌خونه و سعی می‌کنه ایرادش رو پیدا کنه. چک‌های خودکار هم روی همون نسخه اجرا می‌شن. اگه پای پول، ورود یا اطلاعات شخصی وسط باشه، کار می‌مونه تا خود سینا نتیجهٔ بررسی رو بخونه. پنج تا قاعده داره: من تصمیم می‌گیرم، ایجنت‌ها می‌سازن. هیچ سازنده‌ای کار خودش رو تأیید نمی‌کنه. «تموم شد» یعنی ثابت شده. تغییرهای پرریسک منتظر من می‌مونن. هر اشتباه یه قاعده می‌شه. این ابزارها رو هر جا به کار بیان استفاده می‌کنه، چه سر کار چه توی پروژه‌های خودش.
