// Freedom By Design Diagnostic — scoring and results logic, Build Specification v2.5.
// Pure functions only: the same output feeds the results page and the emails.

import {
  AREA,
  AREA_BANDS,
  AREA_IN,
  C01,
  C02,
  C03,
  C03_NONE,
  C04,
  DIMENSIONS,
  PRACTICES,
  REVERSED,
  STATEMENTS,
  SCALE,
} from "./content.ts";

export interface DiagnosticAnswers {
  /** 27 answers in ID order (index 0 = Q01), each 1–4 as chosen. */
  answers: number[];
  /** C01 option index, 0–4. */
  c1: number;
  /** C02 option index, 0–2. */
  c2: number;
  /** C03 option indexes, up to three; [C03_NONE] for "None of these". */
  c3: number[];
  /** C04 option index, 0–3. */
  c4: number;
  firstName: string;
}

export type ResultType = "one" | "multi" | "strong" | "uneven";

export interface DimensionScore {
  index: number;
  name: string;
  line: string;
  total: number;
  signal: boolean;
  /** "Look here first": a signal, or a total of 5 or under. */
  lookHere: boolean;
  markerPct: number;
}

export interface AreaScore {
  index: number;
  total: number;
  eligible: boolean;
  band: string;
  markerPct: number;
}

export interface Score {
  scored: number[];
  dimensions: DimensionScore[];
  areas: AreaScore[];
  eligible: number[];
  /** The one area for a one-area result, otherwise null. */
  primary: number | null;
  type: ResultType;
  focus: number[];
  strengths: number[];
  timePointer: number | null;
  moneyPointer: number | null;
}

export function validate(input: DiagnosticAnswers): string | null {
  const { answers, c1, c2, c3, c4 } = input;
  if (!Array.isArray(answers) || answers.length !== STATEMENTS.length) return "answers";
  if (!answers.every((v) => Number.isInteger(v) && v >= 1 && v <= 4)) return "answers";
  if (!Number.isInteger(c1) || c1 < 0 || c1 >= C01.length) return "c1";
  if (!Number.isInteger(c2) || c2 < 0 || c2 >= C02.length) return "c2";
  if (!Number.isInteger(c4) || c4 < 0 || c4 >= C04.length) return "c4";
  if (!Array.isArray(c3) || c3.length < 1 || c3.length > 3) return "c3";
  if (new Set(c3).size !== c3.length) return "c3";
  if (!c3.every((v) => Number.isInteger(v) && v >= 0 && v <= C03_NONE)) return "c3";
  if (c3.includes(C03_NONE) && c3.length > 1) return "c3";
  return null;
}

/** Area marker: (36 − total) ÷ 27 × 100%, kept between 3% and 97%. */
export function areaMarker(total: number): number {
  return Math.min(97, Math.max(3, ((36 - total) / 27) * 100));
}

/** Dimension marker, placed within the zone for its total. */
export function dimensionMarker(t: number): number {
  if (t >= 9) return ((12 - t + 0.5) / 4) * 35.2;
  if (t >= 6) return 35.2 + ((8 - t + 0.5) / 3) * 33.3;
  return 68.5 + ((5 - t + 0.5) / 3) * 31.5;
}

function band(total: number): string {
  if (total <= 17) return AREA_BANDS.heavily;
  if (total <= 26) return AREA_BANDS.partly;
  return AREA_BANDS.carries;
}

const areaOf = (id: number) => Math.floor(id / 9);

/** Lowest-scoring of the given IDs, if 2 or under; first by ID order. */
function lowest(scored: number[], ids: number[]): number | null {
  const low = ids.filter((i) => scored[i] <= 2);
  if (!low.length) return null;
  const min = Math.min(...low.map((i) => scored[i]));
  return low.find((i) => scored[i] === min) ?? null;
}

