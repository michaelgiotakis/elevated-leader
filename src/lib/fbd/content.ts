// Freedom By Design Diagnostic — final wording, Build Specification v2.5.
// Australian English throughout. Do not edit copy here without updating the spec.

/** The 27 statements in ID order (index 0 = Q01). Q01–Q03 are reverse-scored. */
export const STATEMENTS: readonly string[] = [
  "I take on work others could do because I don't trust it will be done well enough.",
  "I shy away from holding my team to the standard I know they're capable of.",
  "Concern about what could go wrong, rather than sound business judgement, delays changes that would move the business forward.",
  "My workload leaves me with the energy to lead and live well, not just to get through the week.",
  "I'm able to think clearly even when several demands compete for my attention.",
  "When I choose to step away from the business, I can switch off without it occupying my thoughts.",
  "I keep important work moving through systems, rather than relying on my memory, constant checking or stepping in myself.",
  "Before an important decision, I look for evidence that could prove my preferred option wrong.",
  "I keep the business focused on what creates the most long-term value, even when new opportunities or urgent demands compete.",
  "My team members could explain the vision for the business accurately and succinctly.",
  "The life I want to create guides how I choose to grow, structure and operate my business.",
  "We have a clear plan for what needs to be achieved, and in what order, to build the business we want.",
  "When deciding what to sell more of, we factor in what each product or service earns compared with the time it takes to deliver.",
  "When deciding where to focus, I weigh how much each product or service depends on me personally.",
  "We concentrate our time, team capacity and investment on the products or services that best support our business goals.",
  "I can see how the key areas of the business are performing without having to dig into each one myself.",
  "The team members responsible track early signs of success, so they know where to focus before results slip.",
  "We regularly review business performance using data to identify what is working, what is not and where attention is needed.",
  "Important recurring work progresses as expected without me having to check, remind or chase team members.",
  "Team members follow clear, documented standards for the recurring work they're responsible for.",
  "When recurring work is disrupted, the team members responsible know how to handle it without coming to me.",
  "Team members in key roles take ownership of defined outcomes rather than simply completing assigned tasks or checklists.",
  "Team members in key roles solve the problems that are theirs to solve, rather than bringing them to me.",
  "Team members in key roles make the decisions that are theirs to make, without the need to check with me first.",
  "Team members throughout the business actively identify and raise opportunities to improve how we work.",
  "Before we change how we work, we look for the cause of a problem, not just its symptoms.",
  "Improvements we agree on become part of how the business runs, rather than relying on someone remembering them.",
];

/** Practice phrases, in ID order (index 0 = Q01). */
export const PRACTICES: readonly string[] = [
  "trusting others with work they can do",
  "holding your team to the standard they're capable of",
  "making changes based on judgement, not fear",
  "having the energy to lead and live well",
  "thinking clearly when demands compete",
  "switching off when you step away",
  "keeping work moving through systems, not memory",
  "testing important decisions against evidence",
  "keeping the business focused on long-term value",
  "team members understanding the vision",
  "letting the life you want guide the business",
  "having a clear, sequenced plan",
  "weighing what each offer earns against its delivery time",
  "weighing how much each offer depends on you",
  "concentrating resources on what supports your goals",
  "seeing performance without digging into each area",
  "team members tracking early signs of success",
  "reviewing performance with data",
  "recurring work progressing without chasing",
  "team members following documented standards",
  "team members handling disruptions without you",
  "team members owning outcomes, not just tasks",
  "team members solving the problems that are theirs to solve",
  "team members making the decisions that are theirs to make",
  "team members raising improvements",
  "looking for causes before changing how you work",
  "making agreed improvements last",
];

/** IDs (0-based) that are reverse-scored: Q01, Q02, Q03. */
export const REVERSED: readonly number[] = [0, 1, 2];

/** Display order of the 27 statements, as 0-based IDs. */
export const DISPLAY_ORDER: readonly number[] = [
  18, 19, 20, 21, 22, 23, 24, 25, 26, 9, 10, 11, 12, 13, 14, 15, 16, 17, 3, 0, 4, 1, 5, 2, 6, 7, 8,
];

export const SCALE: readonly string[] = [
  "Rarely or never true",
  "Occasionally true",
  "Usually true",
  "Almost always true",
];

export const DIMENSIONS: readonly { name: string; line: string }[] = [
  { name: "Perception", line: "How your beliefs shape what you take on" },
  { name: "Presence", line: "Your energy, clarity and ability to switch off" },
  { name: "Intelligence", line: "Systems, logic and long-term focus" },
  { name: "Alignment", line: "Connecting your life with the business vision and plan" },
  { name: "Precision", line: "Where commercial and strategic effort goes" },
  { name: "Clarity", line: "Visibility over how the business is performing" },
  { name: "Flow", line: "Making recurring work reliable" },
  { name: "Empower", line: "Team ownership and autonomy" },
  { name: "Harmonise", line: "Embedding the right improvements into the business" },
];

