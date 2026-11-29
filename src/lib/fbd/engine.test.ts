// Regression tests for the scoring engine. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildResults, dimensionMarker, areaMarker, joinList, score, validate } from "./engine.ts";
import { C03_NONE } from "./content.ts";

// The clickable preview's sample answers ("Kate").
const KATE = {
  answers: [2, 2, 1, 2, 3, 2, 3, 3, 3, 3, 3, 3, 3, 2, 3, 3, 3, 3, 1, 2, 1, 2, 1, 2, 3, 3, 2],
  c1: 3,
  c2: 0,
  c3: [1, 4, 5],
  c4: 1,
  firstName: "Kate",
};

// Best possible answers: 4s, and 1s on the reverse-scored Q01–Q03.
const STRONG = { ...KATE, answers: KATE.answers.map((_, i) => (i <= 2 ? 1 : 4)), c3: [C03_NONE], c4: 3 };

test("Kate: one area (how the business operates), instinct differs", () => {
  const s = score(KATE.answers);
  assert.equal(s.type, "one");
  assert.equal(s.primary, 2);
  assert.deepEqual(s.areas.map((a) => a.total), [26, 26, 17]);
  assert.deepEqual(s.eligible, [2]);
  assert.deepEqual(s.focus, [18, 20]);
  assert.deepEqual(s.strengths, [2]);
  assert.equal(s.timePointer, 18);
  assert.equal(s.moneyPointer, 13);

  const r = buildResults(KATE);
  assert.equal(r.part1.heading, "Your answers point somewhere different");
  assert.match(r.part1.body, /Your answers point to how the business operates\./);
  assert.equal(
    r.part2.main,
    "Of the three areas, the business relies on you most in how it operates. Your answers show this most clearly in:",
  );
  assert.deepEqual(r.part2.bullets, ["recurring work progressing without chasing", "team members handling disruptions without you"]);
  assert.equal(
    r.part2.c3Line,
    "You also told us that problems others get stuck on, key client relationships and following up to keep work moving still depend on you, even though someone else could handle them.",
  );
  assert.equal(r.part2.areas[2].tag, "Your starting point");
  assert.equal(r.part2.areas[2].band, "Relies heavily on you");
  assert.deepEqual(r.part2.areas[2].dimensions.map((d) => d.tag), ["Look here first", "Look here first", null]);
  // Presence has a signal outside the starting area: rosewood marker, no tag.
  assert.equal(r.part2.areas[0].dimensions[1].lookHere, true);
  assert.equal(r.part2.areas[0].dimensions[1].tag, null);

  assert.equal(r.part3.heading, "The business rewards you, but it still needs your time");
  assert.deepEqual(r.part3.bullets, ["recurring work progressing without chasing"]);
  assert.equal(
    r.part4.lines[0],
    "Your problem-solving. The business relies on it for problems others get stuck on. It would do more for you in building the team's ability to solve them, so time away no longer depends on you being reachable.",
  );
  assert.equal(r.part4.lines[1], "Your relationships. The business relies on it for its key client relationships. It would do more for you in shaping the client experience the team delivers.");
  assert.deepEqual(r.part4.bullets, ["making changes based on judgement, not fear"]);
  assert.equal(r.part5.stoodInWay, "the business relying on you in how it operates, and the hours the business still needs from you");
  assert.equal(r.email.relies, "Of the three areas, the business relies on you most in how it operates.");
});

test("All three areas carry the business, with None of these", () => {
  const r = buildResults(STRONG);
  assert.equal(r.type, "strong");
  assert.equal(r.part2.heading, "How much the business relies on you");
  assert.deepEqual(r.part2.bullets, []);
  assert.equal(r.part2.c3Line, "You told us nothing in particular depends on you that someone else could handle.");
  assert.equal(r.part2.areas.every((a) => a.tag === null), true);
  assert.equal(r.part3.heading, "Your effort and your return feel balanced");
  assert.equal(r.part3.fallback, null);
  assert.equal(r.part4.opening, null);
  assert.equal(r.part4.lead, "Your answers show the business already running well on:");
  // Highest score 4, last by ID order in each area.
  assert.deepEqual(r.part4.bullets, ["keeping the business focused on long-term value", "reviewing performance with data", "making agreed improvements last"]);
  assert.equal(r.part5.stoodInWay, "keeping what works as the business grows");
  assert.equal(r.part5.third, "Whether TEL's methodology is what you need to keep building on what works.");
});

test("More than one area, instinct is one of them", () => {
  // Area 0 and area 2 both heavily reliant and within 4 points.
  // Q01–Q03 answered 1 = strongest (reverse-scored).
  const answers = [1, 1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 2, 2, 2, 3, 3, 3];
  const r = buildResults({ ...KATE, answers, c2: 2, c3: [7], c4: 0 });
  assert.deepEqual(score(answers).areas.map((a) => a.total), [21, 27, 18]);
  assert.equal(r.type, "multi");
  assert.match(r.part1.body, /in how you lead and how the business operates, with no clear starting point between them\. One of these, how the business operates, is also where your instinct pointed/);
  assert.deepEqual(r.part2.areas.map((a) => a.tag), ["A starting point", null, "A starting point"]);
  assert.equal(r.part2.c3Line, "You also told us that knowing how things are done still depends on you, even though someone else could handle them.");
  // C04 = 1: time and money pointers; no money pointer (Q13–Q15 all 3).
  assert.deepEqual(r.part3.bullets, [r.part2.bullets[0]]);
});

test("Lowest eligible area 5+ points below the next counts as one area", () => {
  const answers = [4, 4, 4, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2, 3, 3, 3];
  const s = score(answers);
  assert.deepEqual(s.eligible, [0, 2]);
  // Q01–Q03 answered 4 = weakest (reverse-scored).
  assert.deepEqual(s.areas.map((a) => a.total), [9, 27, 21]);
  assert.equal(s.type, "one");
  assert.equal(s.primary, 0);
});

test("Uneven: a signal but no eligible area", () => {
  const answers = [1, 1, 1, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3];
  const r = buildResults({ ...KATE, answers, c4: 2 });
  assert.equal(r.type, "uneven");
  assert.equal(r.part2.main, "No area as a whole shows the business consistently relying on you. A few individual answers do, most clearly:");
  assert.deepEqual(r.part2.bullets, ["having the energy to lead and live well", "thinking clearly when demands compete"]);
  assert.equal(r.part3.fallback, "Your answers don't single out where it goes, which makes it a good question for your results call.");
  assert.equal(r.part5.stoodInWay, "a few specific practices, most clearly having the energy to lead and live well, and pay or profit that doesn't yet match your effort");
});

test("Markers stay inside their zones", () => {
  assert.equal(areaMarker(36), 3);
  assert.equal(areaMarker(9), 97);
  assert.ok(dimensionMarker(12) > 0 && dimensionMarker(9) < 35.2);
  assert.ok(dimensionMarker(8) > 35.2 && dimensionMarker(6) < 68.5);
  assert.ok(dimensionMarker(5) > 68.5 && dimensionMarker(3) < 100);
});

test("Lists and validation", () => {
  assert.equal(joinList(["A"]), "A");
  assert.equal(joinList(["A", "B"]), "A and B");
  assert.equal(joinList(["A", "B", "C"]), "A, B and C");
  assert.equal(validate(KATE), null);
  assert.equal(validate({ ...KATE, c3: [1, C03_NONE] }), "c3");
  assert.equal(validate({ ...KATE, c3: [0, 1, 2, 3] }), "c3");
  assert.equal(validate({ ...KATE, answers: KATE.answers.slice(1) }), "answers");
});
