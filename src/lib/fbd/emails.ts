// The four diagnostic emails (spec v2.5, "Emails"). Pure functions: given results and links,
// they return the subject, preview, HTML and plain text. Sending lives in server/mail.ts.
import type { Results } from "./engine.ts";
import { COPY } from "./content.ts";

export type EmailKind = "day0" | "day2" | "day5" | "day9";

export interface EmailLinks {
  results: string;
  book: string;
  /** Present when she can unsubscribe (every consented email). */
  unsubscribe: string | null;
}

export interface EmailContent {
  subject: string;
  preview: string;
  html: string;
  text: string;
}

type Block = { p: string } | { button: string; href: string } | { link: string; before: string; href: string };

const BOOK = "Book my results call";
const SEE = "See your full results";

export function buildEmail(kind: EmailKind, r: Results, links: EmailLinks, placesFull: boolean): EmailContent {
  const hi = { p: `Hi ${r.firstName},` };
  const full: Block[] = placesFull ? [{ p: COPY.placesFull }] : [];
  const book: Block = { button: BOOK, href: links.book };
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
        p: "If you'd like to talk them through, you can book a 60-minute video call with a TEL founder. It covers where you want to take the business, what has stood in the way so far, and whether TEL's methodology is what you need to overcome those obstacles. Booking doesn't commit you to anything.",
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
        p: "These are exactly the questions a results call is for. It's 60 minutes on video, built from your results, and you leave with a clear understanding of what needs to change, whether or not you work with TEL.",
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
  } else {
    subject = "Your results call";
    preview = "The last email in this series.";
    blocks = [
      hi,
      { p: "This is the last email in this series." },
      {
        p: "If you'd like to talk your results through, a 60-minute video call with a TEL founder covers three things: where you want to take the business, what has stood in the way so far, and whether TEL's methodology is what you need to overcome those obstacles. You leave with a clear understanding of what needs to change, whether or not you work with TEL.",
      },
      ...full,
      book,
      { before: "If now isn't the right time, your results are still here: ", link: SEE, href: links.results },
    ];
  }

  return { subject, preview, html: renderHtml(blocks, preview, links), text: renderText(blocks, links) };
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
