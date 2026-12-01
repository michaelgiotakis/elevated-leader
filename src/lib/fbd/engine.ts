// Freedom By Design Diagnostic — scoring and results logic, Build Specification v2.5.
// Pure functions only: the same output feeds the results page and the emails.

import { AREA_BANDS, C01, C02, C03_NONE, C04, DIMENSIONS, REVERSED, STATEMENTS } from "./content.ts";
import type { Pack } from "./pack.ts";
import { PACK_W } from "./text-w.ts";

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

export function buildResults(input: DiagnosticAnswers, pack: Pack = PACK_W): Results {
  const { R, AREA, AREA_IN, C01, C02, C03, C04, PRACTICES, STATEMENTS, SCALE, AREA_BANDS } = pack;
  const r = score(input.answers);
  const bandLabel = (total: number) =>
    total <= 17 ? AREA_BANDS.heavily : total <= 26 ? AREA_BANDS.partly : AREA_BANDS.carries;
  const instinct = C02[input.c2].instinct;
  const future = C01[input.c1];
  const none = input.c3.includes(C03_NONE);
  const choices = [...input.c3].filter((i) => i !== C03_NONE).sort((a, b) => a - b);
  const returns = joinList(choices.map((i) => C03[i].listForm));
  const verb = choices.length === 1 ? "depends" : "depend";
  const eligibleNames = joinList(r.eligible.map((i) => AREA[i]));
  const focusPhrases = r.focus.map((i) => PRACTICES[i]);

  // Part 1: instinct and answers.
  const said = R.said(instinct);
  let part1: Results["part1"];
  if (r.type === "one") {
    part1 =
      r.primary === input.c2
        ? { heading: R.agree.heading, body: R.agree.body(said) }
        : { heading: R.differ.heading, body: R.differ.body(said, AREA[r.primary!]) };
  } else if (r.type === "multi") {
    part1 = {
      heading: R.multi.heading,
      body: R.multi.body(said, eligibleNames) + (r.eligible.includes(input.c2) ? R.multi.instinctToo(AREA[input.c2]) : ""),
    };
  } else if (r.type === "strong") {
    part1 = { heading: R.strong.heading, body: R.strong.body(said) };
  } else {
    part1 = { heading: R.uneven.heading, body: R.uneven.body(said) };
  }

  // Part 2: where the business relies on you.
  let main: string;
  let bullets: string[] = focusPhrases;
  if (r.type === "one") {
    main = R.mainOne(AREA_IN[r.primary!]);
  } else if (r.type === "multi") {
    main = R.mainMulti(eligibleNames);
  } else if (r.type === "strong") {
    main = R.mainStrong;
    bullets = [];
  } else if (focusPhrases.length) {
    main = R.mainUneven;
  } else {
    main = R.mainNothing;
    bullets = [];
  }

  const c3Line =
    none || !choices.length ? R.c3None : r.type === "strong" ? R.c3Strong(returns, verb) : R.c3Other(returns, verb);

  const starts = r.type === "one" ? [r.primary!] : r.type === "multi" ? r.eligible : [];
  const areas: ResultsArea[] = r.areas.map((a) => {
    const isStart = starts.includes(a.index);
    return {
      index: a.index,
      name: capitalise(AREA[a.index]),
      band: bandLabel(a.total),
      markerPct: a.markerPct,
      isStart,
      tag: isStart ? (r.type === "multi" ? R.tagMulti : R.tagOne) : null,
      dimensions: r.dimensions.slice(a.index * 3, a.index * 3 + 3).map((d) => ({
        name: d.name,
        line: pack.DIMENSION_LINES[d.index],
        markerPct: d.markerPct,
        lookHere: d.lookHere,
        tag: d.lookHere && isStart ? R.tagLookHere : null,
      })),
    };
  });

  // Part 3: effort and return.
  const P3 = R.part3[input.c4];
  const pointers: string[] = [];
  if ((input.c4 === 0 || input.c4 === 1) && r.timePointer !== null) pointers.push(PRACTICES[r.timePointer]);
  if ((input.c4 === 0 || input.c4 === 2) && r.moneyPointer !== null) pointers.push(PRACTICES[r.moneyPointer]);
  const part3: Results["part3"] = {
    heading: P3[0],
    body: P3[1],
    lead: input.c4 < 3 && pointers.length ? R.part3Lead : null,
    bullets: input.c4 < 3 ? pointers : [],
    fallback: input.c4 < 3 && !pointers.length ? R.part3Fallback : null,
  };

  // Part 4: the strengths your business runs on.
  const strengthPhrases = r.strengths.map((i) => PRACTICES[i]);
  const lines = choices.map(
    (i, k) => `${R.part4Line(C03[i].strength, C03[i].choice, C03[i].elsewhere)}${k === 0 ? ", " + future.futureClause : ""}.`,
  );
  let part4: Results["part4"];
  if (choices.length) {
    part4 = {
      opening: R.part4Opening,
      lines,
      lead: strengthPhrases.length ? R.part4AlsoLead : null,
      bullets: strengthPhrases,
      fallback: null,
    };
  } else if (strengthPhrases.length) {
    part4 = { opening: null, lines: [], lead: R.part4OnlyLead, bullets: strengthPhrases, fallback: null };
  } else {
    part4 = { opening: null, lines: [], lead: null, bullets: [], fallback: R.part4Fallback };
  }

  // Part 5: {stood_in_way}.
  const first = {
    one: () => R.stoodOne(AREA_IN[r.primary!]),
    multi: () => R.stoodMulti(eligibleNames),
    strong: () => (none || !choices.length ? R.stoodStrongNone : R.stoodStrongReturns(returns)),
    uneven: () => R.stoodUneven(focusPhrases[0] ?? "individual statements"),
  }[r.type]();
  const second = R.stoodSecond[input.c4];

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
      heading: r.type === "strong" ? R.part2HeadingStrong : R.part2Heading,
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
      third: r.type === "strong" ? R.thirdStrong : R.third,
    },
    evidence,
    email: {
      instinct: part1.heading,
      relies: main.split(". ")[0].replace(/:$/, "").replace(/\.$/, "") + ".",
      effort: part3.heading,
      strengths: lines[0] ?? R.emailStrengthsNone,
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
