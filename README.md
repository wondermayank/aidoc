<div align="center">

# ⚡ AI Document Maker

**Turn your notes into a beautiful PDF, Word, Slides, Excel or audio. The AI designs it, your words never change.**

🌐 **Live:** https://aidoc.wondermayank.in

Free · No sign-up · Runs on Cloudflare Pages

</div>

---

## 👥 Credits

- **Created by [wondermayank](https://wondermayank.in)** as part of the ThunderStudy project.
- **Design help by Shruti**, who helped shape the look, the options and the PDF style.
- Built with the ThunderStudy clay design system.

## ✨ What it does

Outputs: **PDF**, **Word (.docx)**, **Slides (.pptx)**, **Excel (.xlsx)** and **Audio** (read aloud with your device's voices). Tables become Excel sheets, sections become slides, and `$maths$` shows as a proper formula (KaTeX). All files are made in the browser.


1. You paste text, upload a `.txt`, `.md` or `.csv` file, or (optional) type a topic in **Write with AI** to get an editable first draft.
2. You pick a style (colour, layout, font, page size, your name, page number style).
3. AI chooses the colours and decides which line is a title, heading, bullet, tip or code.
4. The page builds the PDF from **your original text**, checks that every word is still there, and lets you download it.

### The safety rule
The AI **never** receives permission to write text. It returns only styling (a colour theme and a role per line). The page puts your own text into the design and verifies it line by line. If anything differs, the download button stays locked. A green **"Every word kept"** badge means the text matches.

## 🎛️ Options

| Option | Choices |
|---|---|
| Output | PDF, Word, Slides, Excel, Audio |
| Templates | Study notes, Revision sheet, Formal report, Cheat sheet, Fun notes |
| Colour | Auto (AI), Thunder Blue, Sunset, Forest, Purple, Rose, Slate |
| Layout | Cards, Clean headings, Compact |
| Font | Modern (Inter), Hindi + English (Noto Sans), Elegant (Noto Serif), Book (Georgia), Code (mono) |
| AI provider | Auto, Groq, OrcaRouter, or OpenRouter free models (Llama, Gemma, Mistral) |
| Page | A4 or Letter, portrait or landscape |
| Text size | 11 to 19 px slider |
| Toggles | Let AI design, title banner, page numbers |
| Footer | Your name at the bottom left, page number style at the bottom right |
| AI wish | Free text, e.g. "light blue school notes" |

**Writing tips (optional):** `# Title`, `## Section`, `### Small heading`, `- bullet`, `> tip box`, `| table | rows |`, `$x^2$` for maths. These marks only guide the design and are removed from the printed text.

## 📁 What is inside

```
aidoc/
├── README.md              ← this file
├── DESIGN.md              ← design guide and rules (read before changing the UI)
├── wrangler.toml          ← Cloudflare Pages config
├── .gitignore
├── .dev.vars.example      ← example secrets for local testing
├── functions/
│   └── api/
│       ├── design.js      ← Pages Function: AI returns style only
│       └── write.js       ← Pages Function: optional AI draft from a topic
└── functions/_lib/ai.js   ← shared helper: Groq, OpenRouter, OrcaRouter with automatic fallback
└── public/                ← everything people see
    ├── index.html         ← the whole app (design + hero + tool)
    ├── og.png             ← 1200×630 social preview image
    ├── favicon.svg
    ├── robots.txt
    ├── sitemap.xml
    ├── design.md          ← public copy of the design guide
    ├── llms.txt           ← short guide for AI assistants
    ├── llms-full.txt      ← full guide for AI assistants
    └── _headers           ← security headers
```

## 🚀 Host your own copy

You need a free [Cloudflare](https://cloudflare.com) account, a free [OpenRouter](https://openrouter.ai) key, and (optional) a domain on Cloudflare.

### Option A: from GitHub (easiest)
1. Create a GitHub repo and upload this whole folder.
2. In Cloudflare go to **Workers & Pages → Create → Pages → Connect to Git** and choose the repo.
3. Build settings: **Framework: None**, **Build command:** *(leave empty)*, **Build output directory:** `public`.
4. Open **Settings → Variables and Secrets** and add at least one secret: `GROQ_API_KEY` (console.groq.com), `OPENROUTER_API_KEY` (openrouter.ai) or `ORCAROUTER_API_KEY` (orcarouter.ai). Add more than one for automatic backup. Redeploy once.
5. Open **Custom domains → Set up a domain** and add your own, for example `pdf.yourdomain.com`.

### Option B: from your computer
```bash
npm install -g wrangler
wrangler login
wrangler pages project create aidoc
wrangler pages deploy public --project-name aidoc
wrangler pages secret put GROQ_API_KEY --project-name aidoc
wrangler pages secret put OPENROUTER_API_KEY --project-name aidoc   # optional backup
wrangler pages secret put ORCAROUTER_API_KEY --project-name aidoc   # optional backup
```

### Test locally
```bash
cp .dev.vars.example .dev.vars   # then put your key inside
npx wrangler pages dev public
```

### After you host it, change these to your own domain
- `public/index.html`: the `canonical`, `og:url`, `og:image` and `twitter:image` links.
- `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `public/llms-full.txt`: replace `aidoc.wondermayank.in`.
- `functions/_lib/ai.js`: the allowed origin check (`okOrigin`) accepts `wondermayank.in` and `pages.dev`. Add your domain there, or the AI calls will be blocked.

## ⚙️ Settings

| Name | Where | What it does |
|---|---|---|
| `GROQ_API_KEY` | Pages secret | Groq key (fast Llama 3.3 70B). |
| `OPENROUTER_API_KEY` | Pages secret | OpenRouter key (free Llama, Gemma, Mistral). |
| `ORCAROUTER_API_KEY` | Pages secret | OrcaRouter key (`orcarouter/auto`). |
| `PROVIDER_ORDER` | Variable (optional) | Order tried, default `groq,openrouter,orcarouter`. Providers without a key are skipped; if one fails the next is used. |
| `GROQ_MODEL`, `ORCAROUTER_MODEL` | Variable (optional) | Change the model name for that provider. |
| `MODELS` | Pages variable (optional) | Comma separated list of free model names, tried in order. Use it if a free model is renamed or removed. |

The provider picker offers only whitelisted choices (`groq`, `orcarouter`, `llama`, `gemma`, `mistral`), defined in `functions/_lib/ai.js`. Edit that one file to change them. Keys and model names never come from the browser.

## 🔒 Privacy
- The PDF is made **in the browser**. It is not uploaded or stored.
- Your draft and settings are autosaved only in your own browser (localStorage). Press **Clear** to wipe the draft.
- With "Let AI design it" on (or when you use Write with AI), text lines (each cut to 80 characters) and your style wish go through the Function to OpenRouter's free models. Nothing is stored by this site, but the AI provider may keep its own logs, so do not paste private or secret data.

## 🎨 Design rules
Read [DESIGN.md](DESIGN.md) before changing the look. It covers the clay tokens, components, document rules, the text-safety rules and an accessibility checklist.

## 🛠️ Troubleshooting
- **"AI is busy" message:** the free model failed. The tool still works with the built-in design. Check your key and the `MODELS` list.
- **AI call blocked:** add your domain to `okOrigin` in `functions/_lib/ai.js`.
- **No link preview:** make sure `og.png` is in `public/` and the `og:image` link uses your domain.
- **Cannot download:** the text check failed. Press Generate again.
- **Word, Slides or Excel will not download:** those files load their maker from the internet (jsDelivr) the first time. Check your connection.

## 🗺️ Public URLs
- App: https://aidoc.wondermayank.in/
- Sitemap: https://aidoc.wondermayank.in/sitemap.xml
- Robots: https://aidoc.wondermayank.in/robots.txt
- Design guide: https://aidoc.wondermayank.in/design.md
- For AI assistants: https://aidoc.wondermayank.in/llms.txt and https://aidoc.wondermayank.in/llms-full.txt

---

<div align="center">

Made with 💙 by **[wondermayank](https://wondermayank.in)** · Design help by **Shruti** · ThunderStudy

</div>
