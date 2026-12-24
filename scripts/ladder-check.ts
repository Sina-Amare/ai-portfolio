// Temporary: the site's real prompt and notes against candidate models. Prints answers, never a key.
import { APICallError, streamText, type LanguageModel } from "ai";
import kb from "../lib/kb.json";
import { embedText } from "../lib/rag/embed";
import { chatLadder } from "../lib/rag/providers";
import { buildSystemPrompt } from "../lib/rag/prompt";
import { RETRIEVAL_TOP_K, retrieve } from "../lib/rag/retrieve";

const QUESTIONS = [
  ["fa", "سینا کیه و الان چی کار می‌کنه؟"],
  ["fa", "شاغلی یا درس می‌خونی؟"],
  ["en", "What is Sina working on right now?"],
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
  // One rung per model, in the ladder's own order.
  const list: Candidate[] = chatLadder("fa")
    .filter((p, i, all) => all.findIndex((x) => x.label === p.label) === i)
    .map((p) => ({ id: p.id, make: () => p.model }));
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
