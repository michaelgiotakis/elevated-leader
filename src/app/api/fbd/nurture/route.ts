import { NextResponse } from "next/server";
import type { EmailKind } from "@/lib/fbd/emails";
import { db, type DiagnosticRow } from "@/lib/fbd/server/db";
import { sendDiagnosticEmail } from "@/lib/fbd/server/mail";

export const maxDuration = 300;

const DAY = 24 * 3600 * 1000;

/** Each follow-up has a window. A missed run sends it late within the window, never after. */
const WINDOWS: { kind: EmailKind; from: number; to: number }[] = [
  { kind: "day2", from: 2, to: 5 },
  { kind: "day5", from: 5, to: 9 },
  { kind: "day9", from: 9, to: 12 },
];

/** Sends only between 8am and 7pm Sydney time, so nothing lands overnight. */
function sydneyHour(now: Date) {
  return Number(new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Sydney", hour: "numeric", hourCycle: "h23" }).format(now));
}

/**
 * Hourly (vercel.json "schedules"). Sends the Day 2, 5 and 9 emails to everyone who consented,
 * hasn't unsubscribed, hasn't requested a call and hasn't retaken the diagnostic since.
 */
export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  const supabase = db();
  if (!supabase) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const now = new Date();
  const hour = sydneyHour(now);
  if (hour < 8 || hour >= 19) return NextResponse.json({ skipped: "outside sending hours", hour });

  const { data: rows, error } = await supabase
    .from("fbd_diagnostics")
    .select("*")
    .eq("consent", true)
    .is("unsubscribed_at", null)
    .is("sequence_stopped_at", null)
    .is("call_requested_at", null)
    .lte("created_at", new Date(now.getTime() - 2 * DAY).toISOString())
    .gte("created_at", new Date(now.getTime() - 12 * DAY).toISOString())
    .returns<DiagnosticRow[]>();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const tally = { sent: 0, skipped: 0, failed: 0 };
  for (const row of rows ?? []) {
    const days = (now.getTime() - new Date(row.created_at).getTime()) / DAY;
    const due = WINDOWS.find((w) => days >= w.from && days < w.to);
    if (!due) continue;
    tally[await sendDiagnosticEmail(row, due.kind)]++;
  }
  return NextResponse.json({ checked: rows?.length ?? 0, ...tally });
}
