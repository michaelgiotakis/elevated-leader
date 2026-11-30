// The diagnostic emails (spec, "Emails"), her call request confirmation, and the internal
// notifications to info@. Pure functions: given results and links, they return the subject,
// preview, HTML and plain text. Sending lives in server/mail.ts.
import type { Results } from "./engine.ts";
import { COPY, callTimePhrase } from "./content.ts";
import { formatPhone } from "./phone.ts";

/** Emails to her. "call" confirms her call request. */
export type EmailKind = "day0" | "day2" | "day5" | "day9" | "call";
/** Internal emails to info@. */
export type NotifyKind = "notify_new" | "notify_call" | "notify_notes";

export interface EmailLinks {
  results: string;
  /** Opens the call request form (or her confirmation, once she has requested). */
  call: string;
  /** Present when she can unsubscribe (every consented email). */
  unsubscribe: string | null;
}

/** What her call request said, for the confirmation email. */
export interface CallDetails {
  phone: string;
  times: string[];
}

export interface EmailContent {
  subject: string;
  preview: string;
  html: string;
  text: string;
}

type Block = { p: string } | { button: string; href: string } | { link: string; before: string; href: string };

const SEE = "See your full results";

export function buildEmail(kind: EmailKind, r: Results, links: EmailLinks, placesFull: boolean, call?: CallDetails): EmailContent {
  const hi = { p: `Hi ${r.firstName},` };
  const full: Block[] = placesFull ? [{ p: COPY.placesFull }] : [];
  const book: Block = { button: COPY.call.button, href: links.call };
  let subject: string;
  let preview: string;
  let blocks: Block[];

  if (kind === "day0") {
    subject = "Your Freedom By Design results";
    preview = "Where your business still relies on you, and where it doesn't need to.";
    blocks = [
      hi,
      { p: "Here are your Freedom By Design results, as promised." },
      { p: `Your instinct and your answers: ${r.email.instinct}` },
      { p: `Where the business still relies on you most: ${r.email.relies}` },
      { p: `Effort and return: ${r.email.effort}` },
      { p: `The strengths your business runs on: ${r.email.strengths}` },
      { button: SEE, href: links.results },
      {
        p: "If you'd like to talk them through, you can request a call with a TEL founder to clarify your results and talk through whether a 60-minute results analysis on Zoom is right for you. The analysis covers where you want to take the business, what has stood in the way so far, and whether TEL's methodology is what you need to overcome those obstacles. Requesting a call doesn't commit you to anything.",
      },
      { ...book },
    ];
  } else if (kind === "day2") {
    subject = "Where your effort goes";
    preview = "What you told us about your return, and what it points to.";
    const f = r.followUp;
    blocks = [
      hi,
      { p: `When you completed the Diagnostic, you told us: ${lowerFirst(f.c4Answer)}.` },
      { p: effortParagraph(r) },
      {
        p: "These are exactly the questions a results analysis is for. It's 60 minutes on Zoom, built from your results, and you leave with a clear understanding of what needs to change, whether or not you work with TEL. The first step is a short call with a TEL founder.",
      },
      ...full,
      book,
    ];
  } else if (kind === "day5") {
    subject = "The strengths your business runs on";
    preview = "What still depends on you is also what the business trusts you with.";
    const f = r.followUp;
    const opening = f.returns
      ? `You told us that ${f.returns} still ${f.verb} on you. It's easy to read that as a problem. It's also a measure of what the business trusts you with.`
      : `You told us nothing in particular depends on you that someone else could handle. Your answers show the business running on ${f.strengthsList}.`;
    blocks = [
      hi,
      { p: opening },
      ...r.part4.lines.map((line) => ({ p: line })),
      {
        p: "Where a strength sits matters as much as the strength itself. If you'd like to explore where yours would do more for you, a results call is a good place to start.",
      },
      ...full,
      book,
    ];
  } else if (kind === "day9") {
    subject = "Your results call";
    preview = "The last email in this series.";
    blocks = [
      hi,
      { p: "This is the last email in this series." },
      {
        p: "If you'd like to talk your results through, request a call with a TEL founder. If it's right for you, a 60-minute results analysis on Zoom then covers three things: where you want to take the business, what has stood in the way so far, and whether TEL's methodology is what you need to overcome those obstacles. You leave with a clear understanding of what needs to change, whether or not you work with TEL.",
      },
      ...full,
      book,
      { before: "If now isn't the right time, your results are still here: ", link: SEE, href: links.results },
    ];
  } else {
    // Her call request confirmation (spec: repeats when the founder will call, links back to the notes page).
    const when = call ? callTimePhrase(call.times) : "";
    subject = COPY.call.done.replace(/\.$/, "");
    preview = "A TEL founder will phone you within one business day.";
    blocks = [
      hi,
      {
        p: `A TEL founder will phone you${call ? ` on ${formatPhone(call.phone)}` : ""} within one business day${when ? `, ${when},` : ""} to clarify your results and talk through whether a 60-minute results analysis on Zoom is right for you.`,
      },
      {
        p: "Before your call, you're welcome to note down one real situation connected to your results. These questions are optional, and a few notes are enough to help the founder make the most of your call.",
      },
      { button: "Add notes for your call", href: links.call },
      { before: "Your results are still here: ", link: SEE, href: links.results },
    ];
  }

  return { subject, preview, html: renderHtml(blocks, preview, links), text: renderText(blocks, links) };
}

