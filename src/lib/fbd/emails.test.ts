// Checks the four emails against spec v2.5. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildResults } from "./engine.ts";
import { buildEmail, buildNotification, effortParagraph, type ProspectSummary } from "./emails.ts";
import { callTimePhrase } from "./content.ts";
import { formatPhone, normalisePhone } from "./phone.ts";
import { C03_NONE, COPY } from "./content.ts";

const KATE = {
  answers: [2, 2, 1, 2, 3, 2, 3, 3, 3, 3, 3, 3, 3, 2, 3, 3, 3, 3, 1, 2, 1, 2, 1, 2, 3, 3, 2],
  c1: 3,
  c2: 0,
  c3: [1, 4, 5],
  c4: 1,
  firstName: "Kate",
};
const LINKS = { results: "https://x.test/results/1", call: "https://x.test/results/1?call=1", unsubscribe: "https://x.test/unsubscribe?id=1" };

test("Day 0 carries the five summary lines and both buttons", () => {
  const r = buildResults(KATE);
  const e = buildEmail("day0", r, { ...LINKS, unsubscribe: null }, false);
  assert.equal(e.subject, "Your Freedom By Design results");
  assert.match(e.text, /^Hi Kate,/);
  assert.ok(e.text.includes(`Your instinct and your answers: ${r.email.instinct}`));
  assert.ok(e.text.includes(`Where the business still relies on you most: ${r.email.relies}`));
  assert.ok(e.text.includes("See your full results: https://x.test/results/1"));
  assert.ok(e.text.includes("Request my results call: https://x.test/results/1?call=1"));
  assert.ok(!e.text.includes("Unsubscribe"));
});

test("Day 2 names her answer and only the pointers she has", () => {
  const r = buildResults(KATE); // C04 option 2: time pointer only
  const e = buildEmail("day2", r, LINKS, false);
  assert.ok(e.text.includes("you told us: enough pay and profit, but little or no time freedom."));
  assert.ok(effortParagraph(r).startsWith("The business is paying its way"));
  assert.ok(effortParagraph(r).includes("Your answers pointed to where to look: "));
  assert.ok(e.text.includes("Unsubscribe: https://x.test/unsubscribe?id=1"));
  const balanced = buildResults({ ...KATE, c4: 3 });
  assert.ok(effortParagraph(balanced).startsWith("Your effort and return feel balanced."));
});

test("Day 2 drops the pointer sentence when there's nothing to point to", () => {
  const r = buildResults({ ...KATE, c4: 0 });
  const p = effortParagraph({ ...r, followUp: { ...r.followUp, timePointer: null, moneyPointer: null } });
  assert.ok(!p.includes("pointed to"));
  assert.ok(p.includes("When both are true"));
});

test("Day 5 opening, with choices and with None of these", () => {
  const r = buildResults(KATE);
  assert.ok(buildEmail("day5", r, LINKS, false).text.includes(`You told us that ${r.followUp.returns} still ${r.followUp.verb} on you.`));
  const none = buildResults({ ...KATE, c3: [C03_NONE] });
  assert.ok(buildEmail("day5", none, LINKS, false).text.includes("You told us nothing in particular depends on you that someone else could handle. Your answers show the business running on "));
});

test("Places-full line appears before the button in Days 2, 5 and 9 only", () => {
  const r = buildResults(KATE);
  for (const kind of ["day2", "day5", "day9"] as const) {
    const t = buildEmail(kind, r, LINKS, true).text;
    assert.ok(t.indexOf(COPY.placesFull) > -1 && t.indexOf(COPY.placesFull) < t.indexOf("Request my results call"));
  }
  assert.ok(!buildEmail("day0", r, LINKS, true).text.includes(COPY.placesFull));
});

test("HTML escapes her name", () => {
  const r = buildResults({ ...KATE, firstName: "<b>Kate</b>" });
  assert.ok(buildEmail("day9", r, LINKS, false).html.includes("Hi &lt;b&gt;Kate&lt;/b&gt;,"));
});

