export type MilestoneCategory =
  | "Shipped"
  | "Hackathons"
  | "Standards & Writing"
  | "Lessons / Failures";

export interface ArchiveMilestone {
  id: string;
  date: string;
  title: string;
  category: MilestoneCategory;
  tag: string;
  summary: string;
  whatIBuilt: string;
  stack: string[];
  whatWentRight: string;
  whatWentWrong: string;
  links: { label: string; href: string }[];
}

export interface RealityCheckRow {
  area: string;
  gotRight: string;
  overpromisedOrFixed: string;
}

export const PROFILE = {
  fullName: "Ayoola Damisile Ayooluwa",
  shortName: "Ayoola Damisile",
  location: "Akure / Ado-Ekiti, Nigeria",
  education:
    "200-level undergraduate, Business Information Technology (BIT), Faculty of Logistics and Innovation Technology, Federal University of Technology, Akure (FUTA). Originally selected Mechatronics as first choice before transferring to BIT.",
  roleNote:
    "Lead and sole software developer for Lightsup Energy Solutions and BuySolar.ng (CAC-registered). I built the platform technically and do not personally own the business. Also a classical pianist, church organist, and paid piano tutor.",
  constraints:
    "Built most of 2026 on a 4GB RAM Android phone, a 4GB RAM Windows laptop (later motherboard failure), e-library workstations, and cloud agents/harnesses.",
  links: {
    portfolio: "https://damisile.name.ng",
    github: "https://github.com/Ayoola-tech2024",
    npm: "https://www.npmjs.com/~damisile_ayoola",
    devto: "https://dev.to/damisile_ayoola",
    x: "https://x.com/damisiledev",
    linkedin: "https://linkedin.com/in/damisile-ayoola-096a7b382",
    email: "mailto:damisileayoola@gmail.com",
  },
  registry: {
    wikidata: "Q141703795",
    googleKg: "/g/11ynvpcp11",
  },
} as const;

export const HERO_STATS = [
  { label: "Hackathon Wins", value: "2", note: "Nexus 1st + Paystack" },
  { label: "Live Marketplace", value: "1", note: "BuySolar.ng (CAC)" },
  { label: "W3C CDP Repro", value: "1", note: "WebMCP Issue #288" },
  { label: "Dev Checklist", value: "25/30", note: "2026 Nigerian dev meme" },
] as const;

export const STARTER_CHIPS = [
  "What actually broke in 2026?",
  "Which project has the best real code?",
  "How did you build with a 4GB phone?",
  "What's the biggest lesson for 2027?",
] as const;

