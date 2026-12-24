import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createGroq } from "@ai-sdk/groq";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import type { LanguageModel } from "ai";
import type { Lang } from "@/lib/i18n";

export type ChatProvider = { id: string; label: string; model: LanguageModel };

/** Each provider key env var may hold ONE key or several, comma/space separated. */
function parseKeys(name: string): string[] {
  return (process.env[name] ?? "")
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

type Via = "groq" | "google" | "openrouter";

// One client per key, created once at module load.
const clients: Record<Via, ((id: string) => LanguageModel)[]> = {
  groq: parseKeys("GROQ_API_KEY").map((apiKey) => createGroq({ apiKey })),
  google: parseKeys("GOOGLE_GENERATIVE_AI_API_KEY").map((apiKey) =>
    createGoogleGenerativeAI({ apiKey }),
  ),
  openrouter: parseKeys("OPENROUTER_API_KEY").map((apiKey) => {
    const openrouter = createOpenRouter({ apiKey });
    return (id) => openrouter.chat(id, { reasoning: { effort: "none" } });
  }),
};
const ID_PREFIX: Record<Via, string> = { groq: "groq:", google: "", openrouter: "or:" };

// The chatbot describes this ladder to visitors: update content/chatbot.md when it changes.
// Every model below answered the real prompt with the site's own free keys on 2026-12-24.
type Model = { via: Via; id: string; label: string };
const GPT_OSS: Model = {
  via: "groq",
  id: "openai/gpt-oss-120b",
  label: "GPT-OSS 120B · Groq",
};
const QWEN: Model = { via: "groq", id: "qwen/qwen3.8-27b", label: "Qwen3.8 27B · Groq" };
const GEMINI_31: Model = {
  via: "google",
  id: "gemini-3.1-flash-lite",
  label: "Gemini 3.1 Flash-Lite",
};
const GEMINI_35: Model = {
  via: "google",
  id: "gemini-3.5-flash-lite",
  label: "Gemini 3.5 Flash-Lite",
};
const GEMINI_36: Model = { via: "google", id: "gemini-3.6-flash", label: "Gemini 3.6 Flash" };
// Nvidia took the free Nemotron 3 Ultra down (404 on every key, 2026-12-24). The other free
// OpenRouter models (Particle 1, Gemma 4, GLM 5.3, Intellect 4) were rate-limited upstream.
const NEMOTRON: Model = {
  via: "openrouter",
  id: "nvidia/nemotron-3.5-super-vl:free",
  label: "Nemotron 3.5 Super · OpenRouter",
};

/**
 * English opens on Groq, the fastest first token (0.2 s). Persian opens on Gemini 3.1, the
 * most natural Persian, then alternates providers, so one provider's bad hour costs one step:
 * Qwen answers in clean Persian in about a second, but its free limit is ~2 questions a minute.
 * GPT-OSS sits behind them because it misreads colloquial Persian («وایب کدری؟» became "web
 * code"), and Gemini 3.6 Flash near the end because it was overloaded most of that day.
 */
const LADDER: Record<Lang, Model[]> = {
  en: [GPT_OSS, QWEN, GEMINI_31, GEMINI_35, GEMINI_36, NEMOTRON],
  fa: [GEMINI_31, QWEN, GEMINI_35, GPT_OSS, GEMINI_36, NEMOTRON],
};

// Round-robin offset so load spreads across keys instead of always hammering the
// first one — it raises the effective per-minute ceiling, and the failover loop
// in the route then covers a key that's fully exhausted for the day.
let rr = 0;
/**
 * Rotated [item, original index] pairs. The original index goes into the rung id,
 * so an id names the same key on every request (the route's 429 cooldown relies on it).
 */
function rotate<T>(arr: T[], by: number): [T, number][] {
  return arr.map((_, i) => {
    const k = (i + by) % arr.length;
    return [arr[k]!, k];
  });
}

/**
 * Ordered failover ladder (the multi-provider + multi-key resilience pattern
 * from Sina's CV). Each model is tried across every configured key before
 * falling to the next; total capacity ≈ the sum of all keys.
 */
export function chatLadder(lang: Lang = "en"): ChatProvider[] {
  const by = rr++;
  return LADDER[lang].flatMap(({ via, id, label }) =>
    rotate(clients[via], by).map(([client, k]) => ({
      id: `${ID_PREFIX[via]}${id}#${k}`,
      label,
      model: client(id),
    })),
  );
}
