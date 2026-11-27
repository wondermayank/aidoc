// Shared AI helper for the Pages Functions. Not a route (no onRequest exports).
// Providers: Groq, OpenRouter, OrcaRouter. Only providers that have a key are used.
// Order: PROVIDER_ORDER (default "groq,openrouter,orcarouter"). If one fails, the next is tried.
const FREE = {
  llama: "meta-llama/llama-3.3-70b-instruct:free",
  gemma: "google/gemma-3-27b-it:free",
  mistral: "mistralai/mistral-small-3.1-24b-instruct:free",
};
const PROVIDERS = {
  groq: { url: "https://api.groq.com/openai/v1/chat/completions", key: "GROQ_API_KEY", model: (e) => e.GROQ_MODEL || "llama-3.3-70b-versatile" },
  openrouter: { url: "https://openrouter.ai/api/v1/chat/completions", key: "OPENROUTER_API_KEY" },
  orcarouter: { url: "https://api.orcarouter.ai/v1/chat/completions", key: "ORCAROUTER_API_KEY", model: (e) => e.ORCAROUTER_MODEL || "orcarouter/auto" },
};
export const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json" } });
export const okOrigin = (o) => !o || /(\.|\/\/)(wondermayank\.in|pages\.dev)$/.test(o);

function orderFor(env, pick) {
  const base = (env.PROVIDER_ORDER || "groq,openrouter,orcarouter").split(",").map((s) => s.trim());
  const first = PROVIDERS[pick] ? pick : FREE[pick] ? "openrouter" : null; // llama/gemma/mistral live on OpenRouter
  return [...(first ? [first] : []), ...base.filter((p) => p !== first)].filter((p) => PROVIDERS[p] && env[PROVIDERS[p].key]);
}
function orModels(env, pick) {
  const all = env.MODELS ? env.MODELS.split(",").map((m) => m.trim()).filter(Boolean) : Object.values(FREE);
  return FREE[pick] ? [FREE[pick], ...all.filter((m) => m !== FREE[pick])] : all;
}

// Returns { text, provider } or throws. Model names come only from this file or env, never from users.
export async function chat(env, pick, system, user, { max_tokens, temperature = 0.3 } = {}) {
  const order = orderFor(env, String(pick || ""));
  if (!order.length) throw new Error("no provider key");
  for (const name of order) {
    const p = PROVIDERS[name];
    const body = { temperature, messages: [{ role: "system", content: system }, { role: "user", content: user }] };
    if (max_tokens) body.max_tokens = max_tokens;
    if (name === "openrouter") body.models = orModels(env, String(pick));
    else body.model = p.model(env);
    try {
      const r = await fetch(p.url, {
        method: "POST",
        headers: { Authorization: `Bearer ${env[p.key]}`, "Content-Type": "application/json", "HTTP-Referer": "https://aidoc.wondermayank.in", "X-Title": "ThunderStudy AI Doc Maker" },
        body: JSON.stringify(body),
      });
      if (!r.ok) continue;
      const text = (await r.json())?.choices?.[0]?.message?.content;
      if (text) return { text: String(text), provider: name };
    } catch { /* try next provider */ }
  }
  throw new Error("all providers failed");
}
