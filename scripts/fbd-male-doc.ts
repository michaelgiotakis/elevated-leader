// Builds "Freedom By Design Diagnostic: Build Specification v2.5 Male" from the live copy, so the
// doc always matches the site. Run: node scripts/fbd-male-doc.ts > out.html
// Every row shows the original (women's) wording beside the men's wording on /m.
import { PACK_M } from "../src/lib/fbd/content-m.ts";
import { PACK_W } from "../src/lib/fbd/text-w.ts";
import { STATEMENTS, DISPLAY_ORDER, DIMENSIONS } from "../src/lib/fbd/content.ts";
import { CHANGES } from "./fbd-male-changes.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** A function's wording with its placeholders shown, e.g. "You told us {instinct}". */
function show(v: unknown): string {
  if (typeof v === "function") {
    const params = (v.toString().match(/^\(?([^)=]*)\)?\s*=>/)?.[1] ?? "").split(",").map((p) => p.trim()).filter(Boolean);
    return String((v as (...a: string[]) => unknown)(...params.map((p) => `{${p}}`)));
  }
  return String(v ?? "");
}

type Row = [string, unknown, unknown];
const table = (rows: Row[]) =>
  `<table border="1" cellpadding="5"><tr><th>Where</th><th>Original (women)</th><th>Men (/m)</th></tr>
${rows
  .map(([where, w, m]) => {
    const a = show(w);
    const b = show(m);
    return `<tr><td>${esc(where)}</td><td>${esc(a)}</td><td${a === b ? "" : ' bgcolor="#fff2cc"'}>${esc(b)}</td></tr>`;
  })
  .join("\n")}
</table>`;

/** Rows for every string key of an object, with nested keys joined by " › ". */
function rowsOf(w: Record<string, unknown>, m: Record<string, unknown>, prefix = ""): Row[] {
  return Object.keys(w).flatMap((k) => {
    const wv = w[k];
    const mv = m[k];
    const where = prefix ? `${prefix} › ${k}` : k;
    if (wv && typeof wv === "object" && !Array.isArray(wv)) return rowsOf(wv as Record<string, unknown>, mv as Record<string, unknown>, where);
    if (Array.isArray(wv)) {
      const ms = mv as unknown[];
      const flat = (x: unknown) => (Array.isArray(x) ? x.join(" — ") : x);
      return wv.map((x, i) => [`${where} ${i + 1}`, flat(x), flat(ms[i])] as Row);
    }
    return [[where, wv, mv] as Row];
  });
}

const W = PACK_W;
const M = PACK_M;
const sections: [string, string][] = [];
const add = (h: string, body: string) => sections.push([h, body]);

add(
  "Change log",
  `<p>Newest first. Every change to the men's version is listed here as it goes live.</p>
<table border="1" cellpadding="5"><tr><th>Date</th><th>Change</th></tr>
${CHANGES.map(([d, c]) => `<tr><td>${esc(d)}</td><td>${esc(c)}</td></tr>`).join("\n")}
</table>`,
);

add(
  "How the men's version works",
  `<ul>
<li><b>Address:</b> diagnostic.theelevatedleader.com.au/m. No new DNS records: it is a path on the existing subdomain. Men never see the main site.</li>
<li><b>Same engine:</b> the 27 statements measure exactly what the original measures, so scoring, result types, dimensions and area totals are identical. Only the wording changes.</li>
<li><b>Same systems:</b> answers save to the same Supabase table, tagged audience = m. Results links, the call request, notes and the Day 0, 2, 5 and 9 emails all run in the men's wording and look.</li>
<li><b>info@ notifications:</b> subjects start with [Men], include "Version: Men", and say him/his.</li>
<li><b>Look:</b> near-black and charcoal, bold sans-serif headings, and an accent that changes by section so it never feels flat: amber (opening and priorities), blue (how the business runs), rust (how it's set up), green (how you lead, email screen), with results parts in amber, blue, rust and green. Emails are dark with an amber button.</li>
<li><b>Imagery:</b> the landing hero is an AI-generated photo (OpenRouter, Gemini 3 Pro Image) of an exhausted tradie in his ute in the driveway at dusk, still on the phone, house lights behind him: home, but the day hasn't let go. The four section colours run along the top of it.</li>
<li><b>Sender and sign-off:</b> The Elevated Leader &lt;info@theelevatedleader.com.au&gt;, as for the original.</li>
</ul>`,
);

add("Landing page and page frame", table([...rowsOf(W.COPY.landing, M.COPY.landing, "Landing"), ["Header label", W.COPY.header, M.COPY.header], ["Footer", W.COPY.footer, M.COPY.footer]]));

if (M.LANDING) {
  const L = M.LANDING;
  const only = (rows: [string, unknown][]) => table(rows.map(([w, m]) => [w, "(not on the original)", m] as Row));
  add(
    "Landing page: one-page sales layout (men only)",
    `<p>The men's landing is a one-page pitch for people who arrive cold from a text or email. The photo panel text above is no longer shown on /m. Hidden until supplied: the founder line and an owner quote. Link preview: "Is your business still running through you?" / "Free 10-minute check for business owners. Results straight away." with the driveway photo.</p>` +
      only([
        ["Founder line", L.from ?? "(hidden until founder name, photo and numbers are supplied)"],
        ["Find out: title", L.findTitle],
        ...L.bullets.map((b, i) => [`Find out ${i + 1}`, b] as [string, unknown]),
        ["Example: heading", L.exampleHeading],
        ["Example: label", L.example.label],
        ["Example: title", L.example.title],
        ["Example: subtitle", L.example.subtitle],
        ...L.example.rows.map((r, i) => [`Example row ${i + 1}`, `${r.area} — ${r.line} — ${r.level}`] as [string, unknown]),
        ["Example: insight (blurred)", L.example.insight],
        ["Example: caption", L.example.caption],
        ["How it works: heading", L.howHeading],
        ...L.steps.map((s, i) => [`Step ${i + 1}`, `${s.title} — ${s.body}`] as [string, unknown]),
        ["Owner quote", L.quote ? `"${L.quote.text}" — ${L.quote.who}` : "(hidden until we have a real one)"],
        ["Closing heading", L.closeHeading],
        ["Closing line", L.closeMeta],
      ]),
  );
}