/** Everything info@ needs about one prospect. Built from her stored row in server/notify.ts. */
export interface ProspectSummary {
  firstName: string;
  email: string;
  phone: string | null;
  /** Already formatted in Sydney time. */
  completedAt: string;
  consent: boolean;
  source: string | null;
  goal: string;
  instinct: string;
  dependsOn: string;
  effortReturn: string;
  resultType: Results["type"];
  resultHeading: string;
  areas: { lead: number; design: number; operate: number };
  focusAreas: string | null;
  resultsUrl: string;
  call?: { times: string[]; topic: string | null };
  notes?: { label: string; answer: string }[];
}

const TYPE_LABEL: Record<Results["type"], string> = {
  one: "One clear area",
  multi: "More than one area",
  strong: "Strong across all three",
  uneven: "Uneven, no single area",
};

/** Internal emails to info@ (spec: "Completion notification" and the call request notification). */
export function buildNotification(kind: NotifyKind, s: ProspectSummary): { subject: string; html: string; text: string } {
  const subject =
    kind === "notify_new"
      ? `New diagnostic: ${s.firstName} · ${TYPE_LABEL[s.resultType]}`
      : kind === "notify_call"
        ? `Call request: ${s.firstName}${s.phone ? ` · ${s.phone}` : ""}`
        : `Call notes: ${s.firstName}`;
  const intro =
    kind === "notify_new"
      ? `${s.firstName} has just completed the Freedom By Design Diagnostic.`
      : kind === "notify_call"
        ? `${s.firstName} has requested a results call. Phone her within one business day.`
        : `${s.firstName} has sent notes for her results call.`;

  const rows: [string, string][] = [];
  if (kind === "notify_call" && s.call) {
    rows.push(["Best time to call", s.call.times.join(", ") || "Not given"]);
    rows.push(["Wants to talk through", s.call.topic ?? "Not given"]);
  }
  rows.push(
    ["Name", s.firstName],
    ["Email", s.email],
    ["Mobile", s.phone ?? "Not given"],
    ["Completed", s.completedAt],
    ["Follow-up emails", s.consent ? "Yes, consented" : "No"],
    ["Source", s.source ?? "Direct"],
    ["Result", `${TYPE_LABEL[s.resultType]}: ${s.resultHeading}`],
    ["Area totals", `Lead ${s.areas.lead} · Design ${s.areas.design} · Operate ${s.areas.operate}`],
    ["Focus areas", s.focusAreas ?? "None"],
    ["Wants to make happen (C01)", s.goal],
    ["Greatest value (C02)", s.instinct],
    ["Still depends on her (C03)", s.dependsOn],
    ["Effort and return (C04)", s.effortReturn],
  );
  const notes = kind === "notify_notes" ? (s.notes ?? []).filter((n) => n.answer.trim()) : [];

  const td = `font-family:${SANS};font-size:14px;line-height:1.6;color:#060708;padding:6px 12px 6px 0;vertical-align:top`;
  const cell = (label: string, value: string, href?: string) =>
    `<tr><td style="${td};color:#5b6070;white-space:nowrap">${esc(label)}</td><td style="${td}">${href ? `<a href="${esc(href)}" style="color:#7B4444">${esc(value)}</a>` : esc(value)}</td></tr>`;
  const hrefFor = (label: string, value: string) =>
    label === "Email" ? `mailto:${value}` : label === "Mobile" && s.phone ? `tel:${s.phone.replace(/\s/g, "")}` : undefined;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:24px;background:#ffffff">
<p style="font-family:${SANS};font-size:15px;line-height:1.6;color:#060708;margin:0 0 18px">${esc(intro)}</p>
${notes.map((n) => `<p style="font-family:${SANS};font-size:14px;line-height:1.6;color:#060708;margin:0 0 14px"><b>${esc(n.label)}</b><br>${esc(n.answer).replace(/\n/g, "<br>")}</p>`).join("")}
<table role="presentation" cellpadding="0" cellspacing="0">${rows.map(([l, v]) => cell(l, v, hrefFor(l, v))).join("")}</table>
<p style="font-family:${SANS};font-size:14px;margin:20px 0 0"><a href="${esc(s.resultsUrl)}" style="color:#7B4444">Open her results</a></p>
</body></html>`;
  const text = [
    intro,
    ...notes.map((n) => `${n.label}\n${n.answer}`),
    rows.map(([l, v]) => `${l}: ${v}`).join("\n"),
    `Her results: ${s.resultsUrl}`,
  ].join("\n\n");
  return { subject, html, text };
}

/** Day 2 paragraph for her C04 answer. A pointer that's empty drops the sentence that names it. */
export function effortParagraph(r: Results): string {
  const { timePointer: time, moneyPointer: money, c4 } = r.followUp;
  const look = (parts: (string | null)[]) => {
    const named = parts.filter(Boolean) as string[];
    return named.length ? ` Your answers pointed to where to look: ${named.join(" and ")}.` : "";
  };
  if (c4 === 0)
    return `The business is asking more of you than it returns, in money and in time.${look([time, money])} When both are true, the useful question isn't how to work harder. It's what the business needs you for that it shouldn't.`;
  if (c4 === 1)
    return `The business is paying its way, but your hours are still part of the price.${look([time])} The useful question is which of those hours the business genuinely needs from you.`;
  if (c4 === 2)
    return `You have the time, but the return hasn't followed yet.${look([money])} The useful question is whether your effort is going where the business earns most.`;
  return "Your effort and return feel balanced. The useful question is what keeps it that way as the business grows, and what would put it at risk.";
}

