---
title: "Ayoola Damisile: My 2026 Builder Archive (Powered by Gemini 2.5 Flash)"
published: false
tags: devchallenge, newyearchallenge, googleai, nextjs
---

*This is a submission for the [DEV New Year Challenge](https://dev.to/challenges): Build Your 2026 Archive (also entering Best use of Google AI).*

### What I Built

I built **Ayoola Damisile: 2026 Archive**, a mobile-first dark-mode engineering archive documenting what I actually shipped, learned, and broke in 2026 while studying Business Information Technology at FUTA in Akure, Nigeria. Most of my year happened on a 4GB RAM Android phone, a 4GB Windows laptop that later suffered a motherboard failure, campus e-library PCs, and cloud agents.

Instead of a polished highlight reel, the archive puts wins and mistakes side by side:
- **Real Stats Bar:** 2 Hackathon Wins (1st place at The Nexus No-Code Hackathon with clearSign, plus Paystack Builder of the Week), 1 Live Marketplace (BuySolar.ng, where I serve as lead and sole software developer), 1 W3C CDP Repro (Issue #288), and 25/30 on the 2026 Nigerian dev checklist.
- **Interactive Filterable Timeline + Detail Drawer:** Filter entries across `All`, `Shipped`, `Hackathons`, `Standards & Writing`, and `Lessons / Failures`. Clicking any card opens a drawer showing what I built, the stack, what went right, and an explicit **What Went Wrong / Honest Limit** block (including 60+ uneven repos, ~37 to 62 monthly npm downloads, my missing WebMCP Part 2 post, and stalled InsForge PR #1965).
- **2026 Reality Check Table:** A side-by-side log of real commits (`fbd9bd2` cutting BuySolar.ng Fluid Active CPU by 82% and `66bac84` moving `/api/solargpt` off deprecated `gemini-1.5-flash-8b` onto `gemini-2.5-flash`) alongside wording corrections like keeping `fixmcp` strictly at `v0.1.0` and crediting myself accurately as a contributor on W3C WebMCP Issue #288.

### Demo & Source Code

- **Live App:** `[INSERT_YOUR_VERCEL_URL]`
- **GitHub Repository:** `[INSERT_YOUR_GITHUB_REPO_URL]`

### How I Used Google AI (`@google/genai` + `gemini-2.5-flash`)

The **Ask My 2026 Archive** panel runs through a server-side Next.js App Router endpoint (`/api/ask-archive`) backed by `@google/genai` calling `gemini-2.5-flash`.

- `GEMINI_API_KEY` stays strictly server-side in environment variables.
- The system prompt grounds Gemini on `src/data/archive.ts` and instructs it to answer concisely in plain English, admit when something is not in the record, and avoid hype or invented metrics.
- Visitors can click four starter questions (`What actually broke in 2026?`, `Which project has the best real code?`, `How did you build with a 4GB phone?`, `What's the biggest lesson for 2027?`) or ask their own.

### Journey & Next Steps

Building this forced me to audit my own year honestly instead of inflating numbers. Going into 2027, I am cutting repo sprawl, deepening `fixmcp` beyond `v0.1.0`, growing BuySolar.ng, and starting InternPulse Cohort 9 on January 31.
