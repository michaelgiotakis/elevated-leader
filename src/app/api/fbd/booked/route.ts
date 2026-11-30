import { NextResponse } from "next/server";
import { db } from "@/lib/fbd/server/db";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Called by the booking page when Calendly reports a booking. Marks the diagnostic booked,
 * which stops the Day 2, 5 and 9 emails. The Calendly webhook will confirm bookings later.
 */
export async function POST(request: Request) {
  const supabase = db();
  let id = "";
  try {
    id = String((await request.json()).id ?? "");
  } catch {}
  if (!supabase || !UUID.test(id)) return NextResponse.json({ ok: false }, { status: 400 });

  const now = new Date().toISOString();
  await supabase.from("fbd_diagnostics").update({ booked_at: now }).eq("id", id).is("booked_at", null);
  await supabase
    .from("fbd_diagnostics")
    .update({ sequence_stopped_at: now, sequence_stop_reason: "booked" })
    .eq("id", id)
    .is("sequence_stopped_at", null);
  return NextResponse.json({ ok: true });
}
