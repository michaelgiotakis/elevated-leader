// A "pack" is every piece of wording one audience sees. Scoring, the database and sending are
// shared; only the words change. Women's pack: content.ts + text-w.ts. Men's pack: content-m.ts.
import type { C01Option, C02Option, C03Option } from "./content.ts";

export type Audience = "w" | "m";

/** Wording the results logic fills in. Functions take the values the sentence needs. */
export interface ResultsText {
  said: (instinct: string) => string;
  agree: { heading: string; body: (said: string) => string };
  differ: { heading: string; body: (said: string, area: string) => string };
  multi: { heading: string; body: (said: string, names: string) => string; instinctToo: (area: string) => string };
  strong: { heading: string; body: (said: string) => string };
  uneven: { heading: string; body: (said: string) => string };
  part2Heading: string;
  part2HeadingStrong: string;
  mainOne: (areaIn: string) => string;
  mainMulti: (names: string) => string;
  mainStrong: string;
  mainUneven: string;
  mainNothing: string;
  c3None: string;
  c3Strong: (returns: string, verb: string) => string;
  c3Other: (returns: string, verb: string) => string;
  tagMulti: string;
  tagOne: string;
  tagLookHere: string;
  /** [heading, body] for each C04 answer. */
  part3: readonly (readonly [string, string])[];
  part3Lead: string;
  part3Fallback: string;
  part4Line: (strength: string, choice: string, elsewhere: string) => string;
  part4Opening: string;
  part4AlsoLead: string;
  part4OnlyLead: string;
  part4Fallback: string;
  stoodOne: (areaIn: string) => string;
  stoodMulti: (names: string) => string;
  stoodStrongNone: string;
  stoodStrongReturns: (returns: string) => string;
  stoodUneven: (focus: string) => string;
  stoodSecond: readonly (string | null)[];
  thirdStrong: string;
  third: string;
  emailStrengthsNone: string;
  day5None: (strengths: string) => string;
}

/** Wording on the results page itself. */
export interface ResultsPageText {
  title: (firstName: string) => string;
  intro: string;
  strengthsHeading: string;
  seeDimensions: string;
  callHeading: string;
  callIntro: string;
  callCovers: string;
  callFuture: string;
  callFutureLead: string;
  callStood: string;
  callStoodLead: string;
  callLeave: string;
  evidence: string;
  reversedNote: string;
  print: string;
  retake: string;
  retakeWarning: string;
  retakeConfirm: string;
  retakeKeep: string;
}

/** Email wording. */
export interface EmailText {
  see: string;
  day0: { subject: string; preview: string; intro: string; instinct: string; relies: string; effort: string; strengths: string; call: string };
  day2: { subject: string; preview: string; told: (answer: string) => string; call: string };
  effort: {
    look: string;
    p0: (look: string) => string;
    p1: (look: string) => string;
    p2: (look: string) => string;
    p3: string;
  };
  day5: { subject: string; preview: string; opening: (returns: string, verb: string) => string; call: string };
  day9: { subject: string; preview: string; last: string; call: string; notNow: string };
  call: { subject: string; preview: string; phone: (on: string, when: string) => string; notes: string; notesButton: string; results: string };
  signOff: string;
  footer: string;
  /** Pronouns for the internal info@ notifications. */
  he: string;
  him: string;
  his: string;
  audienceLabel: string;
}

export interface Pack {
  audience: Audience;
  STATEMENTS: readonly string[];
  PRACTICES: readonly string[];
  SCALE: readonly string[];
  DIMENSION_LINES: readonly string[];
  AREA: readonly string[];
  AREA_IN: readonly string[];
  AREA_BANDS: { carries: string; partly: string; heavily: string };
  C01: readonly C01Option[];
  C02: readonly C02Option[];
  C03: readonly C03Option[];
  C03_NONE_LABEL: string;
  C04: readonly string[];
  CALL_TOPICS: readonly string[];
  PREP_QUESTIONS: readonly { key: string; label: string; question: string }[];
  COPY: {
    landing: { eyebrow: string; headline: string; intro: string; button: string; meta: string; panelTitle: string; panel: string };
    footer: string;
    header: string;
    c01: { eyebrow: string; question: string; hint: string };
    c02: { eyebrow: string; question: string; hint: string };
    statements: { period: string; intro: string; note: string; counter: (n: number, of: number) => string };
    c03: { eyebrow: string; question: string; hint: string };
    c04: { eyebrow: string; question: string; hint: string };
    email: {
      heading: string;
      body: string;
      firstName: string;
      email: string;
      phone: string;
      phoneHint: string;
      phoneError: string;
      consent: string;
      back: string;
      submit: string;
      submitting: string;
      missing: string;
      privacy: string;
    };
    back: string;
    next: string;
    placesOpen: string;
    placesFull: string;
    call: {
      button: string;
      eyebrow: string;
      heading: string;
      body: string;
      phone: string;
      times: string;
      timesHint: string;
      topic: string;
      back: string;
      sending: string;
      done: string;
      doneBody: (phone: string, when: string) => string;
      notesHeading: string;
      notesIntro: string;
      notesButton: string;
      notesAlt: string;
      notesThanks: string;
      notesError: string;
      error: string;
      noSave: string;
    };
    about: string;
  };
  R: ResultsText;
  PAGE: ResultsPageText;
  E: EmailText;
  /** The longer, one-page sales landing (men's version only). Without it, the landing is the short original. */
  LANDING?: LandingPage;
}

/** Copy for the longer landing page: built for people who arrive cold from a text or an email. */
export interface LandingPage {
  /** "Built by..." line under the button. Hidden while null (founder details to come). */
  from: string | null;
  findTitle: string;
  bullets: readonly string[];
  exampleHeading: string;
  example: {
    label: string;
    title: string;
    subtitle: string;
    rows: readonly { area: string; line: string; level: string }[];
    /** Shown blurred: real enough to be specific, unreadable enough that he needs his own. */
    insight: string;
    caption: string;
  };
  howHeading: string;
  steps: readonly { title: string; body: string }[];
  /** A real owner's words. Hidden while null; never a made-up one. */
  quote: { text: string; who: string } | null;
  closeHeading: string;
  closeMeta: string;
}
