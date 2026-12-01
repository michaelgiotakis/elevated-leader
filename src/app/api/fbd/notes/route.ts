import { after, NextResponse } from "next/server";
import { db, type DiagnosticRow } from "@/lib/fbd/server/db";
import { PACK_W } from "@/lib/fbd/text-w";
import { sendNotification } from "@/lib/fbd/server/mail";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Her optional call preparation notes: saved with her results and sent to info@ once. */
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
  const raw = (body.notes ?? {}) as Record<string, unknown>;
  // The question keys are the same in every version.
  const notes = Object.fromEntries(
    PACK_W.PREP_QUESTIONS.map((q) => [q.key, typeof raw[q.key] === "string" ? (raw[q.key] as string).trim().slice(0, 4000) : ""]),
  );
  if (!UUID.test(id) || !Object.values(notes).some(Boolean)) return NextResponse.json({ error: "invalid" }, { status: 400 });

  const { data: row, error } = await supabase
    .from("fbd_diagnostics")
    .update({ prep_notes: notes, prep_notes_at: new Date().toISOString() })
    .eq("id", id)
    .not("call_requested_at", "is", null)
    .select("*")
    .maybeSingle<DiagnosticRow>();
  if (error || !row) return NextResponse.json({ error: "not_found" }, { status: 404 });

  after(() => sendNotification(row, "notify_notes"));
  return NextResponse.json({ ok: true });
}