test("Day 0 and Day 9 offer a call, then the results analysis on Zoom", () => {
  const r = buildResults(KATE);
  const d0 = buildEmail("day0", r, LINKS, false).text;
  assert.ok(d0.includes("request a call with a TEL founder to clarify your results"));
  assert.ok(d0.includes("Requesting a call doesn't commit you to anything."));
  assert.ok(!/book/i.test(d0));
  assert.ok(buildEmail("day9", r, LINKS, false).text.includes("a 60-minute results analysis on Zoom then covers three things"));
});

test("Call confirmation repeats her number and the time of day, with no unsubscribe", () => {
  const r = buildResults(KATE);
  const e = buildEmail("call", r, { ...LINKS, unsubscribe: null }, false, { phone: "0412345678", times: ["Evening", "Morning"] });
  assert.equal(e.subject, "Your call request is in");
  assert.ok(e.text.includes("A TEL founder will phone you on 0412 345 678 within one business day, in the morning or evening, to clarify"));
  assert.ok(e.text.includes("Add notes for your call: https://x.test/results/1?call=1"));
  assert.ok(!e.text.includes("Unsubscribe"));
});

const PROSPECT: ProspectSummary = {
  firstName: "Kate",
  email: "kate@example.com",
  phone: "+61412345678",
  completedAt: "1 Dec 2026, 7:13 am Sydney time",
  consent: true,
  source: "guide / email",
  goal: "Growth",
  instinct: "Developing how I lead",
  dependsOn: "Decisions that fall outside the routine",
  effortReturn: "Enough pay and profit, but little or no time freedom",
  resultType: "one",
  resultHeading: "Your instinct and your answers agree",
  areas: { lead: 26, design: 26, operate: 17 },
  focusAreas: "how you lead",
  resultsUrl: "https://x.test/results/1",
};

test("info@ notifications carry her details and never reach her", () => {
  const n = buildNotification("notify_new", PROSPECT);
  assert.equal(n.subject, "New diagnostic: Kate · One clear area");
  assert.ok(n.text.includes("Mobile: +61412345678"));
  assert.ok(n.text.includes("Area totals: Lead 26 · Design 26 · Operate 17"));
  assert.ok(n.html.includes('href="tel:+61412345678"'));
  assert.ok(buildNotification("notify_new", { ...PROSPECT, phone: "0412 345 678" }).html.includes('href="tel:0412345678"'));
  const c = buildNotification("notify_call", { ...PROSPECT, call: { times: ["Morning"], topic: null } });
  assert.equal(c.subject, "Call request: Kate · +61412345678");
  assert.ok(c.text.startsWith("Kate has requested a results call. Phone her within one business day."));
  assert.ok(c.text.includes("Best time to call: Morning"));
  const notes = buildNotification("notify_notes", { ...PROSPECT, notes: [{ label: "A real situation.", answer: "A <late> invoice" }, { label: "What it cost.", answer: "" }] });
  assert.ok(notes.html.includes("A &lt;late&gt; invoice"));
  assert.ok(!notes.text.includes("What it cost."));
});

test("Mobile numbers and call times", () => {
  assert.equal(normalisePhone("0412 345 678"), "0412345678");
  assert.equal(normalisePhone("+61 (412) 345-678"), "+61412345678");
  assert.equal(normalisePhone("12345"), null);
  assert.equal(normalisePhone("call me"), null);
  assert.equal(formatPhone("0412345678"), "0412 345 678");
  assert.equal(formatPhone("+61412345678"), "+61 412 345 678");
  assert.equal(formatPhone("+44 7700 900123"), "+447700900123");
  assert.equal(callTimePhrase(["Afternoon"]), "in the afternoon");
  assert.equal(callTimePhrase(["Evening", "Afternoon", "Morning"]), "in the morning, afternoon or evening");
});