add(
  "Your priorities (C01 and C02)",
  table([
    ...rowsOf(W.COPY.c01, M.COPY.c01, "C01"),
    ...W.C01.flatMap((o, i) => rowsOf(o as unknown as Record<string, unknown>, M.C01[i] as unknown as Record<string, unknown>, `C01 option ${i + 1}`)),
    ...rowsOf(W.COPY.c02, M.COPY.c02, "C02"),
    ...W.C02.flatMap((o, i) => rowsOf(o as unknown as Record<string, unknown>, M.C02[i] as unknown as Record<string, unknown>, `C02 option ${i + 1}`)),
  ]),
);

add(
  "The 27 statements",
  `<p>Shown in display order. Q01–Q03 are reverse-scored in both versions.</p>` +
    table([
      ...rowsOf(
        { period: W.COPY.statements.period, intro: W.COPY.statements.intro, note: W.COPY.statements.note, counter: W.COPY.statements.counter },
        { period: M.COPY.statements.period, intro: M.COPY.statements.intro, note: M.COPY.statements.note, counter: M.COPY.statements.counter },
        "Statements screen",
      ),
      ...W.SCALE.map((s, i) => [`Answer ${i + 1}`, s, M.SCALE[i]] as Row),
      ...DISPLAY_ORDER.map((id, n) => [`${n + 1}. Q${String(id + 1).padStart(2, "0")}`, STATEMENTS[id], M.STATEMENTS[id]] as Row),
    ]),
);

add(
  "Two final questions (C03 and C04)",
  table([
    ...rowsOf(W.COPY.c03, M.COPY.c03, "C03"),
    ...W.C03.flatMap((o, i) => rowsOf(o as unknown as Record<string, unknown>, M.C03[i] as unknown as Record<string, unknown>, `C03 option ${i + 1}`)),
    ["C03 none", W.C03_NONE_LABEL, M.C03_NONE_LABEL],
    ...rowsOf(W.COPY.c04, M.COPY.c04, "C04"),
    ...W.C04.map((s, i) => [`C04 option ${i + 1}`, s, M.C04[i]] as Row),
  ]),
);

add("Email screen", table(rowsOf(W.COPY.email, M.COPY.email, "Email screen")));

add(
  "Results page",
  table([
    ...rowsOf(W.PAGE as unknown as Record<string, unknown>, M.PAGE as unknown as Record<string, unknown>, "Page"),
    ...rowsOf(W.AREA_BANDS, M.AREA_BANDS, "Reliance scale"),
    ...W.AREA.map((a, i) => [`Area ${i + 1}`, a, M.AREA[i]] as Row),
    ...W.AREA_IN.map((a, i) => [`Area (in) ${i + 1}`, a, M.AREA_IN[i]] as Row),
    ...DIMENSIONS.map((d, i) => [`Dimension: ${d.name}`, W.DIMENSION_LINES[i], M.DIMENSION_LINES[i]] as Row),
    ["Places open", W.COPY.placesOpen, M.COPY.placesOpen],
    ["Places full", W.COPY.placesFull, M.COPY.placesFull],
    ["About your results", W.COPY.about, M.COPY.about],
  ]),
);

add("Results wording (filled in from her or his answers)", table(rowsOf(W.R as unknown as Record<string, unknown>, M.R as unknown as Record<string, unknown>, "Results")));

add("Practice phrases", table(W.PRACTICES.map((p, i) => [`Q${String(i + 1).padStart(2, "0")}`, p, M.PRACTICES[i]] as Row)));

add(
  "Call request page and confirmation",
  table([
    ...rowsOf(W.COPY.call as unknown as Record<string, unknown>, M.COPY.call as unknown as Record<string, unknown>, "Call"),
    ...W.CALL_TOPICS.map((t, i) => [`Topic ${i + 1}`, t, M.CALL_TOPICS[i]] as Row),
    ...W.PREP_QUESTIONS.flatMap((q, i) => [
      [`Prep ${i + 1} label`, q.label, M.PREP_QUESTIONS[i].label] as Row,
      [`Prep ${i + 1} question`, q.question, M.PREP_QUESTIONS[i].question] as Row,
    ]),
  ]),
);

add("Emails", table(rowsOf(W.E as unknown as Record<string, unknown>, M.E as unknown as Record<string, unknown>, "Email")));

const today = new Date().toLocaleDateString("en-AU", { timeZone: "Australia/Sydney", day: "numeric", month: "long", year: "numeric" });
process.stdout.write(`<!doctype html><html><head><meta charset="utf-8"><title>Freedom By Design Diagnostic: Build Specification v2.5 Male</title></head><body>
<h1>Freedom By Design Diagnostic: Build Specification v2.5 Male</h1>
<p>Updated ${esc(today)}. The men's version of the diagnostic, live at diagnostic.theelevatedleader.com.au/m. This doc is generated from the live copy, so it always matches the site. Shaded cells are wording that differs from the original.</p>
${sections.map(([h, b]) => `<h2>${esc(h)}</h2>\n${b}`).join("\n")}
</body></html>`);