export const MILESTONES: ArchiveMilestone[] = [
  {
    id: "fixmcp",
    date: "2026",
    title: "fixmcp (v0.1.0)",
    category: "Shipped",
    tag: "Flagship Artifact",
    summary:
      "MIT-licensed TypeScript CLI and MCP stdio server that diagnoses broken MCP configs across six coding clients via real protocol handshakes.",
    whatIBuilt:
      "Built a TypeScript CLI and MCP stdio server (v0.1.0) that inspects broken Model Context Protocol configurations across Claude Code, Claude Desktop, Cursor, VS Code, opencode, and Codex by running real initialize and tools/list handshakes instead of only linting JSON syntax.",
    stack: ["TypeScript", "Node.js", "MCP stdio", "JSON-RPC", "npm"],
    whatWentRight:
      "Cleanest engineering artifact I shipped all year. Directly triggered inbound founder outreach from Elajuwan Davis (Cleard, U.S. startup) on LinkedIn after he saw the repo.",
    whatWentWrong:
      "Monthly npm downloads are still low (around 37 to 62 per month) because I spent far more time building than distributing or writing follow-up guides. Also had to keep myself honest and pin every reference strictly to v0.1.0.",
    links: [
      { label: "npm Package", href: "https://www.npmjs.com/package/fixmcp" },
      { label: "GitHub Profile", href: "https://github.com/Ayoola-tech2024" },
    ],
  },
  {
    id: "buysolar",
    date: "Jan - Dec 2026",
    title: "BuySolar.ng & Lightsup Energy Solutions",
    category: "Shipped",
    tag: "Live Marketplace",
    summary:
      "Commercial Nigerian solar e-commerce marketplace with Paystack checkout, WhatsApp ordering, SolarGPT sizing assistant, and an 82% Fluid Active CPU reduction in Dec 2026.",
    whatIBuilt:
      "Served as lead and sole software developer (technical builder, not business owner) for Lightsup Energy Solutions and BuySolar.ng (CAC-registered). Built Paystack checkout, WhatsApp ordering, the SolarGPT sizing assistant, and got the store listed on OpenAI's Businesses in ChatGPT Merchant Hub.",
    stack: ["Next.js", "TypeScript", "Paystack", "Gemini 2.5 Flash", "Vercel"],
    whatWentRight:
      "Real commercial traffic and checkout flows. In December 2026, commit fbd9bd2 cut daily Fluid Active CPU by 82% (from roughly 18m down to 3m 15s) and invocations by 89%. Patched /api/solargpt (commit 66bac84) off deprecated gemini-1.5-flash-8b onto gemini-2.5-flash.",
    whatWentWrong:
      "Left a deprecated Gemini model running longer than I should have before patching it, and let unnecessary Fluid CPU burn accumulate before auditing invocation counts in December.",
    links: [
      { label: "BuySolar.ng", href: "https://buysolar.ng" },
      { label: "Lightsup Energy", href: "https://lightsupenergy.com" },
    ],
  },
  {
    id: "nexus-hackathon",
    date: "Dec 18 - 19, 2026",
    title: "The Nexus No-Code Hackathon: 1st Place (95.0 avg)",
    category: "Hackathons",
    tag: "1st Place, Akure",
    summary:
      "Selected among 15 solo builders out of 76 applications and 30 ideas. Shipped clearSign, a free plain-English contract and offer-letter risk checker.",
    whatIBuilt:
      "Built clearSign, a tool that lets students, freelancers, and early-career workers paste or upload contracts and offer letters to flag risky clauses in plain English without paying legal fees.",
    stack: ["Softr", "Make.com", "Google Gemini Flash-Lite", "Google Sheets"],
    whatWentRight:
      "Finished 1st Place overall with a 95.0 average score in Akure by focusing on a narrow, painful problem people immediately understood during the demo.",
    whatWentWrong:
      "Because it was built fast on no-code glue (Softr, Make.com, Google Sheets), long-term maintainability and scale would require porting the pipeline to a proper codebase if usage grows.",
    links: [
      { label: "Live App (clearSign)", href: "https://clearsign.mysoftr.app/" },
    ],
  },
  {
    id: "paystack-builder",
    date: "Dec 2026",
    title: "Build with Paystack: Builder of the Week",
    category: "Hackathons",
    tag: "Award",
    summary:
      "Recognized as Paystack Builder of the Week for shipping real payment rails and integrations.",
    whatIBuilt:
      "Shipped working Nigerian payment checkout and webhook verification flows in real software instead of toy sandbox demos.",
    stack: ["Paystack API", "TypeScript", "Next.js", "Webhooks"],
    whatWentRight:
      "External validation from one of the strongest engineering teams in Nigeria, proving that shipping practical local payment infrastructure gets noticed.",
    whatWentWrong:
      "Small prize logistics slowed down over the December holiday period, reinforcing that recognition is great for credibility but does not replace steady income.",
    links: [
      { label: "Portfolio", href: "https://damisile.name.ng" },
    ],
  },
  {
    id: "envvault",
    date: "2026",
    title: "envvault (@damisile_ayoola/envvault)",
    category: "Shipped",
    tag: "Security CLI",
    summary:
      "AES-256-GCM and PBKDF2-SHA512 secret management CLI with in-memory subprocess injection and zero runtime dependencies.",
    whatIBuilt:
      "Built a zero-dependency Node.js CLI for encrypting local secrets with AES-256-GCM and PBKDF2-SHA512 and injecting decrypted variables directly into child processes in memory without writing plaintext .env files back to disk.",
    stack: ["Node.js", "node:crypto", "AES-256-GCM", "PBKDF2-SHA512", "npm"],
    whatWentRight:
      "Zero external runtime dependencies keeps the attack surface tiny and makes installation fast even on slow mobile connections.",
    whatWentWrong:
      "Still early adoption with low npm download volume. Needs clearer onboarding docs and real workflow examples for small teams.",
    links: [
      {
        label: "npm Package",
        href: "https://www.npmjs.com/package/@damisile_ayoola/envvault",
      },
    ],
  },
  {
    id: "checkin-futa",
    date: "2026",
    title: "checkIn (FUTA SLIT Biometric Attendance)",
    category: "Shipped",
    tag: "Campus App",
    summary:
      "Client-side MediaPipe 468-point face matching, 50m Haversine geofence, and offline IndexedDB attendance queue built for FUTA SLIT.",
    whatIBuilt:
      "Designed an attendance system for university lectures using client-side MediaPipe 468-point facial landmark matching, a 50-meter Haversine GPS geofence, and an offline IndexedDB queue so check-ins survive spotty campus connectivity.",
    stack: ["TypeScript", "MediaPipe", "IndexedDB", "Haversine GPS", "Supabase"],
    whatWentRight:
      "Solved real Nigerian campus constraints (poor data reception inside lecture halls and proxy attendance) directly in the browser without expensive cloud face APIs.",
    whatWentWrong:
      "Database Row-Level Security (RLS) configuration needed cleanup afterward, a good reminder to lock down policies from day one instead of deferring them.",
    links: [
      { label: "GitHub Profile", href: "https://github.com/Ayoola-tech2024" },
    ],
  },
  {
    id: "w3c-webmcp",
    date: "Nov - Dec 2026",
    title: "W3C WebMCP Issue #288 Contribution",
    category: "Standards & Writing",
    tag: "Web Standards",
    summary:
      "Contributor who built the CDP reproduction fixture on Issue #288 proving isTrusted and userActivation.isActive cannot separate an automation host from a human.",
    whatIBuilt:
      "Built the standalone Chrome DevTools Protocol reproduction repository (webmcp-self-approval-demo) on W3C WebMCP Issue #288 (opened by Sidharth1999) demonstrating that isTrusted and userActivation.isActive can both be satisfied by an automation host rather than a human click.",
    stack: ["Chrome DevTools Protocol", "JavaScript", "WebMCP", "Security"],
    whatWentRight:
      "Turned a theoretical browser-security argument into a runnable, minimal reproduction that standards participants could verify directly.",
    whatWentWrong:
      "I started writing a Dev.to series on WebMCP and still have not shipped Part 2. Also learned to be exact with credit wording: contributor and CDP reproduction author, not the original issue opener.",
    links: [
      {
        label: "W3C Issue #288",
        href: "https://github.com/webmachinelearning/webmcp/issues/288",
      },
      {
        label: "CDP Repro Repo",
        href: "https://github.com/Ayoola-tech2024/webmcp-self-approval-demo",
      },
    ],
  },
  {
    id: "certs-research-writing",
    date: "Sep - Dec 2026",
    title: "Certifications, IRE Paper & Skydive Teardown",
    category: "Standards & Writing",
    tag: "Writing & Study",
    summary:
      "Google AI Professional Certificate (Sep), IBM Cybersecurity Architect (Oct), co-authored IRE Journals paper, and OpenAI Skydive teardown.",
    whatIBuilt:
      "Completed Google AI Fundamentals and Google AI Professional Certificate (Sep 2026), finished the 5-module IBM Cybersecurity Architect program (Oct 2026), co-authored a 2026 paper in IRE Journals on digital student communication in Southwest Nigeria, and published an OpenAI Skydive architectural teardown on damisile.name.ng.",
    stack: ["Technical Writing", "AI Systems", "Security Architecture", "SEO"],
    whatWentRight:
      "The OpenAI Skydive architectural teardown on damisile.name.ng ranked #2 in Incognito Google search, showing that deep technical breakdowns outperform generic posts.",
    whatWentWrong:
      "Publishing cadence stayed inconsistent between school exams, freelance work, and hardware outages.",
    links: [
      { label: "damisile.name.ng", href: "https://damisile.name.ng" },
      { label: "Dev.to Profile", href: "https://dev.to/damisile_ayoola" },
    ],
  },
  {
    id: "traction-and-reality-check",
    date: "Dec 2026",
    title: "Honest Traction, Limits & 2026 Failures",
    category: "Lessons / Failures",
    tag: "Reality Check",
    summary:
      "Real wins alongside real gaps: 60+ uneven repos, low npm downloads, stalled InsForge PR #1965, dead 4GB laptop motherboard, and zero fake polish.",
    whatIBuilt:
      "Ran a blunt end-of-year audit of everything external and internal: Nigerian AI Collective selection (Dec 2026), $20 paid by ego lite for feedback/work (converted to naira), Cognitum (X memory) WhatsApp beta testing with founders Jack DB and Jo, inbound outreach from Elajuwan Davis (Cleard), and InternPulse Cohort 9 acceptance (starts Jan 31, 2027).",
    stack: ["Self-Audit", "4GB Android Phone", "E-Library PCs", "Cloud Agents"],
    whatWentRight:
      "Proved that shipping verifiable artifacts opens real doors even after a 4GB Windows laptop suffers motherboard failure and most work happens from a 4GB Android phone and campus e-library workstations.",
    whatWentWrong:
      "Too much sprawl: 60+ public GitHub repos with many untouched, low npm download counts (~37 to 62/mo), no Part 2 to the WebMCP Dev.to series yet, and InsForge PR #1965 sitting stalled for 4 months.",
    links: [
      { label: "GitHub (60+ repos)", href: "https://github.com/Ayoola-tech2024" },
      { label: "Dev.to", href: "https://dev.to/damisile_ayoola" },
    ],
  },
];

