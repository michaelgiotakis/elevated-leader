import "server-only";
import { Resend } from "resend";
import { buildEmail, type EmailKind } from "../emails";
import { db, links, resultsFromRow, type DiagnosticRow } from "./db";

export const FROM = process.env.FBD_EMAIL_FROM ?? "The Elevated Leader <info@theelevatedleader.com.au>";
const placesFull = () => process.env.FBD_PLACES_FULL === "true";

let resend: Resend | null = null;
function client() {
  if (!process.env.RESEND_API_KEY) return null;
  resend ??= new Resend(process.env.RESEND_API_KEY);
  return resend;
}

/**
 * Sends one email in the series and logs it. The unique (diagnostic, kind) row is claimed
 * first, so a repeated or overlapping run can never send the same email twice.
 */
export async function sendDiagnosticEmail(row: DiagnosticRow, kind: EmailKind): Promise<"sent" | "skipped" | "failed"> {
  const supabase = db();
  const mailer = client();
  if (!supabase || !mailer) return "skipped";

  const { data: claim, error: claimError } = await supabase
    .from("fbd_email_sends")
    .insert({ diagnostic_id: row.id, kind })
    .select("id")
    .single();
  if (claimError || !claim) return "skipped"; // already sent (or being sent)

  // The results email is the one she asked for, so it carries no unsubscribe link or header:
  // Gmail reads those as newsletter signals. Days 2, 5 and 9 keep them.
  const l = kind === "day0" ? { ...links(row), unsubscribe: null } : links(row);
  const email = buildEmail(kind, resultsFromRow(row), l, placesFull());
  const headers: Record<string, string> = {};
  if (l.unsubscribe) {
    headers["List-Unsubscribe"] = `<${l.unsubscribe.replace("/unsubscribe?", "/api/fbd/unsubscribe?")}>`;
    headers["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click";
  }

  const { data, error } = await mailer.emails.send({
    from: FROM,
    to: row.email,
    subject: email.subject,
    html: email.html,
    text: email.text,
    headers,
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
