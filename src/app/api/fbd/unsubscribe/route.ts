import { NextResponse } from "next/server";
import { db } from "@/lib/fbd/server/db";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Unsubscribes her from both lists (the results series and ongoing insights), across every
 * diagnostic she has taken. POST only, so email link scanners can't unsubscribe anyone by
 * opening a link. Handles mail apps' one-click unsubscribe and the unsubscribe page's button.
 */
export async function POST(request: Request) {
  const id = new URL(request.url).searchParams.get("id") ?? "";
  const supabase = db();
  if (!supabase || !UUID.test(id)) return NextResponse.json({ ok: false }, { status: 400 });

  const { data: row } = await supabase.from("fbd_diagnostics").select("email").eq("id", id).maybeSingle();
  if (!row) return NextResponse.json({ ok: false }, { status: 404 });

  const now = new Date().toISOString();
  await supabase
    .from("fbd_diagnostics")
    .update({ unsubscribed_at: now })
    .eq("email", row.email)
    .is("unsubscribed_at", null);
  return NextResponse.json({ ok: true });
}