export function score(answers: number[]): Score {
  const scored = answers.map((v, i) => (REVERSED.includes(i) ? 5 - v : v));

  const dimensions: DimensionScore[] = DIMENSIONS.map((d, i) => {
    const three = scored.slice(i * 3, i * 3 + 3);
    const total = three.reduce((a, b) => a + b, 0);
    const signal = three.filter((v) => v <= 2).length >= 2;
    return {
      index: i,
      name: d.name,
      line: d.line,
      total,
      signal,
      lookHere: signal || total <= 5,
      markerPct: dimensionMarker(total),
    };
  });

  const areas: AreaScore[] = [0, 1, 2].map((a) => {
    const dims = dimensions.slice(a * 3, a * 3 + 3);
    const total = dims.reduce((s, d) => s + d.total, 0);
    const eligible = dims.filter((d) => d.signal).length >= 2 || dims.some((d) => d.total <= 5);
    return { index: a, total, eligible, band: band(total), markerPct: areaMarker(total) };
  });

  // Eligible areas, lowest total first (ties keep area order).
  const byTotal = areas.filter((a) => a.eligible).sort((x, y) => x.total - y.total || x.index - y.index);

  let type: ResultType;
  let primary: number | null = null;
  if (byTotal.length === 1 || (byTotal.length > 1 && byTotal[1].total - byTotal[0].total >= 5)) {
    type = "one";
    primary = byTotal[0].index;
  } else if (byTotal.length > 1) {
    type = "multi";
  } else if (areas.every((a) => a.total >= 27) && dimensions.every((d) => !d.signal)) {
    type = "strong";
  } else {
    type = "uneven";
  }

  // Focus practices: scores of 2 or under, within the one area if there is one,
  // otherwise across all 27. Keep the lowest score (ties included), first two by ID.
  const low = scored.map((v, i) => ({ v, i })).filter((x) => x.v <= 2);
  const inArea = low.filter((x) => primary === null || areaOf(x.i) === primary);
  const pool = inArea.length ? inArea : low;
  const minLow = pool.length ? Math.min(...pool.map((x) => x.v)) : null;
  const focus = pool.filter((x) => x.v === minLow).slice(0, 2).map((x) => x.i);

  // Strengths: scores of 3 or more, keeping only the highest score.
  // At most one per area (the last by ID order), up to three.
  const high = scored.map((v, i) => ({ v, i })).filter((x) => x.v >= 3);
  const maxHigh = high.length ? Math.max(...high.map((x) => x.v)) : null;
  const perArea = new Map<number, number>();
  for (const x of high) if (x.v === maxHigh) perArea.set(areaOf(x.i), x.i);
  const strengths = [...perArea.values()].slice(0, 3);

  return {
    scored,
    dimensions,
    areas,
    eligible: byTotal.map((a) => a.index).sort((a, b) => a - b),
    primary,
    type,
    focus,
    strengths,
    // Q04, Q06 and Q19–Q24.
    timePointer: lowest(scored, [3, 5, 18, 19, 20, 21, 22, 23]),
    // Q13–Q15.
    moneyPointer: lowest(scored, [12, 13, 14]),
  };
}

/** "A", "A and B", "A, B and C". */
export function joinList(items: string[]): string {
  if (items.length < 2) return items.join("");
  return items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
}

const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export interface ResultsArea {
  index: number;
  name: string;
  band: string;
  markerPct: number;
  isStart: boolean;
  tag: string | null;
  dimensions: { name: string; line: string; markerPct: number; lookHere: boolean; tag: string | null }[];
}

export interface Results {
  type: ResultType;
  firstName: string;
  part1: { heading: string; body: string };
  part2: {
    heading: string;
    main: string;
    bullets: string[];
    c3Line: string;
    areas: ResultsArea[];
  };
  part3: { heading: string; body: string; lead: string | null; bullets: string[]; fallback: string | null };
  part4: { opening: string | null; lines: string[]; lead: string | null; bullets: string[]; fallback: string | null };
  part5: { future: string; stoodInWay: string; third: string };
  evidence: { area: string; items: { statement: string; answer: string; reversed: boolean }[] }[];
  email: {
    instinct: string;
    relies: string;
    effort: string;
    strengths: string;
  };
  /** Values for the Day 2 and Day 5 emails. */
  followUp: {
    c4: number;
    c4Answer: string;
    timePointer: string | null;
    moneyPointer: string | null;
    returns: string | null;
    verb: string;
    strengthsList: string;
  };
}