export const REALITY_CHECK_ROWS: RealityCheckRow[] = [
  {
    area: "fixmcp versioning",
    gotRight: "Real initialize + tools/list diagnostics across 6 MCP clients.",
    overpromisedOrFixed: "Corrected and pinned strictly to v0.1.0 (not v0.2.0).",
  },
  {
    area: "BuySolar.ng efficiency",
    gotRight: "Commit fbd9bd2 cut daily Fluid Active CPU by 82% (~18m to 3m 15s) and invocations by 89%.",
    overpromisedOrFixed: "Left deprecated gemini-1.5-flash-8b live until commit 66bac84 moved it to gemini-2.5-flash; clearly noted I built the tech and do not own the business.",
  },
  {
    area: "W3C WebMCP #288",
    gotRight: "Shipped working CDP repro (webmcp-self-approval-demo) proving isTrusted can be satisfied by automation.",
    overpromisedOrFixed: "Corrected wording to Contributor / CDP reproduction fixture (Sidharth1999 opened Issue #288).",
  },
  {
    area: "Repo breadth vs. depth",
    gotRight: "High shipping velocity even on a 4GB RAM Android phone and e-library PCs.",
    overpromisedOrFixed: "60+ public repos with many untouched, low npm downloads (~37 to 62/mo), missing WebMCP Part 2, and 4-month stalled InsForge PR #1965.",
  },
];

