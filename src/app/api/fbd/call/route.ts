import { after, NextResponse } from "next/server";
import { CALL_TIMES } from "@/lib/fbd/content";
import { packFor } from "@/lib/fbd/packs";
import { normalisePhone } from "@/lib/fbd/phone";
import { db, type DiagnosticRow } from "@/lib/fbd/server/db";
import { sendDiagnosticEmail, sendNotification } from "@/lib/fbd/server/mail";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Her call request: saves it with her results, stops the follow-up emails, confirms by email
 * and tells info@. A second request updates the details but sends nothing again.
 */
export async function POST(request: Request) {
  const supabase = db();
  if (!supabase) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const id = String(body.id ?? "");
  const phone = normalisePhone(String(body.phone ?? ""));
  const times = Array.isArray(body.times) ? CALL_TIMES.filter((t) => (body.times as unknown[]).includes(t)) : [];
  if (!UUID.test(id) || !phone || !times.length) return NextResponse.json({ error: "invalid" }, { status: 400 });

  const { data: existing } = await supabase.from("fbd_diagnostics").select("call_requested_at, audience").eq("id", id).maybeSingle();
  if (!existing) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const topic = packFor(existing.audience).CALL_TOPICS.find((t) => t === body.topic) ?? null;
  const now = new Date().toISOString();
  const { data: row, error } = await supabase
    .from("fbd_diagnostics")
    .update({ phone, call_best_time: times, call_topic: topic, call_requested_at: existing.call_requested_at ?? now })
    .eq("id", id)
    .select("*")
    .single<DiagnosticRow>();
  if (error || !row) {
    console.error("fbd call request failed:", error?.message);
    return NextResponse.json({ error: "save_failed" }, { status: 500 });
  }

  after(async () => {
    await supabase
      .from("fbd_diagnostics")
      .update({ sequence_stopped_at: now, sequence_stop_reason: "call_requested" })
      .eq("id", id)
      .is("sequence_stopped_at", null);
    await Promise.all([sendDiagnosticEmail(row, "call"), sendNotification(row, "notify_call")]);
  });

  return NextResponse.json({ ok: true });
}
