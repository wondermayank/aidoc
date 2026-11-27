// POST /api/design: the AI only returns STYLE (colours + a role per line), never document text.
import { chat, json, okOrigin } from "../_lib/ai.js";

const SYSTEM = `You are a document layout designer. You get numbered lines of a document.
Return ONLY JSON, no markdown, in this shape:
{"theme":{"primary":"#hex","accent":"#hex","soft":"#hex"},"roles":["title","sub","h1","bullet","text"]}
Rules:
- "roles" has EXACTLY one role per input line, same order.
- Allowed roles: title, sub, h1, h2, bullet, text, note, code.
- title = the first main heading only. sub = subtitle. h1 = section heading. h2 = small heading.
- note = tip, warning or key point. code = code or formulas.
- Pick a dark "primary", a bright "accent" and a very light "soft" colour that fit the topic and the style wish.
- NEVER write, rewrite or add any document text.`;

export async function onRequestPost({ request, env }) {
  if (!okOrigin(request.headers.get("origin") || "")) return json({ error: "blocked" }, 403);
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }
  const lines = Array.isArray(body.lines) ? body.lines.slice(0, 400).map((l) => String(l)) : [];
  if (!lines.length) return json({ error: "no lines" }, 400);
  const hint = String(body.hint || "").slice(0, 120);
  const list = lines.map((l, i) => `${i}|${l.slice(0, 80)}`).join("\n");
  try {
    const { text, provider } = await chat(env, body.model, SYSTEM, `Style wish: ${hint || "clean, colourful study notes"}\n\nLines:\n${list}`);
    const m = text.match(/\{[\s\S]*\}/);
    if (!m) return json({ error: "no json" }, 502);
    const out = JSON.parse(m[0]);
    return json({ theme: out.theme || null, roles: Array.isArray(out.roles) ? out.roles : [], provider });
  } catch { return json({ error: "ai failed" }, 502); }
}
