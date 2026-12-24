// @vitest-environment node
import { afterEach, describe, it, expect, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("chatLadder", () => {
  it("rotates which key leads, but a rung id always names the same key", async () => {
    vi.stubEnv("GROQ_API_KEY", "key-a,key-b");
    vi.stubEnv("GOOGLE_GENERATIVE_AI_API_KEY", "");
    vi.stubEnv("OPENROUTER_API_KEY", "");
    vi.resetModules();
    const { chatLadder } = await import("@/lib/rag/providers");

    const first = chatLadder("en").map((p) => p.id);
    const second = chatLadder("en").map((p) => p.id);
    // The route cools a rung down by id after a 429, so "#1" must mean key-b on
    // every request, not "whichever key is second after this request's rotation".
    expect(first[0]).toBe("groq:openai/gpt-oss-120b#0");
    expect(second[0]).toBe("groq:openai/gpt-oss-120b#1");
    expect(new Set(second)).toEqual(new Set(first));
  });

  it("orders the models by language, each one across every key", async () => {
    vi.stubEnv("GROQ_API_KEY", "g1,g2");
    vi.stubEnv("GOOGLE_GENERATIVE_AI_API_KEY", "k1, k2");
    vi.stubEnv("OPENROUTER_API_KEY", "o1 o2");
    vi.resetModules();
    const { chatLadder } = await import("@/lib/rag/providers");

    const models = (lang: "en" | "fa") => {
      const ids = chatLadder(lang).map((p) => p.id.split("#")[0]);
      expect(ids).toHaveLength(2 * 6);
      return ids.filter((id, i) => id !== ids[i - 1]);
    };
    expect(models("en")).toEqual([
      "groq:openai/gpt-oss-120b",
      "groq:qwen/qwen3.8-27b",
      "gemini-3.1-flash-lite",
      "gemini-3.5-flash-lite",
      "gemini-3.6-flash",
      "or:nvidia/nemotron-3.5-super-vl:free",
    ]);
    // Persian opens on the most natural Persian, then alternates providers.
    expect(models("fa")).toEqual([
      "gemini-3.1-flash-lite",
      "groq:qwen/qwen3.8-27b",
      "gemini-3.5-flash-lite",
      "groq:openai/gpt-oss-120b",
      "gemini-3.6-flash",
      "or:nvidia/nemotron-3.5-super-vl:free",
    ]);
  });

  // With reasoning on, a Nemotron's first Persian token took 18 s (measured 2026-09-27).
  it("keeps reasoning off on OpenRouter", async () => {
    vi.stubEnv("GROQ_API_KEY", "");
    vi.stubEnv("GOOGLE_GENERATIVE_AI_API_KEY", "");
    vi.stubEnv("OPENROUTER_API_KEY", "o1");
    vi.resetModules();
    const { chatLadder } = await import("@/lib/rag/providers");

    const [only, ...rest] = chatLadder("fa");
    expect(rest).toEqual([]);
    expect((only!.model as unknown as { settings: object }).settings).toMatchObject({
      reasoning: { effort: "none" },
    });
  });
});