/** {area} names. */
export const AREA: readonly string[] = [
  "how you lead",
  "how the business is designed",
  "how the business operates",
];

/** {area_in} names. */
export const AREA_IN: readonly string[] = ["how you lead", "how it's designed", "how it operates"];

export const AREA_BANDS = {
  carries: "Carries this without you",
  partly: "Partly relies on you",
  heavily: "Relies heavily on you",
} as const;

export interface C01Option {
  label: string;
  description: string;
  future: string;
  futureClause: string;
}

export const C01: readonly C01Option[] = [
  {
    label: "Profitability",
    description: "Earn more from the work and services you already provide.",
    future: "greater profitability from the work you already do",
    futureClause: "so the business earns more without asking more of you",
  },
  {
    label: "Growth",
    description: "Grow through new customers, new services or new markets.",
    future: "growth through new customers, services or markets",
    futureClause: "so growth doesn't depend on you carrying more",
  },
  {
    label: "Stability",
    description: "Build the structure, systems and leadership the business needs to run reliably.",
    future: "a stronger, more stable business",
    futureClause: "so the business runs reliably whether or not you're in the room",
  },
  {
    label: "Freedom",
    description: "Create more time and choice for the life you want outside the business.",
    future: "more time and choice for the life you want outside the business",
    futureClause: "so time away no longer depends on you being reachable",
  },
  {
    label: "Valuation",
    description: "Make the business more valuable ahead of a future sale or succession.",
    future: "a more valuable business ahead of a future sale or succession",
    futureClause: "making the business more valuable to whoever leads it next",
  },
];

export interface C02Option {
  label: string;
  description: string;
  instinct: string;
}

/** C02 options map to the three areas in order. */
export const C02: readonly C02Option[] = [
  {
    label: "Developing how I lead",
    description: "Clearer thinking, more energy and better decisions as a leader.",
    instinct: "developing how you lead",
  },
  {
    label: "Improving how the business is designed",
    description: "Clearer direction, sharper commercial focus and better visibility of performance.",
    instinct: "improving how the business is designed",
  },
  {
    label: "Strengthening how the business operates",
    description: "Reliable execution, shared ownership and a business that keeps improving.",
    instinct: "strengthening how the business operates",
  },
];

export interface C03Option {
  label: string;
  /** List form, used in {returns}. */
  listForm: string;
  strength: string;
  choice: string;
  elsewhere: string;
}

export const C03: readonly C03Option[] = [
  {
    label: "Decisions that fall outside the routine",
    listForm: "decisions that fall outside the routine",
    strength: "Your judgement",
    choice: "decisions that fall outside the routine",
    elsewhere: "setting the principles others decide by",
  },
  {
    label: "Problems others get stuck on",
    listForm: "problems others get stuck on",
    strength: "Your problem-solving",
    choice: "problems others get stuck on",
    elsewhere: "building the team's ability to solve them",
  },
  {
    label: "Checking or correcting others' work",
    listForm: "checking and correcting others' work",
    strength: "Your standards",
    choice: "checking and correcting others' work",
    elsewhere: "defining what good looks like, once",
  },
  {
    label: "Winning new clients or sales",
    listForm: "winning new clients and sales",
    strength: "Your commercial instinct",
    choice: "winning new clients and sales",
    elsewhere: "designing a sales process others can run",
  },
  {
    label: "Key client relationships",
    listForm: "key client relationships",
    strength: "Your relationships",
    choice: "its key client relationships",
    elsewhere: "shaping the client experience the team delivers",
  },
  {
    label: "Following up to keep work moving",
    listForm: "following up to keep work moving",
    strength: "Your drive",
    choice: "following up to keep work moving",
    elsewhere: "strategy and the next stage of growth",
  },
  {
    label: "Hiring, managing or keeping people",
    listForm: "hiring, managing and keeping people",
    strength: "Your leadership of people",
    choice: "hiring, managing and keeping people",
    elsewhere: "developing a second-in-command",
  },
  {
    label: "Knowing how things are done (it's in your head, not written down)",
    listForm: "knowing how things are done",
    strength: "Your knowledge of the business",
    choice: "knowing how things are done",
    elsewhere: "turning what you know into how the business works",
  },
];

/** Index of the "None of these" option in the C03 list shown on screen. */
export const C03_NONE = C03.length;
export const C03_NONE_LABEL = "None of these";
export const C03_MAX = 3;

export const C04: readonly string[] = [
  "Not enough pay or profit, and little or no time freedom",
  "Enough pay and profit, but little or no time freedom",
  "Enough time freedom, but not enough pay or profit",
  "Enough pay, profit and time freedom; my challenges are elsewhere",
];

/** Call request form (spec: "Call request page"). */
export const CALL_TIMES = ["Morning", "Afternoon", "Evening"] as const;
export const CALL_TOPICS = [
  "Where the business still relies on me most",
  "Where my effort isn't matched by what I get back",
  "Where my instinct differs from my answers",
  "The strengths my business runs on",
] as const;

