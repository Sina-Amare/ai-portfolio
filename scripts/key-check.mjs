// Temporary: asks every configured key for one tiny answer and prints only the outcome, never a key.
import { createHash } from "node:crypto";
const keys = (n) => (process.env[n] ?? "").split(/[\s,]+/).filter(Boolean);
const tag = (k) => createHash("sha256").update(k).digest("hex").slice(0, 6);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function call(url, init, read) {
  const t0 = Date.now();
  try {
    const r = await fetch(url, { ...init, signal: AbortSignal.timeout(20_000) });
    const d = await r.json().catch(() => ({}));
    const s = `${((Date.now() - t0) / 1000).toFixed(1)}s`;
    if (r.ok && !d.error) return { ok: true, text: `OK ${s} ${read(d)}` };
    const quota = d.error?.details?.flatMap?.((x) => x.violations ?? []).map((v) => v.quotaId);
    const why = [
      d.error?.status,
      d.error?.code,
      d.error?.type,
      d.error?.details?.[0]?.reason,
      quota,
    ];
    return {
      status: r.status,
      text: `FAIL ${r.status} ${s} ${why.flat().filter(Boolean).join(" ")}`,
    };
  } catch (e) {
    return { status: 0, text: `FAIL ${e.name} ${e.cause?.code ?? ""}` };
  }
}
/** A 5xx, 429 or timeout can be the provider's bad minute, so those get two more tries. */
async function test(label, ...args) {
  const seen = [];
  for (let i = 0; i < 3; i++) {
    if (i) await wait(6_000);
    const r = await call(...args);
    seen.push(r.text);
    if (r.ok || ![0, 429, 500, 502, 503].includes(r.status)) break;
  }
  console.log(`[keys] ${label} | ${seen.join(" -> ")}`);
}
const json = (headers, body) => ({
  method: "POST",
  headers: { "content-type": "application/json", ...headers },
  body: JSON.stringify(body),
});
const chat = (d) => ((d.choices?.[0]?.message?.content ?? "").trim() ? "answered" : "EMPTY ANSWER");
const G = "https://generativelanguage.googleapis.com/v1beta/models/";

const jobs = [];
keys("GOOGLE_GENERATIVE_AI_API_KEY").forEach((k, i) => {
  const h = { "x-goog-api-key": k };
  const name = `google#${i} (${tag(k)})`;
  jobs.push(async () => {
    const doc = { content: { parts: [{ text: "hello" }] }, outputDimensionality: 768 };
    await test(`${name} embedding`, `${G}gemini-embedding-001:embedContent`, json(h, doc), (d) =>
      d.embedding?.values?.length === 768 ? "768 numbers" : "EMPTY",
    );
    for (const m of ["gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-3.6-flash"]) {
      const ask = { contents: [{ parts: [{ text: "Reply with the word OK." }] }] };
      await test(`${name} ${m}`, `${G}${m}:generateContent`, json(h, ask), (d) =>
        d.candidates?.[0]?.content?.parts?.some((p) => p.text) ? "answered" : "EMPTY ANSWER",
      );
    }
  });
});
const openai = (provider, env, url, models) =>
  keys(env).forEach((k, i) => {
    jobs.push(async () => {
      for (const model of models) {
        const ask = {
          model,
          messages: [{ role: "user", content: "Reply with the word OK." }],
          max_tokens: 200,
        };
        if (provider === "openrouter") ask.reasoning = { effort: "none" };
        await test(
          `${provider}#${i} (${tag(k)}) ${model}`,
          url,
          json({ authorization: `Bearer ${k}` }, ask),
          chat,
        );
      }
    });
  });
openai("groq", "GROQ_API_KEY", "https://api.groq.com/openai/v1/chat/completions", [
  "openai/gpt-oss-120b",
  "qwen/qwen3.8-27b",
]);
openai("openrouter", "OPENROUTER_API_KEY", "https://openrouter.ai/api/v1/chat/completions", [
  "nvidia/nemotron-3.5-super-vl:free",
  "nvidia/nemotron-3-ultra-550b-a55b:free",
]);
keys("TELEGRAM_BOT_TOKEN").forEach((t) => {
  const api = `https://api.telegram.org/bot${t}/`;
  const chatId = encodeURIComponent(process.env.TELEGRAM_CHAT_ID ?? "");
  jobs.push(() => test("telegram bot token", `${api}getMe`, {}, () => "bot found"));
  jobs.push(() =>
    test("telegram chat id", `${api}getChat?chat_id=${chatId}`, {}, () => "chat reachable"),
  );
});
for (const n of [
  "GOOGLE_GENERATIVE_AI_API_KEY",
  "GROQ_API_KEY",
  "OPENROUTER_API_KEY",
  "TELEGRAM_BOT_TOKEN",
])
  console.log(`[keys] ${n}: ${keys(n).length} set`);
await Promise.race([Promise.all(jobs.map((j) => j())), wait(240_000)]);
console.log("[keys] done");
process.exit(0);
