<div align="center">

<img src="public/favicon.svg" alt="AI Document Maker logo" width="96" height="96" />

# ⚡ AI Document Maker

### Turn your notes into a *beautiful* document.

**PDF, Word, Slides, Excel or Audio. The AI picks the design, and your words never change.**
Paste your text or just give a topic. Free, no sign-up, runs on Cloudflare Pages.

<br />

[![Use It Now](https://img.shields.io/badge/🚀_USE_IT_NOW-aidoc.wondermayank.in-573AFC?style=for-the-badge)](https://aidoc.wondermayank.in/)
[![Free](https://img.shields.io/badge/100%25-FREE-2ea44f?style=for-the-badge)](https://aidoc.wondermayank.in/)
[![Words Never Change](https://img.shields.io/badge/EVERY_WORD-KEPT-0A84FF?style=for-the-badge)](#-the-safety-rule)

[![Website](https://img.shields.io/badge/🌐_WONDERMAYANK.IN-1f2937?style=for-the-badge)](https://wondermayank.in/)
[![Contact](https://img.shields.io/badge/✉️_CONTACT-1f2937?style=for-the-badge)](https://wondermayank.in/contact)
[![GitHub](https://img.shields.io/badge/GITHUB-wondermayank-181717?style=for-the-badge&logo=github)](https://github.com/wondermayank)

<br />

[![Tech](https://skillicons.dev/icons?i=html,css,js,cloudflare)](#-host-your-own-copy)

<br />

⭐ **If this helps you, please star the repo!** ⭐

</div>

---

## 🧭 How it works

| Step | What happens |
| :-: | --- |
| 1️⃣ **Add text** | Paste text, upload a `.txt`, `.md` or `.csv` file, or type a topic in **Write with AI** to get an editable first draft |
| 2️⃣ **Pick a style** | Choose colour, layout, font, page size, your name and page number style |
| 3️⃣ **AI designs it** | The AI chooses colours and decides which line is a title, heading, bullet, tip or code |
| 4️⃣ **Download** | The page builds the file from **your original text**, checks every word is still there, and lets you download it |

## ✨ What it does

| | Output | Details |
| :-: | --- | --- |
| 📄 | **PDF** | A styled document made in your browser |
| 📝 | **Word (.docx)** | Editable document with your name and page numbers in the footer |
| 📊 | **Slides (.pptx)** | Sections become slides |
| 📈 | **Excel (.xlsx)** | Tables become their own sheets |
| 🔊 | **Audio** | Reads your text aloud with your device's voices |

Extra: `$maths$` shows as a proper formula (KaTeX), Hindi + English fonts, and all files are made in the browser.

### 🛡️ The safety rule

The AI **never** gets permission to write text. It returns only styling (a colour theme and a role per line). The page puts your own text into the design and checks it line by line. If anything differs, the download button stays locked. A green **"Every word kept"** badge means the text matches.

## 🎛️ Options

| Option | Choices |
| --- | --- |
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
| AI wish | Free text, for example "light blue school notes" |

**Writing tips (optional):** `# Title`, `## Section`, `### Small heading`, `- bullet`, `> tip box`, `| table | rows |`, `$x^2$` for maths. These marks only guide the design and are removed from the printed text.

## 🔒 Privacy

- 📄 The PDF is made **in your browser**. It is not uploaded or stored.
- 💾 Your draft and settings are saved only in your own browser (localStorage). Press **Clear** to wipe the draft.
- 🤖 With "Let AI design it" on (or when you use Write with AI), text lines (each cut to 80 characters) and your style wish go through a Cloudflare Function to the AI provider. This site stores nothing, but the AI provider may keep its own logs, so **do not paste private or secret data**.

## 📁 What is inside

```text
aidoc/
├── README.md              this file
├── DESIGN.md              design guide and rules (read before changing the UI)
├── wrangler.toml          Cloudflare Pages config
├── .dev.vars.example      example secrets for local testing
├── functions/
│   ├── api/design.js      Pages Function: AI returns style only
│   ├── api/write.js       Pages Function: optional AI draft from a topic
│   └── _lib/ai.js         shared helper: Groq, OpenRouter, OrcaRouter with automatic fallback
└── public/                everything people see
    ├── index.html         the whole app (design, hero and tool)
    ├── og.png             1200x630 social preview image
    ├── favicon.svg        logo
    └── robots.txt, sitemap.xml, design.md, llms.txt, llms-full.txt, _headers
```

## 🚀 Host your own copy

You need a free [Cloudflare](https://cloudflare.com) account, at least one free AI key (Groq, OpenRouter or OrcaRouter), and optionally a domain on Cloudflare.

<details>
<summary><b>☁️ Option A: from GitHub (easiest)</b></summary>

1. Fork this repo.
2. In Cloudflare go to **Workers & Pages → Create → Pages → Connect to Git** and choose your fork.
3. Build settings: **Framework: None**, **Build command:** *(empty)*, **Build output directory:** `public`.
4. Open **Settings → Variables and Secrets** and add at least one **secret**: `GROQ_API_KEY`, `OPENROUTER_API_KEY` or `ORCAROUTER_API_KEY`. Add more than one for automatic backup. Redeploy once.
5. Open **Custom domains → Set up a domain** and add your own, for example `pdf.yourdomain.com`.

</details>

<details>
<summary><b>💻 Option B: from your computer</b></summary>

```bash
npm install -g wrangler
wrangler login
wrangler pages project create aidoc
wrangler pages deploy public --project-name aidoc
wrangler pages secret put GROQ_API_KEY --project-name aidoc
wrangler pages secret put OPENROUTER_API_KEY --project-name aidoc   # optional backup
wrangler pages secret put ORCAROUTER_API_KEY --project-name aidoc   # optional backup
```

</details>

<details>
<summary><b>🧪 Test locally</b></summary>

```bash
cp .dev.vars.example .dev.vars   # then put your key inside (never commit this file)
npx wrangler pages dev public
```

</details>

> 🔐 **Never put an API key in the code or commit `.dev.vars`.** Always use encrypted secrets on your host.

### 🌐 After you host it, change these to your own domain

- `public/index.html`: the `canonical`, `og:url`, `og:image` and `twitter:image` links.
- `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `public/llms-full.txt`: replace `aidoc.wondermayank.in`.
- `functions/_lib/ai.js`: the allowed origin check (`okOrigin`) accepts `wondermayank.in` and `pages.dev`. Add your domain there, or the AI calls will be blocked.

## ⚙️ Settings

| Name | Where | What it does |
| --- | --- | --- |
| `GROQ_API_KEY` | Pages secret | Groq key (fast Llama 3.3 70B) |
| `OPENROUTER_API_KEY` | Pages secret | OpenRouter key (free Llama, Gemma, Mistral) |
| `ORCAROUTER_API_KEY` | Pages secret | OrcaRouter key (`orcarouter/auto`) |
| `PROVIDER_ORDER` | Variable (optional) | Order tried, default `groq,openrouter,orcarouter`. Providers without a key are skipped, and if one fails the next is used |
| `GROQ_MODEL`, `ORCAROUTER_MODEL` | Variable (optional) | Change the model name for that provider |
| `MODELS` | Variable (optional) | Comma-separated list of free model names, tried in order. Use it if a free model is renamed or removed |

The provider picker offers only whitelisted choices (`groq`, `orcarouter`, `llama`, `gemma`, `mistral`), defined in `functions/_lib/ai.js`. Keys and model names never come from the browser.

<details>
<summary><b>🛠️ Troubleshooting</b></summary>

- **"AI is busy" message:** the free model failed. The tool still works with the built-in design. Check your key and the `MODELS` list.
- **AI call blocked:** add your domain to `okOrigin` in `functions/_lib/ai.js`.
- **No link preview:** make sure `og.png` is in `public/` and the `og:image` link uses your domain.
- **Cannot download:** the text check failed. Press Generate again.
- **Word, Slides or Excel will not download:** those files load their maker from the internet (jsDelivr) the first time. Check your connection.

</details>

## 🎨 Design rules

Read [DESIGN.md](DESIGN.md) before changing the look. It covers the clay tokens, components, document rules, the text-safety rules and an accessibility checklist.

## 👥 Credits

- **Created by [Wondermayank](https://wondermayank.in)** as part of the ThunderStudy project.
- **Design help by Shruti**, who helped shape the look, the options and the PDF style.
- Built with the ThunderStudy clay design system.

## 📜 License and credit

The code is **dual-licensed**. You can use it under either of:

- [MIT License](LICENSE-MIT)
- [Apache License 2.0](LICENSE-APACHE)

at your option. Both let you use, modify and share the code, but you **must keep the copyright notice and license** in every copy. If you pick Apache-2.0, you must also keep the [NOTICE](NOTICE) file. The AI services and libraries it uses keep their own licenses and terms.

If you use or fork this project, please give credit:

> Based on [AI Document Maker](https://github.com/wondermayank/aidoc) by [Wondermayank](https://wondermayank.in/)

## 📬 Contact

[![Website](https://img.shields.io/badge/WEBSITE-wondermayank.in-573AFC?style=for-the-badge)](https://wondermayank.in/)
[![Contact](https://img.shields.io/badge/CONTACT-wondermayank.in/contact-1f2937?style=for-the-badge)](https://wondermayank.in/contact)
[![Instagram](https://img.shields.io/badge/INSTAGRAM-wondermayank-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/wondermayank)
[![YouTube](https://img.shields.io/badge/YOUTUBE-@wondermayank-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@wondermayank)
[![Telegram](https://img.shields.io/badge/TELEGRAM-wondermayank-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/wondermayank)

<div align="center">

Made with 💙 by **[Wondermayank](https://wondermayank.in)** · Design help by **Shruti** · ThunderStudy

</div>
