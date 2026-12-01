// The men's pack: Freedom By Design Diagnostic for male founders, tradies and business owners
// (diagnostic.theelevatedleader.com.au/m). Same scoring as the original; plainer, blunter
// wording. Every change here is logged in "Freedom By Design Diagnostic: Build Specification v2.5 Male".
import type { Pack } from "./pack.ts";

export const PACK_M: Pack = {
  audience: "m",

  /** The 27 statements in ID order. Each measures exactly what the original does. */
  STATEMENTS: [
    "I do work others could do because I don't trust them to do it right.",
    "I let the team get away with less than I know they can deliver.",
    "Fear of what might go wrong, not good business sense, stops me making changes that would move the business forward.",
    "My workload leaves me with the energy to lead and have a life, not just get through the week.",
    "I can think straight when several things are hitting me at once.",
    "When I take time off, I can switch off without the business on my mind.",
    "Important work runs on systems, not on my memory, me checking up or me jumping in.",
    "Before a big decision, I look for evidence that my preferred option is wrong.",
    "I keep the business focused on what builds the most value long term, even when shiny opportunities or urgent jobs get in the way.",
    "My team could explain where the business is heading, accurately and in a sentence or two.",
    "The life I'm working for drives how I grow, set up and run the business.",
    "We have a clear plan for what needs to get done, and in what order, to build the business we want.",
    "When deciding what to sell more of, we weigh what each job or service earns against the time it takes to deliver.",
    "When deciding where to focus, I weigh how much each product or service relies on me personally.",
    "We put our time, people and money into the products or services that best hit our business goals.",
    "I can see how each part of the business is tracking without digging into it myself.",
    "The people responsible track the early warning signs, so they know where to focus before results drop.",
    "We regularly go through the numbers to see what's working, what isn't and what needs attention.",
    "Regular work gets done on time without me checking, reminding or chasing anyone.",
    "The team follows clear, written standards for the regular work they own.",
    "When regular work gets thrown off, the people responsible sort it out without coming to me.",
    "People in key roles own the result, not just tick off tasks.",
    "People in key roles fix the problems that are theirs to fix, instead of bringing them to me.",
    "People in key roles make the calls that are theirs to make, without checking with me first.",
    "People across the business spot better ways of doing things and speak up.",
    "Before we change how we work, we find the real cause of a problem, not just the symptoms.",
    "Improvements we agree on stick, instead of relying on someone remembering them.",
  ],

  PRACTICES: [
    "trusting others with work they can do",
    "holding the team to the standard they can deliver",
    "making changes on business sense, not fear",
    "having the energy to lead and have a life",
    "thinking straight under pressure",
    "switching off when you take time off",
    "running work on systems, not memory",
    "testing big decisions against evidence",
    "keeping the business focused on long-term value",
    "the team knowing where the business is heading",
    "letting the life you're working for drive the business",
    "having a clear plan, in the right order",
    "weighing what each job earns against the time it takes",
    "weighing how much each job relies on you",
    "putting time, people and money where it counts",
    "seeing how the business is tracking without digging",
    "the team tracking early warning signs",
    "going through the numbers regularly",
    "regular work getting done without chasing",
    "the team following written standards",
    "the team sorting out problems without you",
    "the team owning results, not just tasks",
    "the team fixing the problems that are theirs to fix",
    "the team making the calls that are theirs to make",
    "the team speaking up about better ways of working",
    "finding the real cause before changing how you work",
    "making agreed improvements stick",
  ],

  SCALE: ["Rarely or never", "Sometimes", "Most of the time", "Almost always"],

  DIMENSION_LINES: [
    "How your thinking shapes what you take on",
    "Your energy, focus and ability to switch off",
    "Systems, sound decisions and long-term focus",
    "Lining up your life with the business plan",
    "Where the money and effort goes",
    "Seeing how the business is tracking",
    "Making regular work reliable",
    "The team owning their work and making calls",
    "Making the right improvements stick",
  ],

  AREA: ["how you lead", "how the business is set up", "how the business runs"],
  AREA_IN: ["how you lead", "how it's set up", "how it runs"],
  AREA_BANDS: { carries: "Runs without you", partly: "Partly relies on you", heavily: "Relies heavily on you" },

  C01: [
    {
      label: "Profit",
      description: "Make more money from the work you already do.",
      future: "more profit from the work you already do",
      futureClause: "so the business makes more without needing more of you",
    },
    {
      label: "Growth",
      description: "Grow with new customers, new services or new markets.",
      future: "growth through new customers, services or markets",
      futureClause: "so growth doesn't mean more on your plate",
    },
    {
      label: "Stability",
      description: "Build the structure, systems and team the business needs to run like clockwork.",
      future: "a solid business that runs like clockwork",
      futureClause: "so the business runs whether you're there or not",
    },
    {
      label: "Freedom",
      description: "Get more time back for life outside the business.",
      future: "more time for life outside the business",
      futureClause: "so time off doesn't mean your phone's still ringing",
    },
    {
      label: "Sale value",
      description: "Make the business worth more ahead of selling it or handing it on.",
      future: "a business worth more when you sell it or hand it on",
      futureClause: "making the business worth more to whoever runs it next",
    },
  ],

  C02: [
    {
      label: "Sharpening how I lead",
      description: "Clearer thinking, more energy and better calls as the boss.",
      instinct: "sharpening how you lead",
    },
    {
      label: "Tightening how the business is set up",
      description: "Clear direction, a sharper focus on profit and a clear view of the numbers.",
      instinct: "tightening how the business is set up",
    },
    {
      label: "Strengthening how the business runs",
      description: "Work done right every time, a team that owns it, and a business that keeps getting better.",
      instinct: "strengthening how the business runs",
    },
  ],

  C03: [
    {
      label: "Decisions outside the usual",
      listForm: "decisions outside the usual",
      strength: "Your judgement",
      choice: "decisions outside the usual",
      elsewhere: "setting the rules others make calls by",
    },
    {
      label: "Problems others get stuck on",
      listForm: "problems others get stuck on",
      strength: "Your problem-solving",
      choice: "problems others get stuck on",
      elsewhere: "building the team's ability to fix them",
    },
    {
      label: "Checking or fixing others' work",
      listForm: "checking and fixing others' work",
      strength: "Your standards",
      choice: "checking and fixing others' work",
      elsewhere: "setting what good looks like, once",
    },
    {
      label: "Winning new clients or work",
      listForm: "winning new clients and work",
      strength: "Your ability to win work",
      choice: "winning new clients and work",
      elsewhere: "building a sales process others can run",
    },
    {
      label: "Key client relationships",
      listForm: "key client relationships",
      strength: "Your relationships",
      choice: "its key client relationships",
      elsewhere: "shaping the service the team delivers",
    },
    {
      label: "Chasing people to keep jobs moving",
      listForm: "chasing people to keep jobs moving",
      strength: "Your drive",
      choice: "chasing people to keep jobs moving",
      elsewhere: "strategy and the next stage of growth",
    },
    {
      label: "Hiring, managing or keeping staff",
      listForm: "hiring, managing and keeping staff",
      strength: "Your leadership",
      choice: "hiring, managing and keeping staff",
      elsewhere: "developing a second-in-charge",
    },
    {
      label: "Knowing how things are done (it's in your head, not written down)",
      listForm: "knowing how things are done",
      strength: "Your know-how",
      choice: "knowing how things are done",
      elsewhere: "turning what you know into how the business runs",
    },
  ],
  C03_NONE_LABEL: "None of these",

  C04: [
    "Not enough pay or profit, and little or no time off",
    "Enough pay and profit, but little or no time off",
    "Plenty of time off, but not enough pay or profit",
    "Enough pay, profit and time off; my problems are elsewhere",
  ],

  CALL_TOPICS: [
    "Where the business still relies on me most",
    "Where my effort isn't paying off",
    "Where my gut and my answers don't match",
    "What my business runs on",
  ],

  PREP_QUESTIONS: [
    { key: "situation", label: "A real example.", question: "What's one recent situation, tied to your results, that needed you when it shouldn't have?" },
    { key: "happened", label: "What actually happened.", question: "What was decided, by who, and what did you have to step in and do?" },
    { key: "explain", label: "Why it happened.", question: "What do you reckon caused it? Is there another cause you haven't ruled out?" },
    { key: "cost", label: "What it cost.", question: "What did it cost you in time, money or headspace?" },
    { key: "instead", label: "What you want instead.", question: "If the business handled this without you, what would that look like?" },
  ],

  COPY: {
    landing: {
      eyebrow: "Free · 10-minute check",
      headline: "See where your business still runs through you, and where it shouldn't.",
      intro: "For owners who are flat out. Find out whether you're the bottleneck, where you're working hard for too little back, and get clarity on what to fix first.",
      button: "Start the diagnostic",
      meta: "10 minutes · Free · Results on screen",
      // No longer shown on /m: the four bullets in LANDING replace this panel. Kept for the record.
      panelTitle: "What you'll find out",
      panel:
        "Where the business still leans on you. Where you're working hard for too little back. Where your gut and your answers don't match and what the business already does well.",
    },
    footer: "Build a business that runs without you.",
    header: "Freedom By Design Diagnostic",
    c01: {
      eyebrow: "Your priorities · 1 of 2",
      question: "What do you most want to make happen in the next stage of your business?",
      hint: "Pick the one that matters most.",
    },
    c02: {
      eyebrow: "Your priorities · 2 of 2",
      question: "What would make the biggest difference to you and the business right now?",
      hint: "Pick the one you reckon would pay off most.",
    },
    statements: {
      period: "Last 90 days",
      intro:
        "Answer each one on how you and the business have actually run over the last 90 days, not how you'd like it to run. Go with what's true most of the time, not your best or worst days.",
      note: "Be straight with yourself. Your results are only as good as your answers, and nobody's marking you. A lot of these come from lessons we learned the hard way in our own businesses.",
      counter: (n, of) => `${n} of ${of}`,
    },
    c03: {
      eyebrow: "Last two questions · 1 of 2",
      question: "Which of these still land on you, even though someone else could handle them?",
      hint: "Pick up to three.",
    },
    c04: {
      eyebrow: "Last two questions · 2 of 2",
      question: "What are you getting back for the effort you put in?",
      hint: "If your pay or the business's profit falls short, pick 1 or 3.",
    },
    email: {
      heading: "Your results are ready.",
      body: "Where should we send them? They'll show on screen straight away, and a copy goes to your inbox.",
      firstName: "First name",
      email: "Email",
      phone: "Mobile",
      phoneHint: "So one of our founders can call you about your results.",
      phoneError: "Check your mobile number.",
      consent: "Yes, send me three short emails that dig deeper into my results, plus the odd business tip. I can unsubscribe any time.",
      back: "Back",
      submit: "Show my results",
      submitting: "Getting your results…",
      missing: "A few answers are missing. Go back and fill them in to get your results.",
      privacy:
        "Your answers and details are stored securely and never sold or shared for marketing. We only use them to produce your results, under our Privacy Policy.",
    },
    back: "Back",
    next: "Next",
    placesOpen:
      "Requesting a call doesn't lock you into anything. Until TEL launches in late 2027, each founder takes on three business owners at a time.",
    placesFull: "All places are taken right now. You can still request a call, and if it's a good fit both ways, you'll go on the waiting list.",
    call: {
      button: "Request my results call",
      eyebrow: "Your results call · By phone",
      heading: "Request your results call",
      body: "One of our founders will call you within one business day to go through your results and work out whether a 60-minute results analysis on Zoom is worth your time.",
      phone: "Mobile",
      times: "Best time to call",
      timesHint: "Pick any.",
      topic: "What do you most want to go through?",
      back: "Back to my results",
      sending: "Sending…",
      done: "Your call request is in.",
      doneBody: (phone, when) =>
        `One of our founders will call you on ${phone} within one business day${when ? `, ${when},` : ""} to go through your results and work out whether a 60-minute results analysis on Zoom is worth your time.`,
      notesHeading: "Bring a real example to the call",
      notesIntro: "Optional. A few notes is plenty, and it means the call gets straight to the point. Only the founder you speak with will see them.",
      notesButton: "Send my notes",
      notesAlt: "Or just bring them to the call.",
      notesThanks: "Done. Your notes are with the founder for your call.",
      notesError: "Something went wrong. Try again, or just bring your notes to the call.",
      error: "Something went wrong. Try again, or reply to your results email and we'll call you.",
      noSave: "We couldn't save your results just now, so we can't take your request here. Reply to your results email and we'll call you.",
    },
    about:
      "About your results: this is a self-assessment based on your own answers about the last 90 days. It's not a comparison with other business owners, a financial analysis or a scientific psych test.",
  },

  R: {
    said: (instinct) => `You told us the biggest difference would come from ${instinct}.`,
    agree: {
      heading: "Your gut and your answers agree",
      body: (said) =>
        `${said} Your answers point to the same place. When your gut and the evidence line up, the question isn't where to look. It's why it hasn't been fixed already.`,
    },
    differ: {
      heading: "Your answers point somewhere else",
      body: (said, area) =>
        `${said} Your answers point to ${area}. The area that takes up most of your attention isn't always the one causing the problem, so this is worth a closer look.`,
    },
    multi: {
      heading: "Your answers point to more than one area",
      body: (said, names) => `${said} Your answers show the business relying on you in ${names}, with no clear place to start.`,
      instinctToo: (area) => ` One of these, ${area}, is also where your gut pointed, so that's a good place to start.`,
    },
    strong: {
      heading: "Your business already runs a lot without you",
      body: (said) =>
        `${said} Your answers show all three areas running without relying on you day to day. Your gut is less about fixing a gap and more about where to build next.`,
    },
    uneven: {
      heading: "Your answers don't point to one area",
      body: (said) =>
        `${said} Your answers are mixed, but no single area shows the business relying on you all the time. The detail is in individual answers, listed in the next section.`,
    },
    part2Heading: "Where the business still relies on you most",
    part2HeadingStrong: "How much the business relies on you",
    mainOne: (areaIn) => `Of the three areas, the business relies on you most in ${areaIn}. Your answers show it most clearly in:`,
    mainMulti: (names) => `The business relies on you in ${names}, and no one area stands out. Across them, your answers show it most clearly in:`,
    mainStrong: "All three areas run without relying on you day to day. None of your answers shows heavy reliance.",
    mainUneven: "No whole area shows the business relying on you all the time. A few individual answers do, most clearly:",
    mainNothing: "Across your answers, nothing stands out as the business relying on you.",
    c3None: "You told us nothing much lands on you that someone else could handle.",
    c3Strong: (returns, verb) => `Even so, you told us that ${returns} still ${verb} on you.`,
    c3Other: (returns, verb) => `You also told us that ${returns} still ${verb} on you, even though someone else could handle them.`,
    tagMulti: "A place to start",
    tagOne: "Start here",
    tagLookHere: "Look here first",
    part3: [
      [
        "You're working hard for too little back",
        "You told us you're not getting the pay or profit you want, and you get little or no time off. The business is taking more from you than it gives back, in money and in time.",
      ],
      [
        "The business pays, but it still owns your time",
        "You're happy with your pay and the business's profit, but you get little or no time off. The business pays its way, but only because of your hours.",
      ],
      [
        "You've got the time, but not the money yet",
        "You've got the time off you want, but you're underpaying yourself or not leaving enough profit in the business. The work you put in isn't coming back as pay or profit yet.",
      ],
      [
        "Your effort and your return are in balance",
        "You told us you're happy with your pay, profit and time off, and your problems are elsewhere. That balance is worth protecting as the business changes.",
      ],
    ],
    part3Lead: "Your answers show where to look:",
    part3Fallback: "Your answers don't pin down where it's going, so that's a good question for your results call.",
    part4Line: (strength, choice, elsewhere) => `${strength}. Right now the business leans on it for ${choice}. It's worth more to you in ${elsewhere}`,
    part4Opening:
      "What still lands on you is also what the business relies on you for. That makes each one a strength, and a clue to where it could earn you more.",
    part4AlsoLead: "Your answers also show the business already running well on:",
    part4OnlyLead: "Your answers show the business already running well on:",
    part4Fallback: "Your answers don't single out a strength yet. Worth digging into on your call, because every business runs on something.",
    stoodOne: (areaIn) => `the business relying on you in ${areaIn}`,
    stoodMulti: (names) => `the business relying on you in ${names}`,
    stoodStrongNone: "keeping what works as the business grows",
    stoodStrongReturns: (returns) => `what still lands on you: ${returns}`,
    stoodUneven: (focus) => `a few specific habits, most clearly ${focus}`,
    stoodSecond: [
      "a return that doesn't match your effort",
      "the hours the business still needs from you",
      "pay or profit that doesn't match your effort",
      null,
    ],
    thirdStrong: "Whether TEL's method is what you need to keep building on what works.",
    third: "Whether TEL's method is what you need to get past what's been holding you back.",
    emailStrengthsNone: "You told us nothing much lands on you that someone else could handle.",
    day5None: (strengths) =>
      `You told us nothing much lands on you that someone else could handle. Your answers show the business running on ${strengths}.`,
  },

  PAGE: {
    title: (firstName) => `${firstName}, here are your Freedom By Design results.`,
    intro: "Based on your answers about the last 90 days. They show where to look first; what you change is up to you.",
    strengthsHeading: "What your business runs on",
    seeDimensions: "See the three parts",
    callHeading: "Your results call",
    callIntro:
      "Your results are yours to use however you like. If you want to go through them with someone, request a call. One of our founders will call you within one business day to go through your results and work out whether a 60-minute results analysis on Zoom is worth your time.",
    callCovers: "The results analysis covers three things:",
    callFuture: "Where you want to take the business, and the life you're working for.",
    callFutureLead: "You told us:",
    callStood: "What's been holding you back, using your results as the guide.",
    callStoodLead: "Your answers point to",
    callLeave:
      "You walk away knowing exactly what needs to change, whether or not you work with TEL. At the end, you and the founder decide if working together makes sense for both of you.",
    evidence: "See every answer behind your results",
    reversedNote: "(a lower answer is the better one here)",
    print: "Download or print your results",
    retake: "Retake the diagnostic",
    retakeWarning: "Starting again clears these results from this browser. Download or print them first if you want to keep them.",
    retakeConfirm: "Start again",
    retakeKeep: "Keep my results",
  },

  E: {
    see: "See your full results",
    day0: {
      subject: "Your Freedom By Design results",
      preview: "Where your business still runs on you, and where it shouldn't.",
      intro: "Here are your Freedom By Design results.",
      instinct: "Your gut vs your answers",
      relies: "Where the business still relies on you most",
      effort: "Effort and return",
      strengths: "What your business runs on",
      call: "If you want to go through them, request a call with one of our founders. We'll go through your results and work out whether a 60-minute results analysis on Zoom is worth your time. It covers where you want to take the business, what's been holding you back, and whether TEL's method is what you need to get past it. Requesting a call doesn't lock you into anything.",
    },
    day2: {
      subject: "Where your effort goes",
      preview: "What you told us about your return, and what it points to.",
      told: (answer) => `When you did the diagnostic, you told us: ${answer}.`,
      call: "This is exactly what a results analysis is for. It's 60 minutes on Zoom, built from your results, and you walk away knowing exactly what needs to change, whether or not you work with TEL. Step one is a quick call with one of our founders.",
    },
    effort: {
      look: "Your answers showed where to look:",
      p0: (look) =>
        `The business is taking more from you than it gives back, in money and in time.${look} When both are true, the question isn't how to work harder. It's what the business needs you for that it shouldn't.`,
      p1: (look) =>
        `The business pays its way, but your hours are still part of the price.${look} The question is which of those hours the business really needs from you.`,
      p2: (look) => `You've got the time, but the money hasn't followed yet.${look} The question is whether your effort is going where the business makes the most.`,
      p3: "Your effort and return are in balance. The question is what keeps it that way as the business grows, and what could knock it off.",
    },
    day5: {
      subject: "What your business runs on",
      preview: "What still lands on you is also what the business counts on you for.",
      opening: (returns, verb) =>
        `You told us that ${returns} still ${verb} on you. Easy to see that as a problem. It's also a measure of what the business counts on you for.`,
      call: "Where a strength sits matters as much as the strength itself. If you want to work out where yours would earn you more, a results call is a good place to start.",
    },
    day9: {
      subject: "Your results call",
      preview: "Last email in this series.",
      last: "This is the last email in this series.",
      call: "If you want to go through your results, request a call with one of our founders. If it makes sense, a 60-minute results analysis on Zoom then covers three things: where you want to take the business, what's been holding you back, and whether TEL's method is what you need to get past it. You walk away knowing exactly what needs to change, whether or not you work with TEL.",
      notNow: "If now's not the right time, your results are still here: ",
    },
    call: {
      subject: "Your call request is in",
      preview: "One of our founders will call you within one business day.",
      phone: (on, when) =>
        `One of our founders will call you${on} within one business day${when ? `, ${when},` : ""} to go through your results and work out whether a 60-minute results analysis on Zoom is worth your time.`,
      notes: "Before the call, jot down one real example tied to your results if you like. It's optional, and a few notes means the call gets straight to the point.",
      notesButton: "Add notes for your call",
      results: "Your results are still here: ",
    },
    signOff: "The Elevated Leader",
    footer: "You're getting this because you did the Freedom By Design Diagnostic.",
    he: "he",
    him: "him",
    his: "his",
    audienceLabel: "Men",
  },

  LANDING: {
    // Founder details to come: "Built by [name], who's helped [X] owners get off the tools and run the business properly."
    from: null,
    findTitle: "What you'll find out",
    bullets: [
      "Where the business still leans on you, and how hard.",
      "Where you're working hard for too little back.",
      "Where your gut and your answers don't match.",
      "What's already working, and what to fix first.",
    ],
    exampleHeading: "Here's what you get back",
    example: {
      label: "Example result",
      title: "Your Reliance Profile",
      subtitle: "How much of the business still runs through you, across the three areas that decide whether it can run without you.",
      rows: [
        { area: "Leadership", line: "How decisions, standards and direction are carried", level: "Owner-dependent" },
        { area: "Structure", line: "Roles, authority and how the business is set up", level: "Partly self-sufficient" },
        { area: "Operations", line: "Systems, delivery and day-to-day reliability", level: "Self-sustaining" },
      ],
      insight:
        "Your instinct says the bottleneck is delivery. Your answers point somewhere else: decision rights. Work stalls because authority hasn't been handed over, not because the team can't do it. Until that shifts, every new hire adds to your load instead of taking from it.",
      caption: "An example of how your results are laid out. Yours is built from your own answers.",
    },
    howHeading: "How it works",
    steps: [
      { title: "Answer 31 quick questions", body: "About the last 90 days. No prep, no numbers to dig up." },
      { title: "See your results straight away", body: "On screen, and a copy to your inbox." },
      { title: "Want it talked through? We'll call.", body: "One of us rings you to go over what it means. No obligation." },
    ],
    // Only a real owner's words, once we have them.
    quote: null,
    closeHeading: "Ten minutes. Then you'll know where you stand.",
    closeMeta: "Free · No prep · Results on screen",
  },
};
