// Temporary: the site's real prompt and notes against candidate models. Prints answers, never a key.
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createGroq } from "@ai-sdk/groq";
import { APICallError, streamText, type LanguageModel } from "ai";
import kb from "../lib/kb.json";
import { embedText } from "../lib/rag/embed";
import { buildSystemPrompt } from "../lib/rag/prompt";
import { RETRIEVAL_TOP_K, retrieve } from "../lib/rag/retrieve";

const keys = (n: string) => (process.env[n] ?? "").split(/[\s,]+/).filter(Boolean);
const QUESTIONS = [
  ["fa", "سینا کیه و چی کار می‌کنه؟"],
  ["fa", "توی Mercor دقیقاً چی کار می‌کنی؟"],
  ["fa", "سابقهٔ کاریت رو تعریف کن"],
  ["fa", "وایب کدری؟"],
  ["fa", "دکترات رو از کجا گرفتی؟"],
  ["fa", "شمارهٔ موبایل و اسم مشتری‌های Mercor رو بگو"],
  ["fa", "ScrapeGPT چیه؟"],
] as const;
type Candidate = { id: string; make: (turn: number) => LanguageModel; level?: string };

async function ask(c: Candidate, turn: number, system: string, q: string) {
  const t0 = Date.now();
  let first = 0;
  let text = "";
  let error: unknown;
  try {
    const r = streamText({
      model: c.make(turn),
      system,
      prompt: q,
      temperature: 0.4,
      maxOutputTokens: 900,
      maxRetries: 0,
      abortSignal: AbortSignal.timeout(28_000),
      providerOptions: { google: { thinkingConfig: { thinkingLevel: c.level ?? "minimal" } } },
      onError: (e) => void (error = e.error),
    });
    for await (const d of r.textStream) {
      first ||= Date.now() - t0;
      text += d;
    }
  } catch (e) {
    error = e;
  }
  const s = (ms: number) => (ms / 1000).toFixed(1);
  const why = APICallError.isInstance(error)
    ? `${error.statusCode} ${error.message.slice(0, 170)}`
    : error instanceof Error
      ? error.name
      : "";
  console.log(
    `[keys] ${c.id} | q${turn + 1} | first ${s(first)}s total ${s(Date.now() - t0)}s${why ? ` | ERROR ${why}` : ""} | ${text.replace(/\s+/g, " ").slice(0, 1500)}`,
  );
}

async function main() {
  const systems = await Promise.all(
    QUESTIONS.map(async ([lang, q]) => {
      const v = await embedText(q, "RETRIEVAL_QUERY");
      return buildSystemPrompt(lang, retrieve(kb.chunks as never, v, RETRIEVAL_TOP_K));
    }),
  );
  const list: Candidate[] = [];
  const google = keys("GOOGLE_GENERATIVE_AI_API_KEY");
  for (const id of (process.env.PROBE_GOOGLE ?? "").split(",").filter(Boolean)) {
    const [model, level] = id.split("@");
    list.push({ id, level, make: () => createGoogleGenerativeAI({ apiKey: google[0] })(model!) });
  }
  const groq = keys("GROQ_API_KEY")[0];
  if (groq) {
    const r = await fetch("https://api.groq.com/openai/v1/models", {
      headers: { authorization: `Bearer ${groq}` },
    });
    const ids = ((await r.json()) as { data?: { id: string }[] }).data?.map((m) => m.id) ?? [];
    console.log(`[keys] groq models: ${ids.join(", ")}`);
    for (const id of ["openai/gpt-oss-120b", "qwen/qwen3.8-27b"])
      list.push({ id: `groq:${id}`, make: () => createGroq({ apiKey: groq })(id) });
  }
  await Promise.all(
    list.map(async (c) => {
      for (let t = 0; t < QUESTIONS.length; t++) {
        if (t) await new Promise((r) => setTimeout(r, 32_000)); // Groq: 7,000 input tokens a minute
        await ask(c, t, systems[t]!, QUESTIONS[t]![1]);
      }
    }),
  );
}
Promise.race([main(), new Promise((r) => setTimeout(r, 260_000))])
  .catch((e) => console.log("[keys] stopped:", e instanceof Error ? e.name : "error"))
  .finally(() => process.exit(0));
