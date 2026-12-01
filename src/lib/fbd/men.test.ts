// The men's version (/m): same scoring, men's wording everywhere. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildResults, score } from "./engine.ts";
import { buildEmail, buildNotification } from "./emails.ts";
import { PACK_M } from "./content-m.ts";
import { PACK_W } from "./text-w.ts";
import { C03_NONE } from "./content.ts";

const KATE = {
  answers: [2, 2, 1, 2, 3, 2, 3, 3, 3, 3, 3, 3, 3, 2, 3, 3, 3, 3, 1, 2, 1, 2, 1, 2, 3, 3, 2],
  c1: 3,
  c2: 0,
  c3: [1, 4, 5],
  c4: 1,
  firstName: "Dave",
};
const LINKS = { results: "https://x.test/results/1", call: "https://x.test/results/1?call=1", unsubscribe: "https://x.test/unsubscribe?id=1" };

/** Every string in a pack, including what its functions produce. */
function allText(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (typeof value === "function") return allText((value as (...a: string[]) => unknown)("X", "Y", "Z"));
  if (Array.isArray(value)) return value.flatMap(allText);
  if (value && typeof value === "object") return Object.values(value).flatMap(allText);
  return [];
}

// Female terms and the soft words the brief asked to remove.
const BANNED = /\b(she|her|hers|herself|woman|women|female|feminine|lady|ladies|girl|journey|nurtur\w*|gentle|soft|cherish|empower(?!$)|content with|feel(s|ing)?\b(?! like)|you'd like to|we'd love|beautiful|graceful|thrive)\b/i;

test("Men's copy carries no female or soft wording", () => {
  const { E, ...rest } = PACK_M;
  // Pronouns for the internal info@ emails are deliberate; leave them out of the scan.
  const emails = Object.fromEntries(Object.entries(E).filter(([k]) => !["he", "him", "his", "audienceLabel"].includes(k)));
  // "Empower" is the methodology's dimension name, shared by both versions; it isn't shown as copy here.
  const hits = allText({ ...rest, E: emails }).filter((t) => BANNED.test(t));
  assert.deepEqual(hits, []);
});

test("Both versions have the same shape, so the scoring lines up", () => {
  for (const key of ["STATEMENTS", "PRACTICES", "SCALE", "DIMENSION_LINES", "AREA", "AREA_IN", "C01", "C02", "C03", "C04", "CALL_TOPICS", "PREP_QUESTIONS"] as const) {
    assert.equal(PACK_M[key].length, PACK_W[key].length, key);
  }
  assert.deepEqual(PACK_M.PREP_QUESTIONS.map((q) => q.key), PACK_W.PREP_QUESTIONS.map((q) => q.key));
  assert.equal(PACK_M.R.part3.length, 4);
  assert.equal(PACK_M.R.stoodSecond.length, 4);
});

test("Men's results use men's wording; the scores are identical", () => {
  const w = buildResults(KATE);
  const m = buildResults(KATE, PACK_M);
  assert.equal(m.type, w.type);
  assert.deepEqual(m.part2.areas.map((a) => a.markerPct), w.part2.areas.map((a) => a.markerPct));
  assert.equal(m.part3.heading, "The business pays, but it still owns your time");
  assert.ok(m.part1.body.startsWith("You told us the biggest difference would come from sharpening how you lead. Your answers point to how the business runs."));
  assert.ok(m.evidence[0].items[0].statement.startsWith("I do work others could do"));
  assert.equal(m.evidence[0].items[0].answer, "Sometimes");
  assert.deepEqual(score(KATE.answers).areas.map((a) => a.total), [26, 26, 17]);
  const none = buildResults({ ...KATE, c3: [C03_NONE] }, PACK_M);
  assert.equal(none.part2.c3Line, "You told us nothing much lands on you that someone else could handle.");
});

test("Men's emails: men's copy, dark theme, the same links", () => {
  const r = buildResults(KATE, PACK_M);
  const d0 = buildEmail("day0", r, { ...LINKS, unsubscribe: null }, false, undefined, PACK_M);
  assert.ok(d0.text.startsWith("Hi Dave,"));
  assert.ok(d0.text.includes("Your gut vs your answers: Your answers point somewhere else"));
  assert.ok(d0.text.includes("Request my results call: https://x.test/results/1?call=1"));
  assert.ok(d0.html.includes("background:#111316"));
  const c = buildEmail("call", r, { ...LINKS, unsubscribe: null }, false, { phone: "0412345678", times: ["Morning"] }, PACK_M);
  assert.ok(c.text.includes("One of our founders will call you on 0412 345 678 within one business day, in the morning, to go through your results"));
  for (const kind of ["day2", "day5", "day9"] as const) {
    const t = buildEmail(kind, r, LINKS, true, undefined, PACK_M).text;
    assert.ok(t.indexOf(PACK_M.COPY.placesFull) < t.indexOf("Request my results call"), kind);
    assert.ok(!BANNED.test(t), kind);
  }
});

test("info@ notifications for men are tagged and say him", () => {
  const n = buildNotification(
    "notify_call",
    {
      firstName: "Dave",
      email: "dave@example.com",
      phone: "0412 345 678",
      completedAt: "now",
      consent: false,
      source: null,
      goal: "Freedom",
      instinct: "Sharpening how I lead",
      dependsOn: "None of these",
      effortReturn: "x",
      resultType: "one",
      resultHeading: "h",
      areas: { lead: 1, design: 2, operate: 3 },
      focusAreas: null,
      resultsUrl: "https://x.test/results/1",
      call: { times: ["Evening"], topic: null },
    },
    PACK_M,
  );
  assert.equal(n.subject, "[Men] Call request: Dave · 0412 345 678");
  assert.ok(n.text.includes("Phone him within one business day."));
  assert.ok(n.text.includes("Version: Men"));
  assert.ok(n.text.includes("Still depends on him (C03)"));
});
