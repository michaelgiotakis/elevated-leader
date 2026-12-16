// The women's pack: the original diagnostic, wording exactly as in the Build Specification.
import {
  AREA,
  AREA_BANDS,
  AREA_IN,
  C01,
  C02,
  C03,
  C03_NONE_LABEL,
  C04,
  CALL_TOPICS,
  COPY,
  DIMENSIONS,
  PRACTICES,
  PREP_QUESTIONS,
  SCALE,
  STATEMENTS,
} from "./content.ts";
import type { Pack } from "./pack.ts";

export const PACK_W: Pack = {
  audience: "w",
  STATEMENTS,
  PRACTICES,
  SCALE,
  DIMENSION_LINES: DIMENSIONS.map((d) => d.line),
  AREA,
  AREA_IN,
  AREA_BANDS,
  C01,
  C02,
  C03,
  C03_NONE_LABEL,
  C04,
  CALL_TOPICS,
  PREP_QUESTIONS,
  COPY: {
    ...COPY,
    header: "Freedom By Design Diagnostic",
    statements: { ...COPY.statements, counter: (n, of) => `Statement ${n} of ${of}` },
    email: {
      ...COPY.email,
      phoneError: "Please check your mobile number.",
      submitting: "Preparing your results…",
      missing: "A few answers are missing. Go back to complete them, and your results will be ready.",
    },
    back: "Back",
    next: "Continue",
    call: {
      ...COPY.call,
      sending: "Sending…",
      doneBody: (phone, when) =>
        `A TEL founder will phone you on ${phone} within one business day${when ? `, ${when},` : ""} to clarify your results and talk through whether a 60-minute results analysis on Zoom is right for you.`,
      notesThanks: "Thank you. Your notes are with the founder, ready for your call.",
      notesError: "Something went wrong. Please try again, or bring your notes to the call instead.",
      error: "Something went wrong. Please try again, or reply to your results email and we'll call you.",
      noSave:
        "We couldn't save your results just now, so we can't take your request here. Please reply to your results email and we'll call you.",
    },
  },
  R: {
    said: (instinct) => `You told us the greatest value would come from ${instinct}.`,
    agree: {
      heading: "Your instinct and your answers agree",
      body: (said) =>
        `${said} Your answers point to the same place. When instinct and evidence agree, the useful question isn't where to look. It's why this hasn't changed already.`,
    },
    differ: {
      heading: "Your answers point somewhere different",
      body: (said, area) =>
        `${said} Your answers point to ${area}. The area that takes most of your attention isn't always the one creating the demand, so this difference is worth a closer look.`,
    },
    multi: {
      heading: "Your answers point to more than one place",
      body: (said, names) =>
        `${said} Your answers show the business relying on you in ${names}, with no clear starting point between them.`,
      instinctToo: (area) => ` One of these, ${area}, is also where your instinct pointed, which makes it a natural place to start.`,
    },
    strong: {
      heading: "Your business already carries a great deal without you",
      body: (said) =>
        `${said} Your answers show all three areas carrying the business without relying on you day to day. Your instinct is less about closing a gap and more about where to build next.`,
    },
    uneven: {
      heading: "Your answers don't point to one place",
      body: (said) =>
        `${said} Your answers are uneven, but no single area shows the business consistently relying on you. The detail sits in individual answers, which the next section names.`,
    },
    part2Heading: "Where the business still relies on you most",
    part2HeadingStrong: "How much the business relies on you",
    mainOne: (areaIn) => `Of the three areas, the business relies on you most in ${areaIn}. Your answers show this most clearly in:`,
    mainMulti: (names) =>
      `The business relies on you in ${names}, and no single area stands clearly ahead. Across them, your answers show this most clearly in:`,
    mainStrong: "All three areas are carrying the business without relying on you day to day. None of your answers signals a heavy reliance.",
    mainUneven: "No area as a whole shows the business consistently relying on you. A few individual answers do, most clearly:",
    mainNothing: "Across your answers, nothing stands out as the business relying on you.",
    c3None: "You told us nothing in particular depends on you that someone else could handle.",
    c3Strong: (returns, verb) => `Even so, you told us that ${returns} still ${verb} on you.`,
    c3Other: (returns, verb) => `You also told us that ${returns} still ${verb} on you, even though someone else could handle them.`,
    tagMulti: "A starting point",
    tagOne: "Your starting point",
    tagLookHere: "Look here first",
    part3: [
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
    ],
    part3Lead: "Your answers point to where to look:",
    part3Fallback: "Your answers don't single out where it goes, which makes it a good question for your results call.",
    part4Line: (strength, choice, elsewhere) => `${strength}. The business relies on it for ${choice}. It would do more for you in ${elsewhere}`,
    part4Opening:
      "What still depends on you is also what the business relies on you for. That makes each one a strength, and a clue to where it could do more for you.",
    part4AlsoLead: "Your answers also show the business already running well on:",
    part4OnlyLead: "Your answers show the business already running well on:",
    part4Fallback:
      "Your answers don't yet single out a strength the business runs on. That's worth exploring on your call, because every business runs on something.",
    stoodOne: (areaIn) => `the business relying on you in ${areaIn}`,
    stoodMulti: (names) => `the business relying on you in ${names}`,
    stoodStrongNone: "keeping what works as the business grows",
    stoodStrongReturns: (returns) => `what still depends on you: ${returns}`,
    stoodUneven: (focus) => `a few specific practices, most clearly ${focus}`,
    stoodSecond: [
      "a return that doesn't yet match your effort",
      "the hours the business still needs from you",
      "pay or profit that doesn't yet match your effort",
      null,
    ],
    thirdStrong: "Whether TEL's methodology is what you need to keep building on what works.",
    third: "Whether TEL's methodology is what you need to overcome what has stood in the way.",
    emailStrengthsNone: "You told us nothing in particular depends on you that someone else could handle.",
    day5None: (strengths) =>
      `You told us nothing in particular depends on you that someone else could handle. Your answers show the business running on ${strengths}.`,
  },
  PAGE: {
    title: (firstName) => `${firstName}, here are your Freedom By Design results.`,
    intro: "They come from your answers about the last 90 days. They show where to look first; what to change is yours to decide.",
    strengthsHeading: "The strengths your business runs on",
    seeDimensions: "See the three dimensions",
    callHeading: "Your results call",
    callIntro:
      "Your results are yours to explore on your own. If you'd like to talk them through, you can request a call. A TEL founder will phone you within one business day to clarify your results and talk through whether a 60-minute results analysis on Zoom is right for you.",
    callCovers: "The results analysis covers three things:",
    callFuture: "Where you want to take the business, and the life you want it to support.",
    callFutureLead: "You told us:",
    callStood: "What has stood in the way so far, using your results as the guide.",
    callStoodLead: "Your answers point to",
    callLeave:
      "You leave with a clear understanding of what needs to change, whether or not you work with TEL. At the end, you and the founder decide whether working together is right for both of you.",
    evidence: "See every answer behind your results",
    reversedNote: "(a lower answer here is the stronger one)",
    print: "Download or print your results",
    retake: "Retake the diagnostic",
    retakeWarning: "Starting again clears these results from this browser. If you'd like to keep them, download or print them first.",
    retakeConfirm: "Start again",
    retakeKeep: "Keep my results",
  },
  E: {
    see: "See your full results",
    day0: {
      subject: "Your Freedom By Design results",
      preview: "Where your business still relies on you, and where it doesn't need to.",
      intro: "Here are your Freedom By Design results, as promised.",
      instinct: "Your instinct and your answers",
      relies: "Where the business still relies on you most",
      effort: "Effort and return",
      strengths: "The strengths your business runs on",
      call: "If you'd like to talk them through, you can request a call with a TEL founder to clarify your results and talk through whether a 60-minute results analysis on Zoom is right for you. The analysis covers where you want to take the business, what has stood in the way so far, and whether TEL's methodology is what you need to overcome those obstacles. Requesting a call doesn't commit you to anything.",
    },
    day2: {
      subject: "Where your effort goes",
      preview: "What you told us about your return, and what it points to.",
      told: (answer) => `When you completed the Diagnostic, you told us: ${answer}.`,
      call: "These are exactly the questions a results analysis is for. It's 60 minutes on Zoom, built from your results, and you leave with a clear understanding of what needs to change, whether or not you work with TEL. The first step is a short call with a TEL founder.",
    },
    effort: {
      look: "Your answers pointed to where to look:",
      p0: (look) =>
        `The business is asking more of you than it returns, in money and in time.${look} When both are true, the useful question isn't how to work harder. It's what the business needs you for that it shouldn't.`,
      p1: (look) =>
        `The business is paying its way, but your hours are still part of the price.${look} The useful question is which of those hours the business genuinely needs from you.`,
      p2: (look) =>
        `You have the time, but the return hasn't followed yet.${look} The useful question is whether your effort is going where the business earns most.`,
      p3: "Your effort and return feel balanced. The useful question is what keeps it that way as the business grows, and what would put it at risk.",
    },
    day5: {
      subject: "The strengths your business runs on",
      preview: "What still depends on you is also what the business trusts you with.",
      opening: (returns, verb) =>
        `You told us that ${returns} still ${verb} on you. It's easy to read that as a problem. It's also a measure of what the business trusts you with.`,
      call: "Where a strength sits matters as much as the strength itself. If you'd like to explore where yours would do more for you, a results call is a good place to start.",
    },
    day9: {
      subject: "Your results call",
      preview: "The last email in this series.",
      last: "This is the last email in this series.",
      call: "If you'd like to talk your results through, request a call with a TEL founder. If it's right for you, a 60-minute results analysis on Zoom then covers three things: where you want to take the business, what has stood in the way so far, and whether TEL's methodology is what you need to overcome those obstacles. You leave with a clear understanding of what needs to change, whether or not you work with TEL.",
      notNow: "If now isn't the right time, your results are still here: ",
    },
    call: {
      subject: "Your call request is in",
      preview: "A TEL founder will phone you within one business day.",
      phone: (on, when) =>
        `A TEL founder will phone you${on} within one business day${when ? `, ${when},` : ""} to clarify your results and talk through whether a 60-minute results analysis on Zoom is right for you.`,
      notes:
        "Before your call, you're welcome to note down one real situation connected to your results. These questions are optional, and a few notes are enough to help the founder make the most of your call.",
      notesButton: "Add notes for your call",
      results: "Your results are still here: ",
    },
    signOff: "The Elevated Leader",
    footer: "You're receiving this because you completed the Freedom By Design Diagnostic.",
    he: "she",
    him: "her",
    his: "her",
    audienceLabel: "Women",
  },
  // The one-page landing, for founders who arrive cold from a text or an email as well as from the guide.
  // The four points are the spec panel text, split into lines. Everything else is new and not yet in the spec.
  LANDING: {
    from: null,
    findTitle: COPY.landing.panelTitle,
    bullets: [
      "Where the business still relies on you most.",
      "Where your effort isn't matched by what you get back.",
      "Where what you sense and what your answers show don't match.",
      "The strengths your business already runs on.",
    ],
    exampleHeading: "What you'll receive",
    example: {
      label: "Example result",
      title: "Where your business depends on you",
      subtitle: "How much of the business still rests on you, across the three areas that decide whether it can carry more without you.",
      rows: [
        { area: "How you lead", line: "Perception · Presence · Intelligence", level: "Relies heavily on you" },
        { area: "How the business is designed", line: "Alignment · Precision · Clarity", level: "Partly relies on you" },
        { area: "How it operates", line: "Flow · Empower · Harmonise", level: "Carries this without you" },
      ],
      insight:
        "Your instinct places the pressure in operations. Your answers place it in how you lead: decisions still return to you because the authority to make them was never fully handed over. Until that shifts, each new hire adds to what you carry rather than relieving it.",
      caption: "An illustration of how your results are presented. Yours are drawn entirely from your own answers.",
    },
    howHeading: "How it works",
    steps: [
      { title: "Answer 31 considered questions", body: "Two on your priorities, 27 on the last 90 days, and two to close. No preparation required." },
      { title: "See your results immediately", body: "On screen, with a copy sent to your inbox." },
      { title: "A results call, if you'd like one", body: "A TEL founder phones to clarify what your results mean for you. No obligation." },
    ],
    quote: null,
    closeHeading: "Ten minutes, and a clearer view of what you've been carrying.",
    closeMeta: COPY.landing.meta,
  },
};