function lowerFirst(s: string) {
  return s.charAt(0).toLowerCase() + s.slice(1);
}

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const SERIF = "'Playfair Display', Georgia, 'Times New Roman', serif";
const SANS = "Montserrat, 'Helvetica Neue', Arial, sans-serif";

function renderHtml(blocks: Block[], preview: string, links: EmailLinks): string {
  const body = blocks
    .map((b) => {
      if ("button" in b)
        return `<tr><td style="padding:12px 0 28px"><a href="${esc(b.href)}" style="display:inline-block;background:#A07848;color:#F6F1E9;font-family:${SANS};font-size:12px;letter-spacing:0.14em;text-transform:uppercase;text-decoration:none;padding:15px 30px">${esc(b.button)}</a></td></tr>`;
      if ("link" in b)
        return `<tr><td style="padding:0 0 18px;font-family:${SANS};font-size:16px;line-height:1.75;color:#060708">${esc(b.before)}<a href="${esc(b.href)}" style="color:#7B4444">${esc(b.link)}</a></td></tr>`;
      return `<tr><td style="padding:0 0 18px;font-family:${SANS};font-size:16px;line-height:1.75;color:#060708">${esc(b.p)}</td></tr>`;
    })
    .join("");
  const unsub = links.unsubscribe
    ? `<br><a href="${esc(links.unsubscribe)}" style="color:#5b6070">Unsubscribe</a>`
    : "";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>The Elevated Leader</title></head>
<body style="margin:0;padding:0;background:#F6F1E9">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F6F1E9"><tr><td align="center" style="padding:40px 20px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
<tr><td style="padding:0 0 28px;border-bottom:1px solid #D4C7B7;font-family:${SERIF};font-size:20px;color:#060708">The Elevated Leader</td></tr>
<tr><td style="height:32px"></td></tr>
${body}
<tr><td style="padding:8px 0 0;font-family:${SERIF};font-size:18px;color:#060708">The Elevated Leader</td></tr>
<tr><td style="padding:40px 0 0;border-top:1px solid #D4C7B7"></td></tr>
<tr><td style="font-family:${SANS};font-size:12px;line-height:1.7;color:#5b6070">You're receiving this because you completed the Freedom By Design Diagnostic.${unsub}</td></tr>
</table></td></tr></table></body></html>`;
}

function renderText(blocks: Block[], links: EmailLinks): string {
  const lines = blocks.map((b) => {
    if ("button" in b) return `${b.button}: ${b.href}`;
    if ("link" in b) return `${b.before}${b.href}`;
    return b.p;
  });
  lines.push("The Elevated Leader", "", "You're receiving this because you completed the Freedom By Design Diagnostic.");
  if (links.unsubscribe) lines.push(`Unsubscribe: ${links.unsubscribe}`);
  return lines.join("\n\n");
}
