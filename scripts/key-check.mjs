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
const g = keys("GOOGLE_GENERATIVE_AI_API_KEY");
const gemini = (i, m) => () =>
  test(
    `google#${i} (${tag(g[i])}) ${m}`,
    `${G}${m}:generateContent`,
    json(
      { "x-goog-api-key": g[i] },
      { contents: [{ parts: [{ text: "Reply with the word OK." }] }] },
    ),
    (d) => (d.candidates?.[0]?.content?.parts?.some((p) => p.text) ? "answered" : "EMPTY ANSWER"),
  );
g.forEach((_, i) => jobs.push(gemini(i, "gemini-3.6-flash")));
if (g[1]) jobs.push(gemini(1, "gemini-3.1-flash-lite"));
jobs.push(async () => {
  const k = keys("OPENROUTER_API_KEY")[0];
  const h = { authorization: `Bearer ${k}`, "content-type": "application/json" };
  const base = "https://openrouter.ai/api/v1/";
  const ask = async (model) => {
    const t0 = Date.now();
    const r = await fetch(`${base}chat/completions`, {
      method: "POST",
      headers: h,
      signal: AbortSignal.timeout(25_000),
      body: JSON.stringify({
        model,
        max_tokens: 220,
        reasoning: { effort: "none" },
        messages: [
          {
            role: "system",
            content:
              "Answer in friendly colloquial Iranian Persian (محاوره‌ای), two short sentences.",
          },
          {
            role: "user",
            content:
              "PremShop چیه؟ (فروشگاه آنلاین اشتراک دیجیتال و گیفت‌کارت که خودم از صفر ساختم و می‌گردونمش)",
          },
        ],
      }),
    });
    const d = await r.json().catch(() => ({}));
    const text = d.choices?.[0]?.message?.content ?? `ERROR ${d.error?.message ?? ""}`;
    console.log(
      `[keys] or ${model} | ${r.status} ${((Date.now() - t0) / 1000).toFixed(1)}s | ${text.replace(/\s+/g, " ").slice(0, 260)}`,
    );
  };
  const all = (await (await fetch(`${base}models`)).json()).data.map((m) => m.id);
  const free = all.filter((id) => id.endsWith(":free"));
  console.log(`[keys] free models: ${free.join(", ")}`);
  console.log(
    `[keys] ultra ids: ${all.filter((id) => /nemotron.*ultra/.test(id)).join(", ") || "none"}`,
  );
  const pick = free
    .filter((id) => !/coder|code|guard|safety|embed|rerank|vision|audio/.test(id))
    .slice(0, 9);
  await ask("nvidia/nemotron-3-ultra-550b-a55b:free").catch((e) =>
    console.log("[keys] or ultra", e.name),
  );
  await Promise.all(
    pick.map((m) => ask(m).catch((e) => console.log(`[keys] or ${m} | ${e.name}`))),
  );
});
await Promise.race([
  Promise.all(jobs.map((j) => j().catch((e) => console.log("[keys]", e.name)))),
  wait(110_000),
]);
console.log("[keys] done");
process.exit(0);