export function buildResults(input: DiagnosticAnswers): Results {
  const r = score(input.answers);
  const instinct = C02[input.c2].instinct;
  const future = C01[input.c1];
  const none = input.c3.includes(C03_NONE);
  const choices = [...input.c3].filter((i) => i !== C03_NONE).sort((a, b) => a - b);
  const returns = joinList(choices.map((i) => C03[i].listForm));
  const verb = choices.length === 1 ? "depends" : "depend";
  const eligibleNames = joinList(r.eligible.map((i) => AREA[i]));
  const focusPhrases = r.focus.map((i) => PRACTICES[i]);

  // Part 1: instinct and answers.
  const said = `You told us the greatest value would come from ${instinct}.`;
  let part1: Results["part1"];
  if (r.type === "one") {
    part1 =
      r.primary === input.c2
        ? {
            heading: "Your instinct and your answers agree",
            body: `${said} Your answers point to the same place. When instinct and evidence agree, the useful question isn't where to look. It's why this hasn't changed already.`,
          }
        : {
            heading: "Your answers point somewhere different",
            body: `${said} Your answers point to ${AREA[r.primary!]}. The area that takes most of your attention isn't always the one creating the demand, so this difference is worth a closer look.`,
          };
  } else if (r.type === "multi") {
    part1 = {
      heading: "Your answers point to more than one place",
      body:
        `${said} Your answers show the business relying on you in ${eligibleNames}, with no clear starting point between them.` +
        (r.eligible.includes(input.c2)
          ? ` One of these, ${AREA[input.c2]}, is also where your instinct pointed, which makes it a natural place to start.`
          : ""),
    };
  } else if (r.type === "strong") {
    part1 = {
      heading: "Your business already carries a great deal without you",
      body: `${said} Your answers show all three areas carrying the business without relying on you day to day. Your instinct is less about closing a gap and more about where to build next.`,
    };
  } else {
    part1 = {
      heading: "Your answers don't point to one place",
      body: `${said} Your answers are uneven, but no single area shows the business consistently relying on you. The detail sits in individual answers, which the next section names.`,
    };
  }

  // Part 2: where the business relies on you.
  let main: string;
  let bullets: string[] = focusPhrases;
  if (r.type === "one") {
    main = `Of the three areas, the business relies on you most in ${AREA_IN[r.primary!]}. Your answers show this most clearly in:`;
  } else if (r.type === "multi") {
    main = `The business relies on you in ${eligibleNames}, and no single area stands clearly ahead. Across them, your answers show this most clearly in:`;
  } else if (r.type === "strong") {
    main = "All three areas are carrying the business without relying on you day to day. None of your answers signals a heavy reliance.";
    bullets = [];
  } else if (focusPhrases.length) {
    main = "No area as a whole shows the business consistently relying on you. A few individual answers do, most clearly:";
  } else {
    main = "Across your answers, nothing stands out as the business relying on you.";
    bullets = [];
  }

  const c3Line =
    none || !choices.length
      ? "You told us nothing in particular depends on you that someone else could handle."
      : r.type === "strong"
        ? `Even so, you told us that ${returns} still ${verb} on you.`
        : `You also told us that ${returns} still ${verb} on you, even though someone else could handle them.`;

  const starts = r.type === "one" ? [r.primary!] : r.type === "multi" ? r.eligible : [];
  const areas: ResultsArea[] = r.areas.map((a) => {
    const isStart = starts.includes(a.index);
    return {
      index: a.index,
      name: capitalise(AREA[a.index]),
      band: a.band,
      markerPct: a.markerPct,
      isStart,
      tag: isStart ? (r.type === "multi" ? "A starting point" : "Your starting point") : null,
      dimensions: r.dimensions.slice(a.index * 3, a.index * 3 + 3).map((d) => ({
        name: d.name,
        line: d.line,
        markerPct: d.markerPct,
        lookHere: d.lookHere,
        tag: d.lookHere && isStart ? "Look here first" : null,
      })),
    };
  });

  // Part 3: effort and return.
  const P3 = [
    [
      "Your effort isn't matched by what you get back",
      "You told us you're not getting the pay or profit you want, and you have little or no time freedom. The business is asking more of you than it returns, in money and in time.",
    ],
    [
      "The business rewards you, but it still needs your time",
      "You're content with your pay and the business's profit, but you have little or no time freedom. The business is paying its way while still depending on your hours.",
    ],
    [
      "You have the time, but not yet the return",
      "You have the time freedom you want, but you're underpaying yourself or not leaving enough profit in the business. The effort you put in isn't yet coming back as pay or profit.",
    ],
    [
      "Your effort and your return feel balanced",
      "You told us you're content with your pay, profit and time freedom, and that your challenges lie elsewhere. That balance is worth protecting as the business changes.",
    ],
  ][input.c4];
  const pointers: string[] = [];
  if ((input.c4 === 0 || input.c4 === 1) && r.timePointer !== null) pointers.push(PRACTICES[r.timePointer]);
  if ((input.c4 === 0 || input.c4 === 2) && r.moneyPointer !== null) pointers.push(PRACTICES[r.moneyPointer]);
  const part3: Results["part3"] = {
    heading: P3[0],
    body: P3[1],
    lead: input.c4 < 3 && pointers.length ? "Your answers point to where to look:" : null,
    bullets: input.c4 < 3 ? pointers : [],
    fallback:
      input.c4 < 3 && !pointers.length
        ? "Your answers don't single out where it goes, which makes it a good question for your results call."
        : null,
  };

  // Part 4: the strengths your business runs on.
  const strengthPhrases = r.strengths.map((i) => PRACTICES[i]);
  const lines = choices.map(
    (i, k) =>
      `${C03[i].strength}. The business relies on it for ${C03[i].choice}. It would do more for you in ${C03[i].elsewhere}${k === 0 ? ", " + future.futureClause : ""}.`,
  );
  let part4: Results["part4"];
  if (choices.length) {
    part4 = {
      opening:
        "What still depends on you is also what the business relies on you for. That makes each one a strength, and a clue to where it could do more for you.",
      lines,
      lead: strengthPhrases.length ? "Your answers also show the business already running well on:" : null,
      bullets: strengthPhrases,
      fallback: null,
    };
  } else if (strengthPhrases.length) {
    part4 = { opening: null, lines: [], lead: "Your answers show the business already running well on:", bullets: strengthPhrases, fallback: null };
  } else {
    part4 = {
      opening: null,
      lines: [],
      lead: null,
      bullets: [],
      fallback:
        "Your answers don't yet single out a strength the business runs on. That's worth exploring on your call, because every business runs on something.",
    };
  }

  // Part 5: {stood_in_way}.
  const first = {
    one: () => `the business relying on you in ${AREA_IN[r.primary!]}`,
    multi: () => `the business relying on you in ${eligibleNames}`,
    strong: () => (none || !choices.length ? "keeping what works as the business grows" : `what still depends on you: ${returns}`),
    uneven: () => `a few specific practices, most clearly ${focusPhrases[0] ?? "individual statements"}`,
  }[r.type]();
  const second = [
    "a return that doesn't yet match your effort",
    "the hours the business still needs from you",
    "pay or profit that doesn't yet match your effort",
    null,
  ][input.c4];

  const evidence = [0, 1, 2].map((a) => ({
    area: capitalise(AREA[a]),
    items: Array.from({ length: 9 }, (_, k) => a * 9 + k).map((i) => ({
      statement: STATEMENTS[i],
      answer: SCALE[input.answers[i] - 1],
      reversed: REVERSED.includes(i),
    })),
  }));

  return {
    type: r.type,
    firstName: input.firstName,
    part1,
    part2: {
      heading: r.type === "strong" ? "How much the business relies on you" : "Where the business still relies on you most",
      main,
      bullets,
      c3Line,
      areas,
    },
    part3,
    part4,
    part5: {
      future: future.future,
      stoodInWay: first + (second ? ", and " + second : ""),
      third:
        r.type === "strong"
          ? "Whether TEL's methodology is what you need to keep building on what works."
          : "Whether TEL's methodology is what you need to overcome what has stood in the way.",
    },
    evidence,
    email: {
      instinct: part1.heading,
      relies: main.split(". ")[0].replace(/:$/, "").replace(/\.$/, "") + ".",
      effort: part3.heading,
      strengths: lines[0] ?? "You told us nothing in particular depends on you that someone else could handle.",
    },
    followUp: {
      c4: input.c4,
      c4Answer: C04[input.c4],
      timePointer: r.timePointer !== null ? PRACTICES[r.timePointer] : null,
      moneyPointer: r.moneyPointer !== null ? PRACTICES[r.moneyPointer] : null,
      returns: choices.length ? returns : null,
      verb,
      strengthsList: joinList(strengthPhrases),
    },
  };
}
