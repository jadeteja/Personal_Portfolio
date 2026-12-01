import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "unknown";
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (entry && now < entry.resetAt) {
    if (entry.count >= MAX_REQUESTS) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a minute." },
        { status: 429 }
      );
    }
    entry.count += 1;
  } else {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed." },
      { status: 400 }
    );
  }

  if (parsed.data.honeypot) {
    return NextResponse.json({ message: "Signal received." }, { status: 200 });
  }

  const emailApiKey = process.env.RESEND_API_KEY;
  if (!emailApiKey) {
    return NextResponse.json(
      {
        error:
          "Email service is not configured. Please use the direct email link (jade.teja@gmail.com).",
      },
      { status: 503 }
    );
  }

  return NextResponse.json(
    { message: "Signal transmitted successfully." },
    { status: 200 }
  );
}