/** Call preparation questions (spec: "Call request confirmation page"). */
export const PREP_QUESTIONS = [
  {
    key: "situation",
    label: "A real situation.",
    question: "What's one recent situation, connected to your results, that needed you when it perhaps shouldn't have?",
  },
  { key: "happened", label: "What actually happened.", question: "What was decided, by whom, and what did you have to step in to do?" },
  { key: "explain", label: "What might explain it.", question: "What do you think explains it? Is there another explanation you haven't ruled out?" },
  { key: "cost", label: "What it cost.", question: "What did it cost you, in time, money or attention?" },
  { key: "instead", label: "What you'd want instead.", question: "If the business carried this without you, what would that look like?" },
] as const;

/** "in the morning", "in the morning or afternoon", "in the morning, afternoon or evening". */
export function callTimePhrase(times: readonly string[]): string {
  const t = CALL_TIMES.filter((x) => times.includes(x)).map((x) => x.toLowerCase());
  if (!t.length) return "";
  return "in the " + (t.length === 1 ? t[0] : `${t.slice(0, -1).join(", ")} or ${t[t.length - 1]}`);
}

export const COPY = {
  landing: {
    eyebrow: "Freedom By Design Diagnostic",
    headline: "See where your business still leans on you most, and where it doesn't need to.",
    intro:
      "If everything still comes back to you, this shows you where, and why. Thirty-one questions about the last 90 days. Your results appear on screen straight away.",
    button: "Begin your diagnostic",
    meta: "No more than 10 minutes · Complimentary · No preparation required · Your answers stay private",
    panelTitle: "What you'll see",
    panel:
      "Where the business still relies on you most. Where your effort isn't matched by what you get back. Where what you sense and what your answers show don't match. And the strengths your business already runs on.",
  },
  footer: "Lead a business that carries more without you.",
  c01: {
    eyebrow: "Your perspective · 1 of 2",
    question: "What would you most like to make happen in the next stage of your business?",
    hint: "Select the one that matters most to you.",
  },
  c02: {
    eyebrow: "Your perspective · 2 of 2",
    question: "Which of the following would create the greatest value for you and your business right now?",
    hint: "Select the opportunity you believe would create the greatest value.",
  },
  statements: {
    period: "The last 90 days",
    intro:
      "Answer each statement based on how you and your business have actually operated over the last 90 days, not how you would like to operate. Consider what is consistently true across your business rather than what happens on your best or most challenging days.",
    note:
      "Be as honest as you can, even where it feels uncomfortable. Your results are only as useful as your answers, and no one is grading you. Many of these statements come from lessons we learned the hard way in our own businesses.",
  },
  c03: {
    eyebrow: "Two final questions · 1 of 2",
    question: "Which of these still depend on you, even though someone else could handle them?",
    hint: "Choose up to three.",
  },
  c04: {
    eyebrow: "Two final questions · 2 of 2",
    question: "Which best describes the return you get for the effort you put in?",
    hint: "If either your pay or the business's profit falls short, choose 1 or 3.",
  },
  email: {
    heading: "Your results are ready.",
    body: "Where should we send them? Your results will appear on screen straight away, and a copy will arrive in your inbox.",
    firstName: "First name",
    email: "Email",
    phone: "Mobile number",
    phoneHint: "We only call if you request it from your results.",
    consent:
      "Yes, send me three short emails that go deeper into my results, and other occasional leadership and business insights. I can unsubscribe at any time.",
    back: "Back",
    submit: "Show my results",
    privacy:
      "Your answers and contact details are stored securely and never sold or shared with third parties for marketing. They're used to produce your results and are handled under our Privacy Policy.",
  },
  placesOpen:
    "Requesting a call doesn't commit you to anything. Until TEL launches in late 2027, each founder works with up to three owners at a time.",
  placesFull:
    "All places are currently taken. You can still request a call, and if working together is right for both of you, you'll join the waiting list.",
  call: {
    button: "Request my results call",
    eyebrow: "Your results call · By phone",
    heading: "Request your results call",
    body: "A TEL founder will phone you within one business day to clarify your results and talk through whether a 60-minute results analysis on Zoom is right for you.",
    phone: "Mobile number",
    times: "Best time to call",
    timesHint: "Choose any.",
    topic: "Which result would you most like to talk through?",
    back: "Back to my results",
    done: "Your call request is in.",
    notesHeading: "Bring one real situation to your call",
    notesIntro:
      "These questions are optional. A few notes are enough, and they help the founder make the most of your call. Only the founder you're speaking with will see them.",
    notesButton: "Send my notes to the founder",
    notesAlt: "You can also bring your notes to the call instead.",
  },
  about:
    "About your results: this is a self-assessment based on your own answers about the last 90 days. It isn't a benchmark against other founders, a financial analysis or a scientifically validated psychometric test.",
} as const;
