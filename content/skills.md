# Skills in depth

## LLM application engineering
Sina builds LLM-powered applications end to end. That includes putting several model providers behind a single interface, with automatic failover between providers and models and API-key rotation, so a system keeps working when one provider rate-limits or a key runs out. He works with RAG (retrieval-augmented generation), which grounds a model's answers in a curated knowledge base so they stay accurate, with LangGraph for multi-step AI agents, with MCP servers that give agents tools and data (he built one for the Business Intelligence Agents), and with prompt design and token budgeting: fitting a large input into a model's limited context window by selecting the parts that matter.

## LLM evaluation and adversarial testing
Sina doesn't just build on language models, he also evaluates them. Since April 2026 he has done AI training and evaluation through Mercor, remotely and on contract. He tests leading AI models with challenging questions that show where they make mistakes, for example in web research (does the model find and use a real source, or answer from memory?) and in complex reasoning (one wrong step in the middle spoils the final answer), and he writes the reference answers and grading criteria used to score them. The same thinking goes into what he builds: in RubricEval the model grades each criterion and plain code makes the final decision, and this site's assistant refuses out-of-scope questions instead of guessing. He treats a model's output as something to check first.

## Multi-provider failover and API-key rotation
A recurring theme in Sina's work is keeping AI systems up. Providers go down or rate-limit, and keys hit their quotas. Sina designs systems that rotate API keys and fail over across providers and models on their own, so the system keeps answering without a manual restart. He used this pattern at Dekamond, in Aigram and in this site's assistant.

## Resilient backend services
Sina builds backend services that keep working when something goes wrong: asynchronous APIs, retries, and graceful degradation under rate limits. In ScrapeGPT and RubricEval, a long job that is interrupted is noticed and picked up again instead of being lost. In PremShop, the checkout does everything in one database transaction, so two buyers can never both get the last item, and scheduled jobs look after delivery times, refunds and reminders.

## Web data extraction
Sina has built web data-extraction systems, both at Dekamond and in ScrapeGPT, his main project in this area. ScrapeGPT loads pages in a real browser when it has to, fetches them safely (a malicious URL can't make the server reach internal or cloud-metadata addresses), stays inside the scope the user sets, and scores how complete each extracted field is. It does not solve CAPTCHAs itself.

## Security and privacy
Security is a default for Sina. He uses encryption for anything private: PremShop encrypts customers' account details before they reach the database and records every time one is opened, and ScrapeGPT and RubricEval store users' provider keys encrypted. He also uses one-time codes and JWT for sign-in, keeps secrets out of logs, and writes tests for who may see and do what.

## Core technologies
Backend: Python, Django, Django REST Framework, FastAPI, PostgreSQL, SQL, Redis, Celery, Huey, SQLAlchemy and Alembic. AI: RAG, LangGraph, MCP, LiteLLM, OpenRouter, Google AI, LLM evaluation and prompt design. Frontend: TypeScript, React, Next.js and Tailwind CSS. Testing and delivery: pytest, Playwright, Docker, Linux, Git and GitHub Actions.

## Testing and teamwork
Sina writes tests as part of shipping, with pytest, Playwright, Vitest and Postman. PremShop runs more than 6,000 automated tests for every code change, more than 1,000 of them in a real browser, and PromptAmp has more than 450. In teams he has worked with GitLab and Trello: at Arnikup he was one of two backend developers in a team of five.
