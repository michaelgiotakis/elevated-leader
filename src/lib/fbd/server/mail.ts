import "server-only";
import { Resend } from "resend";
import { buildEmail, buildNotification, type EmailKind, type NotifyKind } from "../emails";
import { packFor } from "../packs";
import { db, links, resultsFromRow, type DiagnosticRow } from "./db";
import { prospectSummary } from "./notify";

export const FROM = process.env.FBD_EMAIL_FROM ?? "The Elevated Leader <info@theelevatedleader.com.au>";
/** Where the internal notifications go. */
export const NOTIFY_TO = process.env.FBD_NOTIFY_TO ?? "info@theelevatedleader.com.au";
const placesFull = () => process.env.FBD_PLACES_FULL === "true";

let resend: Resend | null = null;
function client() {
  if (!process.env.RESEND_API_KEY) return null;
  resend ??= new Resend(process.env.RESEND_API_KEY);
  return resend;
}

type Message = { to: string; subject: string; html: string; text: string; headers?: Record<string, string>; replyTo?: string };

/**
 * Sends one email for a diagnostic and logs it. The unique (diagnostic, kind) row is claimed
 * first, so a repeated or overlapping run can never send the same email twice.
 */
async function sendOnce(row: DiagnosticRow, kind: EmailKind | NotifyKind, build: () => Message): Promise<"sent" | "skipped" | "failed"> {
  const supabase = db();
  const mailer = client();
  if (!supabase || !mailer) return "skipped";

  const { data: claim, error: claimError } = await supabase
    .from("fbd_email_sends")
    .insert({ diagnostic_id: row.id, kind })
    .select("id")
    .single();
  if (claimError || !claim) return "skipped"; // already sent (or being sent)

  const m = build();
  const { data, error } = await mailer.emails.send({
    from: FROM,
    to: m.to,
    subject: m.subject,
    html: m.html,
    text: m.text,
    headers: m.headers,
    replyTo: m.replyTo,
    tags: [{ name: "email", value: kind }],
  });

  if (error) {
    // Release the claim so the next run can try again.
    await supabase.from("fbd_email_sends").delete().eq("id", claim.id);
    console.error(`fbd ${kind} email failed for ${row.id}:`, error.message);
    return "failed";
  }
  await supabase.from("fbd_email_sends").update({ resend_id: data?.id ?? null }).eq("id", claim.id);
  return "sent";
}

/** An email to her: the results email, a follow-up, or her call request confirmation. */
export function sendDiagnosticEmail(row: DiagnosticRow, kind: EmailKind) {
  return sendOnce(row, kind, () => {
    // The results email and the call confirmation are ones she asked for, so they carry no
    // unsubscribe link or header: Gmail reads those as newsletter signals. Days 2, 5 and 9 keep them.
    const transactional = kind === "day0" || kind === "call";
    const l = transactional ? { ...links(row), unsubscribe: null } : links(row);
    const call = kind === "call" && row.phone ? { phone: row.phone, times: row.call_best_time ?? [] } : undefined;
    const email = buildEmail(kind, resultsFromRow(row), l, placesFull(), call, packFor(row.audience));
    const headers: Record<string, string> = {};
    if (l.unsubscribe) {
      headers["List-Unsubscribe"] = `<${l.unsubscribe.replace("/unsubscribe?", "/api/fbd/unsubscribe?")}>`;
      headers["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click";
    }
    return { to: row.email, subject: email.subject, html: email.html, text: email.text, headers };
  });
}

/** An internal email to info@ about this prospect. Never sent to her. */
export function sendNotification(row: DiagnosticRow, kind: NotifyKind) {
  return sendOnce(row, kind, () => ({ to: NOTIFY_TO, ...buildNotification(kind, prospectSummary(row), packFor(row.audience)) }));
}
