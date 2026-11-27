// POST /api/write: optional first DRAFT from a topic. The person edits it before designing.
import { chat, json, okOrigin } from "../_lib/ai.js";

const SYSTEM = `You write clear study notes for students.
Output plain text only, using these line markers and nothing else:
"# " main title (first line only), "## " section heading, "### " small heading, "- " bullet point, "> " important tip.
Maths: write formulas between dollar signs, like $x^2 + y^2 = r^2$ (LaTeX inside).
Rules: no tables, no code fences, no bold or italic marks, no emojis, no intro or closing chatter.
Short lines. Accurate facts only. If you are not sure about a fact, leave it out.`;
const LEN = { short: [450, "about 1 page (8 to 12 bullet points)"], medium: [900, "about 2 pages (4 to 5 sections)"], long: [1500, "about 3 pages (6 to 8 sections)"] };

export async function onRequestPost({ request, env }) {
  if (!okOrigin(request.headers.get("origin") || "")) return json({ error: "blocked" }, 403);
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }
  const topic = String(body.topic || "").trim().slice(0, 600);
  if (topic.length < 3) return json({ error: "no topic" }, 400);
  const [max, size] = LEN[body.length] || LEN.medium;
  const lang = ["English", "Hindi", "Hinglish"].includes(body.lang) ? body.lang : "English";
  try {
    const { text, provider } = await chat(env, body.model, SYSTEM, `Topic: ${topic}\nLanguage: ${lang}\nLength: ${size}`, { max_tokens: max * 2, temperature: 0.5 });
    const clean = text.replace(/```[a-z]*\n?/gi, "").replace(/\*\*|__/g, "").replace(/\r/g, "").trim().slice(0, 12000);
    return clean ? json({ text: clean, provider }) : json({ error: "empty" }, 502);
  } catch { return json({ error: "ai failed" }, 502); }
}