export const ARCHIVE_CONTEXT_TEXT = `
VERIFIED 2026 BUILDER ARCHIVE FOR AYOOLA DAMISILE AYOOLUWA (DAMISILE AYOOLA)

IDENTITY & CONTEXT:
- Full Name: Ayoola Damisile Ayooluwa (Ayoola Damisile / Damisile Ayoola)
- Location: Akure / Ado-Ekiti, Nigeria
- Education: 200-level undergraduate, Business Information Technology (BIT), Faculty of Logistics and Innovation Technology, Federal University of Technology, Akure (FUTA). Originally selected Mechatronics as first choice before transferring to BIT.
- Role: Lead and sole software developer for Lightsup Energy Solutions (lightsupenergy.com) and BuySolar.ng (buysolar.ng, CAC-registered). Built the platform technically; does NOT personally own the business.
- Music: Classical pianist, church organist, and paid piano tutor.
- Hardware constraints in 2026: Built most of 2026 on a 4GB RAM Android phone, a 4GB RAM Windows laptop (later suffered motherboard failure), e-library workstations, and cloud agents/harnesses.
- Registry: Wikidata Q141703795, Google Knowledge Graph /g/11ynvpcp11.
- Handles: portfolio https://damisile.name.ng, GitHub https://github.com/Ayoola-tech2024, npm damisile_ayoola, Dev.to https://dev.to/damisile_ayoola, X @damisiledev, LinkedIn damisile-ayoola-096a7b382.

VERIFIED 2026 MILESTONES:
1. BuySolar.ng & Lightsup Energy Solutions: Live Nigerian solar e-commerce marketplace with Paystack checkout, WhatsApp ordering, and SolarGPT sizing assistant. Listed on OpenAI's Businesses in ChatGPT Merchant Hub. Dec 2026 optimization: commit fbd9bd2 cut daily Fluid Active CPU by 82% (~18m to 3m 15s) and invocations by 89%. Patched /api/solargpt (66bac84) from deprecated gemini-1.5-flash-8b to gemini-2.5-flash.
2. fixmcp (v0.1.0): Flagship engineering artifact. MIT-licensed TypeScript CLI + MCP stdio server diagnosing broken MCP configs across Claude Code, Claude Desktop, Cursor, VS Code, opencode, and Codex via real initialize + tools/list handshakes. Version is strictly 0.1.0.
3. envvault (@damisile_ayoola/envvault): AES-256-GCM + PBKDF2-SHA512 secret management CLI with in-memory subprocess injection and zero runtime dependencies.
4. checkIn (FUTA SLIT Biometric Attendance): Client-side MediaPipe 468-point face matching, 50m Haversine geofence, offline IndexedDB queue.
5. The Nexus No-Code Hackathon 2026: 1st Place (95.0 avg), Dec 18-19, 2026, Akure. Out of 76 applications and 30 ideas, 15 solo builders were selected. Built clearSign (https://clearsign.mysoftr.app/), a free plain-English contract and offer-letter risk checker using Softr, Make.com, Google Gemini Flash-Lite, and Google Sheets.
6. Build with Paystack: Builder of the Week (Dec 2026) for shipping real payment rails/integrations.
7. W3C WebMCP Issue #288 Contribution (Nov-Dec 2026): Contributor who built the CDP reproduction fixture (https://github.com/Ayoola-tech2024/webmcp-self-approval-demo) on https://github.com/webmachinelearning/webmcp/issues/288 (opened by Sidharth1999) proving isTrusted / userActivation.isActive cannot distinguish an automation host from a human.
8. Certifications & Research: Google AI Fundamentals & Google AI Professional Certificate (Sep 2026), IBM Cybersecurity Architect (Oct 2026, 5-module advanced program), co-authored 2026 paper in IRE Journals on digital student communication in Southwest Nigeria, published OpenAI Skydive architectural teardown on damisile.name.ng (ranked #2 in Incognito Google search).
9. External Traction: Selected for Nigerian AI Collective (Dec 2026); paid $20 by ego lite for feedback/work (converted to naira); invited to beta test and give feedback for Cognitum (X memory) via WhatsApp with founders Jack DB and Jo; inbound founder outreach from Elajuwan Davis (Cleard, U.S. startup) via LinkedIn after seeing fixmcp; accepted into InternPulse Cohort 9 Software Development Internship (starts Jan 31, 2027); scored 25/30 on the 2026 Nigerian dev checklist meme.
10. Honest Failures & Limits: 60+ public GitHub repos (many untouched), low npm downloads (~37 to 62 per month), no Part 2 to the WebMCP Dev.to series yet, 4-month stalled InsForge PR (#1965), and 4GB laptop motherboard failure.

2027 GOALS:
1. Cut sprawl and deepen the winners: push fixmcp past v0.1.0 with real users, grow BuySolar.ng, and execute InternPulse Cohort 9.
2. Ship distribution, not just code: finish unfinished blog series (like WebMCP Part 2), answer technical questions, stay active in communities like codehubbers and GDGOC FUTA.
3. Upgrade the constraint: turn freelance builds and hackathons into a real laptop upgrade and consistent dollar/naira revenue.
`.trim();
