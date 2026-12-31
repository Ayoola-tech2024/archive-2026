import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { ARCHIVE_CONTEXT_TEXT } from "@/data/archive";

const SYSTEM_INSTRUCTION = `
You are answering questions about Ayoola Damisile Ayooluwa's verified 2026 developer archive.

Strict rules:
1. Use ONLY the verified facts in the archive context below. Never invent metrics, download counts, rankings, testimonials, or project details.
2. If a question asks for something not in the archive, say clearly that it is not recorded in the 2026 archive.
3. Keep answers concise (3 to 6 short sentences or a compact bullet list), honest, direct, and grounded in plain English.
4. NEVER use em dashes or en dashes as punctuation. Use commas, periods, or parentheses instead.
5. NEVER use hype words such as "enterprise", "production-grade", "99.99% uptime", "0ms latency", or "sub-second".
6. Preserve exact factual boundaries: fixmcp is strictly v0.1.0; Ayoola built BuySolar.ng technically and does not personally own the business; on W3C WebMCP Issue #288 he is a contributor who built the CDP reproduction fixture (Sidharth1999 opened the issue).

ARCHIVE CONTEXT:
${ARCHIVE_CONTEXT_TEXT}
`.trim();

const PRIMARY_MODEL = (process.env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
const FALLBACK_MODELS = [PRIMARY_MODEL, "gemini-3.5-flash-lite", "gemini-2.5-flash"].filter(
  (m, idx, arr) => Boolean(m) && arr.indexOf(m) === idx
);

function stripEmDashes(text: string): string {
  return text.replace(/\s*\u2014\s*/g, ", ").replace(/\s*\u2013\s*/g, " - ").trim();
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as { question?: unknown } | null;
    const question = typeof body?.question === "string" ? body.question.trim() : "";

    if (!question) {
      return NextResponse.json(
        { error: "Please enter a question about the 2026 archive." },
        { status: 400 }
      );
    }

    if (question.length > 400) {
      return NextResponse.json(
        { error: "Keep your question under 400 characters." },
        { status: 400 }
      );
    }

    const apiKey = (process.env.GEMINI_API_KEY || "").trim();
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "GEMINI_API_KEY is not configured on this server yet. Add GEMINI_API_KEY to your environment variables to enable live Gemini answers.",
        },
        { status: 503 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });
    let rawAnswer = "";
    let usedModel = PRIMARY_MODEL;
    let lastError: unknown = null;

    for (const model of FALLBACK_MODELS) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: question,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.2,
            maxOutputTokens: 320,
          },
        });
        const text = response.text?.trim() || "";
        if (text) {
          rawAnswer = text;
          usedModel = model;
          break;
        }
      } catch (err) {
        lastError = err;
      }
    }

    if (!rawAnswer) {
      if (lastError) {
        console.error("[ask-archive] Gemini error:", lastError instanceof Error ? lastError.message : lastError);
      }
      return NextResponse.json(
        { error: "Could not reach Gemini right now. Please try again in a moment." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      answer: stripEmDashes(rawAnswer),
      model: usedModel,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error";
    console.error("[ask-archive] Gemini error:", message);
    return NextResponse.json(
      { error: "Could not reach Gemini right now. Please try again in a moment." },
      { status: 502 }
    );
  }
}
