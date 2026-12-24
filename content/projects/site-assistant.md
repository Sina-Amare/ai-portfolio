# Site Assistant

## What Site Assistant is
Site Assistant is the chat on Sina's portfolio, sinaamareh.ir, and one of his own projects (repo github.com/Sina-Amare/ai-portfolio). A visitor asks about his work in English or Persian and gets an answer built from Sina's own notes, with the names of those notes listed under it. Sina designed and built all of it: the notes, the search, the switching between AI services, the tests, and the bilingual site around it. It is live on the site, in both languages.

## Why Sina built Site Assistant
A recruiter often has a few minutes and one specific question that a résumé doesn't answer. A chat can help, as long as it doesn't make things up about him. That made two things matter most: staying with the notes even when a guess would sound better, and still answering when a free AI plan runs out for the day. The project also shows in the open how Sina builds an AI product, with limits, tests and a plan for failure.

## Decisions behind Site Assistant
The line between "close enough to answer" and "not in the notes" was measured. Sina scored more than 100 questions about his work against a set of off-topic ones and put the line in the gap between the two groups. The gap is small, so he measures again whenever the notes change. An outage changed the design too: in September 2026 a day of his own testing used up the daily quota of the service that matches questions to notes, and the live chat could not answer until it reset. Since then it falls back to plain keyword search over the same notes. Only the answers to the suggested questions are ever shown again to someone else, so nothing one visitor types can change what another visitor reads.

## Site Assistant tech stack
Next.js, React, TypeScript and Tailwind CSS for the site, with the Vercel AI SDK streaming the answers. Search uses Gemini embeddings, with BM25 keyword search as the backup. The models come from Groq, Google Gemini and OpenRouter, Upstash Redis keeps the daily count, and Vercel hosts it, all on free plans. Vitest and Playwright check it, and a failing unit check stops the deploy.

## What Site Assistant can't do
Site Assistant only knows what is in Sina's notes. An AI model writes the answers, so it can still word something wrongly, and for anything important it is better to email him. When the main search is down, the keyword backup misses some Persian questions that name no project or tool. The whole site shares one daily limit: on a very busy day the chat says so and asks the visitor to come back tomorrow or send an email.
