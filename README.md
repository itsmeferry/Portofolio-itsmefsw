<p align="center">
  <img src="assets/readme/itsmefsw-banner.svg" alt="Ferry Surya Windy — Trader, Content Creator, Web3 Builder" width="100%" />
</p>

<h1 align="center">Ferry Surya Windy <sup>@itsmefsw</sup></h1>

<p align="center">
  <strong>Cryptocurrency Trader · Content Creator · Web3 Business Development · App Builder</strong>
</p>

<p align="center">
  <a href="https://itsmefsw-portfolio.ai.studio/"><img src="https://img.shields.io/badge/Portfolio-Visit-0B8F75?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio" /></a>
  <a href="https://github.com/itsmeferry"><img src="https://img.shields.io/badge/GitHub-itsmeferry-172B2A?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://t.me/FerrySurya"><img src="https://img.shields.io/badge/Telegram-Contact-229ED9?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram" /></a>
  <img src="https://img.shields.io/badge/License-MIT-54C7A5?style=for-the-badge" alt="MIT License" />
</p>

---

## ✦ About this portfolio

This repository contains the source code for the personal portfolio of **Ferry Surya Windy (@itsmefsw)** — a professional profile highlighting work across cryptocurrency trading, content creation, Web3 partnerships, community building, and application development.

The experience is built around **Android 17 Material You / Material 3 Expressive** principles: expressive tonal colors, soft surfaces, responsive layouts, and a polished interface. It supports Indonesian and English, with automatic browser-language detection.

## ✧ Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>◈ Professional journey</h3>
      - Work experience, education, and certifications<br/>
      - CV summary and downloadable CV documents<br/>
      - Collaboration history across 13 crypto exchanges
    </td>
    <td width="50%" valign="top">
      <h3>◈ Creator & community</h3>
      - Content reach and community growth charts<br/>
      - Event and AMA archive with poster gallery<br/>
      - Media Kit and collaboration information
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>◈ Skills & projects</h3>
      - Trading, blockchain, and content creation<br/>
      - Android, Apple, and Web3 app building<br/>
      - IT fundamentals, networking, and design
    </td>
    <td width="50%" valign="top">
      <h3>◈ Interactive experience</h3>
      - Cobalt, Emerald, and Amber color palettes<br/>
      - Light and Dark appearance modes<br/>
      - Indonesian / English language support
    </td>
  </tr>
</table>

## ◇ Featured areas

| Area | What you'll find |
| --- | --- |
| **Trader & Creator** | Professional focus, trading case studies, audience metrics, and creator services |
| **Experience** | Professional history, exchange partnerships, education, and certifications |
| **Events & AMA** | Event archive, official posters, and embedded YouTube content |
| **Skills & Education** | Three skill groups covering Web3, app development, and IT foundations |
| **App Builder** | Featured application work: [WargaKITA-17](https://github.com/itsmeferry/WargaKITA-17), [NawakAi](https://github.com/itsmeferry/NawakAi), [Nashira](https://github.com/itsmeferry/nashira.tahlil), [CHVerse Drops](https://github.com/itsmeferry/chverse-drops), [Pintar Verse (formerly Arena SUKMA4C)](https://github.com/itsmeferry/Arena-SUKMA4C), and [AIVYRA](https://github.com/itsmeferry/AIVYRA) |
| **Contact** | Direct Email, WhatsApp, and Telegram contact options |

## ◈ Tech stack

<p>
  <img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Recharts-3-22A699?style=flat-square" alt="Recharts" />
  <img src="https://img.shields.io/badge/Motion-12-8B5CF6?style=flat-square" alt="Motion" />
  <img src="https://img.shields.io/badge/Lucide_React-Icons-F06B9A?style=flat-square" alt="Lucide React" />
  <img src="https://img.shields.io/badge/Google_GenAI-SDK-4285F4?style=flat-square&logo=googlegemini" alt="Google GenAI SDK" />
</p>

| Layer | Technology |
| --- | --- |
| UI framework | React 19, TypeScript |
| Development & build | Vite 8 |
| Styling | Tailwind CSS v4, custom CSS properties |
| Animation | Motion |
| Data visualization | Recharts |
| Icon system | Lucide React |
| AI integration | Google GenAI SDK |
| Typography | Outfit, Plus Jakarta Sans, JetBrains Mono |

## ◈ Brand assets & launcher icon pack

The official **itsmefsw Adaptive Icon Pack v2** is organized under `assets/brand/launcher-pack/`.

- [Download the complete launcher pack (ZIP)](./assets/brand/launcher-pack/Portofolio-itsmefsw-Adaptive-Icon-Pack-v2.zip)
- [Browse the pack structure and asset guide](./assets/brand/launcher-pack/README.md)
- [Original full launcher SVG](./public/assets/brand/ic_launcher_full.svg)

The pack includes Android density-specific launcher resources, adaptive and monochrome vectors, Material You theme variants (including Ocean tones), store and web icons, custom launcher variants, master exports, and visual previews. The README banner isolates only the original F brand mark from the official launcher artwork. Its four original vector paths, proportions, and gradient colors are preserved; the launcher tile and inner backdrop are omitted so the mark sits on a transparent background.

## ⌘ Run locally

### Requirements

- Node.js version compatible with the Vite version used in this project, or Bun.
- Gemini API key for features that call the Gemini API.

### 1. Clone the repository

```bash
git clone https://github.com/itsmeferry/Portofolio-itsmefsw.git
cd Portofolio-itsmefsw
```

### 2. Install dependencies

Using Bun:

```bash
bun install
```

Or npm:

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and set the values required by your local environment:

```env
GEMINI_API_KEY=your_gemini_api_key
APP_URL=http://localhost:3000
```

Keep secrets private. Never commit your real `.env` file or expose API keys. In Google AI Studio, configure secrets through the **Secrets** panel.

### 4. Start the development server

With Bun:

```bash
bun run dev
bun run lint
bun run build
bun run preview
```

With npm:

```bash
npm run dev
npm run lint
npm run build
npm run preview
```

The development server uses port **3000**. The `lint` script runs the TypeScript check (`tsc --noEmit`); `build` creates the production Vite bundle.

## ↗ Connect

<p align="center">
  <a href="https://itsmefsw-portfolio.ai.studio/">Portfolio</a> ·
  <a href="https://github.com/itsmeferry">GitHub</a> ·
  <a href="https://t.me/FerrySurya">Telegram</a> ·
  <a href="https://link3.to/itsmeferry">Link3</a> ·
  <a href="https://link3.to/chverse">CHVerse</a>
</p>

<p align="center">
  <strong>Business & collaboration:</strong> <a href="mailto:fsurya1992@gmail.com">fsurya1992@gmail.com</a>
</p>

---

## License

The **software source code** in this repository is licensed under the [MIT License](./LICENSE).

This grant applies to the code only. It does **not** automatically grant rights to personal branding, names, logos, photographs, portfolio content, documents, or other original media and assets. Third-party libraries, fonts, and materials remain subject to their respective licenses and terms.

<p align="center">
  <sub>Designed & built by <a href="https://itsmefsw-portfolio.ai.studio/"><strong>Ferry Surya Windy</strong></a> · @itsmefsw</sub>
</p>
