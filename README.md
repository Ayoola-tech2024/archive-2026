# Ayoola Damisile: 2026 Builder Archive

Built for the **DEV New Year Challenge 2026/2027** (Prompt 1: *Build Your 2026 Archive* and *Best use of Google AI*).

An honest, filterable 2026 developer archive built with Next.js (App Router), TypeScript, Tailwind CSS, and **Google AI (`@google/genai` + `gemini-3.5-flash-lite`)**.

## Features
- **Hero & Verifiable Stats:** 2 Hackathon Wins, 1 Live Marketplace (`BuySolar.ng`), 1 W3C CDP Repro (`WebMCP Issue #288`), and 25/30 on the 2026 Nigerian dev checklist.
- **Ask My 2026 Archive (Google AI):** Server-side `/api/ask-archive` route using `@google/genai` and `gemini-3.5-flash-lite`, grounded strictly in `src/data/archive.ts` so every answer stays factual and transparent about limits.
- **Interactive Filterable Timeline + Detail Drawer:** Filter by `All`, `Shipped`, `Hackathons`, `Standards & Writing`, and `Lessons / Failures`, and inspect what went right alongside what broke.
- **2026 Reality Check Table:** Side-by-side audit of verified commits and claims I corrected.

## Local Setup
```bash
npm install
cp .env.example .env.local
# Add your GEMINI_API_KEY from Google AI Studio into .env.local
npm run dev
```

## Deploy to Vercel
1. Push this repo to GitHub.
2. Import it into Vercel.
3. Add `GEMINI_API_KEY` under **Settings -> Environment Variables**.
4. Deploy and test `/api/ask-archive` with the 4 starter chips.
