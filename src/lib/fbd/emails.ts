// The diagnostic emails (spec, "Emails"), her call request confirmation, and the internal
// notifications to info@. Pure functions: given results and links, they return the subject,
// preview, HTML and plain text. Sending lives in server/mail.ts.
import type { Results } from "./engine.ts";
import { callTimePhrase } from "./content.ts";
import type { Pack } from "./pack.ts";
import { PACK_W } from "./text-w.ts";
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

export function buildEmail(
  kind: EmailKind,
  r: Results,
  links: EmailLinks,
  placesFull: boolean,
  call?: CallDetails,
  pack: Pack = PACK_W,
): EmailContent {
  const { E, COPY } = pack;
  const hi = { p: `Hi ${r.firstName},` };
  const full: Block[] = placesFull ? [{ p: COPY.placesFull }] : [];
  const book: Block = { button: COPY.call.button, href: links.call };
  let subject: string;
  let preview: string;
  let blocks: Block[];

  if (kind === "day0") {
    subject = E.day0.subject;
    preview = E.day0.preview;
    blocks = [
      hi,
      { p: E.day0.intro },
      { p: `${E.day0.instinct}: ${r.email.instinct}` },
      { p: `${E.day0.relies}: ${r.email.relies}` },
      { p: `${E.day0.effort}: ${r.email.effort}` },
      { p: `${E.day0.strengths}: ${r.email.strengths}` },
      { button: E.see, href: links.results },
      { p: E.day0.call },
      { ...book },
    ];
  } else if (kind === "day2") {
    subject = E.day2.subject;
    preview = E.day2.preview;
    blocks = [hi, { p: E.day2.told(lowerFirst(r.followUp.c4Answer)) }, { p: effortParagraph(r, pack) }, { p: E.day2.call }, ...full, book];
  } else if (kind === "day5") {
    subject = E.day5.subject;
    preview = E.day5.preview;
    const f = r.followUp;
    const opening = f.returns ? E.day5.opening(f.returns, f.verb) : pack.R.day5None(f.strengthsList);
    blocks = [hi, { p: opening }, ...r.part4.lines.map((line) => ({ p: line })), { p: E.day5.call }, ...full, book];
  } else if (kind === "day9") {
    subject = E.day9.subject;
    preview = E.day9.preview;
    blocks = [
      hi,
      { p: E.day9.last },
      { p: E.day9.call },
      ...full,
      book,
      { before: E.day9.notNow, link: E.see, href: links.results },
    ];
  } else {
    // The call request confirmation (spec: repeats when the founder will call, links back to the notes page).
    const when = call ? callTimePhrase(call.times) : "";
    subject = E.call.subject;
    preview = E.call.preview;
    blocks = [
      hi,
      { p: E.call.phone(call ? ` on ${formatPhone(call.phone)}` : "", when) },
      { p: E.call.notes },
      { button: E.call.notesButton, href: links.call },
      { before: E.call.results, link: E.see, href: links.results },
    ];
  }

  return { subject, preview, html: renderHtml(blocks, preview, links, pack), text: renderText(blocks, links, pack) };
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
export function buildNotification(
  kind: NotifyKind,
  s: ProspectSummary,
  pack: Pack = PACK_W,
): { subject: string; html: string; text: string } {
  const { him, his } = pack.E;
  const tag = pack.audience === "m" ? "[Men] " : "";
  const subject =
    tag +
    (kind === "notify_new"
      ? `New diagnostic: ${s.firstName} · ${TYPE_LABEL[s.resultType]}`
      : kind === "notify_call"
        ? `Call request: ${s.firstName}${s.phone ? ` · ${s.phone}` : ""}`
        : `Call notes: ${s.firstName}`);
  const intro =
    kind === "notify_new"
      ? `${s.firstName} has just completed the Freedom By Design Diagnostic.`
      : kind === "notify_call"
        ? `${s.firstName} has requested a results call. Phone ${him} within one business day.`
        : `${s.firstName} has sent notes for ${his} results call.`;

  const rows: [string, string][] = [];
  if (kind === "notify_call" && s.call) {
    rows.push(["Best time to call", s.call.times.join(", ") || "Not given"]);
    rows.push(["Wants to talk through", s.call.topic ?? "Not given"]);
  }
  rows.push(
    ["Version", pack.E.audienceLabel],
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
    [`Still depends on ${him} (C03)`, s.dependsOn],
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
<p style="font-family:${SANS};font-size:14px;margin:20px 0 0"><a href="${esc(s.resultsUrl)}" style="color:#7B4444">Open ${his} results</a></p>
</body></html>`;
  const text = [
    intro,
    ...notes.map((n) => `${n.label}\n${n.answer}`),
    rows.map(([l, v]) => `${l}: ${v}`).join("\n"),
    `Results: ${s.resultsUrl}`,
  ].join("\n\n");
  return { subject, html, text };
}

/** Day 2 paragraph for the C04 answer. A pointer that's empty drops the sentence that names it. */
export function effortParagraph(r: Results, pack: Pack = PACK_W): string {
  const { E } = pack;
  const { timePointer: time, moneyPointer: money, c4 } = r.followUp;
  const look = (parts: (string | null)[]) => {
    const named = parts.filter(Boolean) as string[];
    return named.length ? ` ${E.effort.look} ${named.join(" and ")}.` : "";
  };
  if (c4 === 0) return E.effort.p0(look([time, money]));
  if (c4 === 1) return E.effort.p1(look([time]));
  if (c4 === 2) return E.effort.p2(look([money]));
  return E.effort.p3;
}

function lowerFirst(s: string) {
  return s.charAt(0).toLowerCase() + s.slice(1);
}

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const SERIF = "'Playfair Display', Georgia, 'Times New Roman', serif";
const SANS = "Montserrat, 'Helvetica Neue', Arial, sans-serif";

/** Email colours: the women's ivory and bronze; the men's near-black with a hi-vis amber button. */
const EMAIL_THEME = {
  w: { bg: "#F6F1E9", text: "#060708", muted: "#5b6070", rule: "#D4C7B7", link: "#7B4444", button: "#A07848", buttonText: "#F6F1E9", scheme: "light only" },
  m: { bg: "#111316", text: "#EDEBE6", muted: "#9AA0A8", rule: "#2A2F36", link: "#F2A93B", button: "#F2A93B", buttonText: "#0B0C0E", scheme: "dark only" },
} as const;

function renderHtml(blocks: Block[], preview: string, links: EmailLinks, pack: Pack): string {
  const t = EMAIL_THEME[pack.audience];
  const body = blocks
    .map((b) => {
      if ("button" in b)
        return `<tr><td style="padding:12px 0 28px"><a href="${esc(b.href)}" style="display:inline-block;background:${t.button};color:${t.buttonText};font-family:${SANS};font-size:12px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;text-decoration:none;padding:15px 30px">${esc(b.button)}</a></td></tr>`;
      if ("link" in b)
        return `<tr><td style="padding:0 0 18px;font-family:${SANS};font-size:16px;line-height:1.75;color:${t.text}">${esc(b.before)}<a href="${esc(b.href)}" style="color:${t.link}">${esc(b.link)}</a></td></tr>`;
      return `<tr><td style="padding:0 0 18px;font-family:${SANS};font-size:16px;line-height:1.75;color:${t.text}">${esc(b.p)}</td></tr>`;
    })
    .join("");
  const unsub = links.unsubscribe ? `<br><a href="${esc(links.unsubscribe)}" style="color:${t.muted}">Unsubscribe</a>` : "";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="${t.scheme}"><title>The Elevated Leader</title></head>
<body style="margin:0;padding:0;background:${t.bg}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${t.bg}"><tr><td align="center" style="padding:40px 20px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
<tr><td style="padding:0 0 28px;border-bottom:1px solid ${t.rule};font-family:${SERIF};font-size:20px;color:${t.text}">The Elevated Leader</td></tr>
<tr><td style="height:32px"></td></tr>
${body}
<tr><td style="padding:8px 0 0;font-family:${SERIF};font-size:18px;color:${t.text}">${esc(pack.E.signOff)}</td></tr>
<tr><td style="padding:40px 0 0;border-top:1px solid ${t.rule}"></td></tr>
<tr><td style="font-family:${SANS};font-size:12px;line-height:1.7;color:${t.muted}">${esc(pack.E.footer)}${unsub}</td></tr>
</table></td></tr></table></body></html>`;
}

function renderText(blocks: Block[], links: EmailLinks, pack: Pack): string {
  const lines = blocks.map((b) => {
    if ("button" in b) return `${b.button}: ${b.href}`;
    if ("link" in b) return `${b.before}${b.href}`;
    return b.p;
  });
  lines.push(pack.E.signOff, "", pack.E.footer);
  if (links.unsubscribe) lines.push(`Unsubscribe: ${links.unsubscribe}`);
  return lines.join("\n\n");
}
