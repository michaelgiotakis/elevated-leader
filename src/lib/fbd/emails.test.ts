// Checks the four emails against spec v2.5. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildResults } from "./engine.ts";
import { buildEmail, effortParagraph } from "./emails.ts";
import { C03_NONE, COPY } from "./content.ts";

const KATE = {
  answers: [2, 2, 1, 2, 3, 2, 3, 3, 3, 3, 3, 3, 3, 2, 3, 3, 3, 3, 1, 2, 1, 2, 1, 2, 3, 3, 2],
  c1: 3,
  c2: 0,
  c3: [1, 4, 5],
  c4: 1,
  firstName: "Kate",
};
const LINKS = { results: "https://x.test/results/1", book: "https://x.test/results/1?book=1", unsubscribe: "https://x.test/unsubscribe?id=1" };

test("Day 0 carries the five summary lines and both buttons", () => {
  const r = buildResults(KATE);
  const e = buildEmail("day0", r, { ...LINKS, unsubscribe: null }, false);
  assert.equal(e.subject, "Your Freedom By Design results");
  assert.match(e.text, /^Hi Kate,/);
  assert.ok(e.text.includes(`Your instinct and your answers: ${r.email.instinct}`));
  assert.ok(e.text.includes(`Where the business still relies on you most: ${r.email.relies}`));
  assert.ok(e.text.includes("See your full results: https://x.test/results/1"));
  assert.ok(e.text.includes("Book my results call: https://x.test/results/1?book=1"));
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
    assert.ok(t.indexOf(COPY.placesFull) > -1 && t.indexOf(COPY.placesFull) < t.indexOf("Book my results call"));
  }
  assert.ok(!buildEmail("day0", r, LINKS, true).text.includes(COPY.placesFull));
});

test("HTML escapes her name", () => {
  const r = buildResults({ ...KATE, firstName: "<b>Kate</b>" });
  assert.ok(buildEmail("day9", r, LINKS, false).html.includes("Hi &lt;b&gt;Kate&lt;/b&gt;,"));
});
