import { after, NextResponse } from "next/server";
import { validate } from "@/lib/fbd/engine";
import { db, summaryColumns, type DiagnosticRow } from "@/lib/fbd/server/db";
import { sendDiagnosticEmail, sendNotification } from "@/lib/fbd/server/mail";
import { normalisePhone } from "@/lib/fbd/phone";
import { packFor } from "@/lib/fbd/packs";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const clip = (v: unknown, n = 200) => (typeof v === "string" && v.trim() ? v.trim().slice(0, n) : null);

/** Saves a completed diagnostic and sends the results email. */
export async function POST(request: Request) {
  const supabase = db();
  if (!supabase) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  // Honeypot: people never see this field, bots fill it in.
  if (clip(body.website)) return NextResponse.json({ id: null });

  const firstName = clip(body.firstName, 80);
  const email = clip(body.email, 254)?.toLowerCase() ?? null;
  const phone = normalisePhone(String(body.phone ?? ""));
  const input = {
    answers: body.answers as number[],
    c1: body.c1 as number,
    c2: body.c2 as number,
    c3: body.c3 as number[],
    c4: body.c4 as number,
    firstName: firstName ?? "",
  };
  if (!firstName || !email || !EMAIL.test(email) || !phone || validate(input)) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // A light guard against someone using the form to email a stranger over and over.
  const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const { count } = await supabase
    .from("fbd_diagnostics")
    .select("id", { count: "exact", head: true })
    .eq("email", email)
    .gte("created_at", since);
  if ((count ?? 0) >= 5) return NextResponse.json({ error: "too_many" }, { status: 429 });

  const consent = body.consent === true;
  const audience = body.audience === "m" ? "m" : "w";
  const utm = (body.utm ?? {}) as Record<string, unknown>;
  const now = new Date().toISOString();

  const { data: row, error } = await supabase
    .from("fbd_diagnostics")
    .insert({
      first_name: firstName,
      email,
      phone,
      audience,
      consent,
      consent_at: consent ? now : null,
      consent_text: consent ? packFor(audience).COPY.email.consent : null,
      consent_page: consent ? clip(body.page, 300) : null,
      c1: input.c1,
      c2: input.c2,
      c3: input.c3,
      c4: input.c4,
      answers: input.answers,
      ...summaryColumns(input, packFor(audience)),
      ...Object.fromEntries(UTM.map((k) => [k, clip(utm[k])])),
      referrer: clip(body.referrer, 500),
    })
    .select("*")
    .single<DiagnosticRow>();

  if (error || !row) {
    console.error("fbd submit failed:", error?.message);
    return NextResponse.json({ error: "save_failed" }, { status: 500 });
  }

  after(async () => {
    // A retake replaces the earlier series, so she never gets two sets of follow-ups.
    await supabase
      .from("fbd_diagnostics")
      .update({ sequence_stopped_at: now, sequence_stop_reason: "retaken" })
      .eq("email", email)
      .neq("id", row.id)
      .is("sequence_stopped_at", null);
    await Promise.all([sendDiagnosticEmail(row, "day0"), sendNotification(row, "notify_new")]);
  });

  return NextResponse.json({ id: row.id });
}
