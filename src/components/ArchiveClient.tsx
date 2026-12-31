"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Loader2,
  Send,
  Terminal,
  X,
} from "lucide-react";
import {
  HERO_STATS,
  MILESTONES,
  PROFILE,
  REALITY_CHECK_ROWS,
  STARTER_CHIPS,
  type ArchiveMilestone,
  type MilestoneCategory,
} from "@/data/archive";

type FilterOption = "All" | MilestoneCategory;

const FILTER_TABS: FilterOption[] = [
  "All",
  "Shipped",
  "Hackathons",
  "Standards & Writing",
  "Lessons / Failures",
];

interface ChatTurn {
  id: string;
  question: string;
  answer?: string;
  error?: string;
  model?: string;
}

function categoryAccent(category: MilestoneCategory): string {
  switch (category) {
    case "Shipped":
      return "border-emerald-500/40 bg-emerald-500/10 text-emerald-300";
    case "Hackathons":
      return "border-amber-500/40 bg-amber-500/10 text-amber-300";
    case "Standards & Writing":
      return "border-zinc-500/40 bg-zinc-800/80 text-zinc-200";
    case "Lessons / Failures":
      return "border-red-500/40 bg-red-500/10 text-red-300";
  }
}

export default function ArchiveClient() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selected, setSelected] = useState<ArchiveMilestone | null>(null);
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);
  const [turns, setTurns] = useState<ChatTurn[]>([]);

  const visibleMilestones =
    activeFilter === "All"
      ? MILESTONES
      : MILESTONES.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  async function askArchive(promptText: string) {
    const trimmed = promptText.trim();
    if (!trimmed || asking) return;
    setAsking(true);
    setQuestion("");

    const turnId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setTurns((prev) => [...prev, { id: turnId, question: trimmed }]);

    try {
      const res = await fetch("/api/ask-archive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = (await res.json()) as {
        answer?: string;
        error?: string;
        model?: string;
      };

      setTurns((prev) =>
        prev.map((t) =>
          t.id === turnId
            ? {
                ...t,
                answer: res.ok ? data.answer : undefined,
                error: res.ok ? undefined : data.error || "Request failed.",
                model: data.model,
              }
            : t
        )
      );
    } catch {
      setTurns((prev) =>
        prev.map((t) =>
          t.id === turnId
            ? {
                ...t,
                error: "Network error while contacting /api/ask-archive.",
              }
            : t
        )
      );
    } finally {
      setAsking(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top terminal bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-[#09090b]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
            <Terminal className="h-4 w-4 text-amber-400 shrink-0" />
            <span className="font-semibold text-zinc-100">archive-2026</span>
            <span className="hidden text-zinc-600 sm:inline">/</span>
            <span className="hidden text-zinc-400 sm:inline">Akure, Nigeria</span>
          </div>
          <nav className="flex items-center gap-3 font-mono text-xs text-zinc-400">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-amber-300 transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.npm}
              target="_blank"
              rel="noreferrer"
              className="hover:text-amber-300 transition-colors"
            >
              npm
            </a>
            <a
              href={PROFILE.links.devto}
              target="_blank"
              rel="noreferrer"
              className="hover:text-amber-300 transition-colors"
            >
              DEV
            </a>
            <a
              href={PROFILE.links.portfolio}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border border-zinc-700 bg-zinc-900 px-2 py-1 text-zinc-100 hover:border-amber-400/60 hover:text-amber-300 transition-colors"
            >
              <span>site</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-12 space-y-12">
        {/* 1. Hero & Real Stats Bar */}
        <section className="space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>DEV New Year Challenge 2026 / 2027</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
              Ayoola Damisile: 2026 Archive
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              An unvarnished log of what I shipped, broke, and learned in 2026 as a
              200-level BIT student at FUTA, built mostly on a 4GB RAM Android phone, a
              4GB Windows laptop (until its motherboard died), campus e-library PCs, and
              cloud agents in Akure, Nigeria.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border border-zinc-800 bg-[#0d0d11] p-4 space-y-1"
              >
                <div className="font-mono text-2xl font-bold text-zinc-50 tabular-nums sm:text-3xl">
                  {stat.value}
                </div>
                <div className="text-xs font-medium text-zinc-200">{stat.label}</div>
                <div className="font-mono text-[11px] text-zinc-500">{stat.note}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Ask My 2026 Archive (Google AI / Gemini 2.5 Flash) */}
        <section
          aria-labelledby="ask-archive-heading"
          className="border border-zinc-800 bg-[#0d0d11] p-4 sm:p-6 space-y-4"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-amber-400" />
                <h2
                  id="ask-archive-heading"
                  className="font-mono text-sm font-semibold uppercase tracking-wider text-zinc-100"
                >
                  Ask My 2026 Archive
                </h2>
              </div>
              <p className="text-xs text-zinc-400">
                Server-side Q&amp;A grounded strictly in my verified 2026 records. No
                invented numbers, no hype.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              gemini-3.5-flash-lite (@google/genai)
            </span>
          </div>

          {/* Starter Chips */}
          <div className="flex flex-wrap gap-2">
            {STARTER_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                disabled={asking}
                onClick={() => askArchive(chip)}
                className="cursor-pointer border border-zinc-700 bg-zinc-900/90 px-3 py-1.5 text-left font-mono text-xs text-zinc-200 hover:border-amber-400/70 hover:text-amber-200 disabled:opacity-50 transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Conversation Log */}
          {turns.length > 0 && (
            <div className="space-y-3 border-t border-zinc-800 pt-4">
              {turns.map((turn) => (
                <div key={turn.id} className="space-y-2">
                  <div className="font-mono text-xs text-amber-300">
                    <span className="text-zinc-500 mr-2">&gt;</span>
                    {turn.question}
                  </div>
                  <div className="border-l-2 border-zinc-700 pl-3 text-sm leading-relaxed text-zinc-200">
                    {!turn.answer && !turn.error ? (
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400">
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-amber-400" />
                        Querying verified 2026 archive via Gemini 2.5 Flash...
                      </span>
                    ) : turn.error ? (
                      <span className="text-xs font-mono text-red-300">
                        {turn.error}
                      </span>
                    ) : (
                      <div className="space-y-1.5 whitespace-pre-line">
                        <p>{turn.answer}</p>
                        {turn.model && (
                          <div className="font-mono text-[10px] text-zinc-500">
                            source: src/data/archive.ts | model: {turn.model}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              askArchive(question);
            }}
            className="flex flex-col gap-2 sm:flex-row"
          >
            <label htmlFor="archive-question" className="sr-only">
              Ask a question about Ayoola Damisile&apos;s 2026 archive
            </label>
            <input
              id="archive-question"
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              maxLength={400}
              placeholder="Ask about fixmcp, BuySolar.ng CPU cuts, W3C #288, or 2026 mistakes..."
              className="flex-1 border border-zinc-700 bg-[#09090b] px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={asking || !question.trim()}
              className="inline-flex cursor-pointer items-center justify-center gap-2 border border-amber-400 bg-amber-400 px-4 py-2.5 font-mono text-xs font-semibold text-zinc-950 hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
            >
              {asking ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
              <span>Ask Gemini</span>
            </button>
          </form>
        </section>

        {/* 3. Filterable Interactive Timeline */}
        <section aria-labelledby="timeline-heading" className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="timeline-heading"
                className="font-mono text-sm font-semibold uppercase tracking-wider text-zinc-100"
              >
                Interactive 2026 Timeline
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Select any entry to inspect the stack, what went right, and the honest
                limit or failure behind it.
              </p>
            </div>
            <div className="font-mono text-xs text-zinc-500 tabular-nums">
              showing {visibleMilestones.length} of {MILESTONES.length} entries
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter archive entries"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab)}
                  className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? "border-amber-400 bg-amber-400 text-zinc-950 font-semibold"
                      : "border-zinc-800 bg-[#0d0d11] text-zinc-300 hover:border-zinc-600"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {visibleMilestones.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="group cursor-pointer text-left border border-zinc-800 bg-[#0d0d11] p-5 flex flex-col justify-between gap-4 hover:border-amber-400/60 transition-colors focus:outline-none focus:border-amber-400"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`border px-2 py-0.5 font-mono text-[11px] ${categoryAccent(
                        item.category
                      )}`}
                    >
                      {item.tag}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-zinc-100 group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-400">
                    {item.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-zinc-800/80 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-[11px] text-amber-400 shrink-0">
                    inspect &rarr;
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 4. 2026 Reality Check Section */}
        <section aria-labelledby="reality-heading" className="space-y-4">
          <div>
            <h2
              id="reality-heading"
              className="font-mono text-sm font-semibold uppercase tracking-wider text-zinc-100"
            >
              2026 Reality Check: What I Got Right vs. What I Overpromised
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Keeping the record clean before heading into 2027.
            </p>
          </div>

          <div className="overflow-x-auto border border-zinc-800 bg-[#0d0d11]">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-950 font-mono text-xs uppercase text-zinc-400">
                  <th className="p-3.5 w-44">Area</th>
                  <th className="p-3.5 text-emerald-300">What I Got Right</th>
                  <th className="p-3.5 text-amber-300">What I Overpromised / Fixed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {REALITY_CHECK_ROWS.map((row) => (
                  <tr key={row.area} className="align-top">
                    <td className="p-3.5 font-mono text-xs font-semibold text-zinc-200">
                      {row.area}
                    </td>
                    <td className="p-3.5 text-xs leading-relaxed text-zinc-300">
                      {row.gotRight}
                    </td>
                    <td className="p-3.5 text-xs leading-relaxed text-zinc-400">
                      {row.overpromisedOrFixed}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-[#09090b]">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="space-y-1">
            <div className="font-mono text-zinc-300">
              {PROFILE.fullName} ({PROFILE.location})
            </div>
            <div className="font-mono text-[11px] text-zinc-500">
              Wikidata: {PROFILE.registry.wikidata} | Google KG: {PROFILE.registry.googleKg}
            </div>
          </div>
          <div className="flex flex-wrap gap-4 font-mono text-[11px]">
            <a href={PROFILE.links.portfolio} target="_blank" rel="noreferrer" className="hover:text-zinc-200">
              damisile.name.ng
            </a>
            <a href={PROFILE.links.x} target="_blank" rel="noreferrer" className="hover:text-zinc-200">
              @damisiledev
            </a>
            <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-zinc-200">
              LinkedIn
            </a>
            <a href={PROFILE.links.email} className="hover:text-zinc-200">
              Email
            </a>
          </div>
        </div>
      </footer>

      {/* Milestone Detail Drawer */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-[2px]"
          onClick={() => setSelected(null)}
        >
          <div
            className="h-full w-full max-w-lg overflow-y-auto border-l border-zinc-800 bg-[#0c0c10] p-5 sm:p-7 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`border px-2 py-0.5 font-mono text-[11px] ${categoryAccent(
                      selected.category
                    )}`}
                  >
                    {selected.category}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    {selected.date}
                  </span>
                </div>
                <h3
                  id="drawer-title"
                  className="text-xl font-bold text-zinc-50"
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close details"
                onClick={() => setSelected(null)}
                className="cursor-pointer border border-zinc-800 p-1.5 text-zinc-400 hover:border-zinc-600 hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 text-sm leading-relaxed">
              <div className="space-y-1.5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  What I Built
                </h4>
                <p className="text-zinc-200">{selected.whatIBuilt}</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-1.5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>What Went Right</span>
                </div>
                <p className="text-zinc-200 text-xs leading-relaxed">
                  {selected.whatWentRight}
                </p>
              </div>

              <div className="border border-amber-500/30 bg-amber-500/5 p-4 space-y-1.5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>What Went Wrong / Honest Limit</span>
                </div>
                <p className="text-zinc-200 text-xs leading-relaxed">
                  {selected.whatWentWrong}
                </p>
              </div>

              {selected.links.length > 0 && (
                <div className="space-y-2 border-t border-zinc-800 pt-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Verified Links
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-zinc-700 bg-zinc-900 px-3 py-1.5 font-mono text-xs text-zinc-100 hover:border-amber-400 hover:text-amber-300 transition-colors"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
