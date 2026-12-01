"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { C03_MAX, C03_NONE, DISPLAY_ORDER, STATEMENTS } from "@/lib/fbd/content";
import type { Audience } from "@/lib/fbd/pack";
import { HOME } from "@/lib/fbd/packs";
import { buildResults } from "@/lib/fbd/engine";
import { cn } from "@/lib/utils";
import { normalisePhone } from "@/lib/fbd/phone";
import { LandingM } from "./LandingM";
import { Results } from "./Results";
import { CallRequest, type CallState } from "./CallRequest";
import { PackProvider, usePack } from "./PackContext";
import { btnPrimary, btnSecondary, choice, field, label } from "./styles";

/** Accent per section (men's version): the colour shifts as the diagnostic moves along. */
type Tone = "amber" | "blue" | "rust" | "green";
const AREA_TONE: Tone[] = ["green", "rust", "blue"];

/** Landing hero per version: local WebP, cropped to keep the subject, shaded so the panel text reads. */
const HERO: Record<Audience, { src: string; position: string; shade: string; box?: string }> = {
  w: {
    src: "/images/editorial-webp/diagnostic-hero-editorial.webp",
    position: "object-[55%_15%]",
    shade: "bg-[linear-gradient(to_top,rgba(22,29,41,0.96),rgba(22,29,41,0.7)_45%,rgba(22,29,41,0.1))]",
  },
  m: {
    // AI-generated (OpenRouter, Gemini 3 Pro Image), 1 Dec 2026: a tradie in his ute in the driveway at dusk.
    src: "/images/editorial-webp/diagnostic-hero-men.webp",
    position: "object-[45%_30%] lg:object-[45%_35%]",
    // Taller on phones so the panel text sits below him, not across his face.
    box: "min-h-[600px] sm:min-h-[520px]",
    shade: "bg-[linear-gradient(to_top,rgba(14,16,19,0.97),rgba(14,16,19,0.72)_38%,rgba(14,16,19,0.05)_70%)]",
  },
};

type View = "landing" | "c01" | "c02" | "q" | "c03" | "c04" | "email" | "results" | "call";

interface State {
  view: View;
  idx: number;
  answers: (number | null)[];
  c1: number | null;
  c2: number | null;
  c3: number[];
  c4: number | null;
  firstName: string;
  email: string;
  phone: string;
  consent: boolean;
  /** Her call request, once she makes one. */
  call: Omit<CallState, "phone">;
  /** Set once the diagnostic is saved. */
  diagnosticId: string | null;
  /** Where she came from, captured on arrival. */
  utm: Record<string, string>;
  referrer: string;
}

export type SavedDiagnostic = Pick<State, "answers" | "c1" | "c2" | "c3" | "c4" | "firstName" | "email" | "phone" | "consent" | "call" | "diagnosticId">;

/** Each version keeps its own progress, so the two never mix in one browser. */
const STORAGE_KEY: Record<Audience, string> = { w: "fbd-diagnostic-v1", m: "fbd-diagnostic-m-v1" };

const initial: State = {
  view: "landing",
  idx: 0,
  answers: Array(STATEMENTS.length).fill(null),
  c1: null,
  c2: null,
  c3: [],
  c4: null,
  firstName: "",
  email: "",
  phone: "",
  consent: false,
  call: { times: [], topic: null, requested: false, notesSent: false },
  diagnosticId: null,
  utm: {},
  referrer: "",
};

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];


// On phones, Back and Continue stay pinned to the bottom of the screen so Continue
// is always in reach. On larger screens the bar sits in the page as normal.
const actionBar =
  "sticky bottom-0 z-10 -mx-6 mt-6 flex justify-between gap-3 border-t border-warm-stone bg-ivory px-6 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:static md:mx-0 md:mt-10 md:border-0 md:bg-transparent md:p-0";
const barButton = " flex-1 md:flex-none";

type Props = {
  placesFull: boolean;
  /** A results link: show these saved results instead of this tab's progress. */
  saved?: SavedDiagnostic;
  /** Open the call request page (or the confirmation) instead of the results. */
  openCall?: boolean;
};

/** The diagnostic, in the women's (w) or men's (m) version. */
export function Diagnostic({ audience, ...props }: Props & { audience: Audience }) {
  return (
    <PackProvider audience={audience}>
      <Flow audience={audience} {...props} />
    </PackProvider>
  );
}

function Flow({
  audience,
  placesFull,
  saved,
  openCall,
}: {
  audience: Audience;
  placesFull: boolean;
  /** A results link: show these saved results instead of this tab's progress. */
  saved?: SavedDiagnostic;
  /** Open the call request page (or her confirmation) instead of the results. */
  openCall?: boolean;
}) {
  const [s, setS] = useState<State>(() =>
    saved ? { ...initial, ...saved, view: openCall ? "call" : "results", idx: DISPLAY_ORDER.length - 1 } : initial,
  );
  const [loaded, setLoaded] = useState(!!saved);
  const [submitting, setSubmitting] = useState(false);
  // A number she's still typing isn't wrong yet: check it once she leaves the field.
  const [phoneTouched, setPhoneTouched] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const pack = usePack();
  const { C01, C02, C03, C03_NONE_LABEL, C04, COPY, SCALE } = pack;
  const storageKey = STORAGE_KEY[audience];

  // Keep answers through a refresh. Storage can be unavailable; the flow works without it.
  useEffect(() => {
    if (saved) return;
    let restored: Partial<State> = {};
    try {
      const stored = sessionStorage.getItem(storageKey);
      if (stored) restored = JSON.parse(stored);
    } catch {}
    // Capture the guide's UTM tags and the referring page on arrival.
    const params = new URLSearchParams(window.location.search);
    const utm = Object.fromEntries(UTM_KEYS.filter((k) => params.get(k)).map((k) => [k, params.get(k)!]));
    const arrival = Object.keys(utm).length ? { utm, referrer: document.referrer } : {};
    // Restoring from browser storage after hydration is the intended external sync here.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setS({ ...initial, ...restored, ...arrival, referrer: (arrival as Partial<State>).referrer ?? restored.referrer ?? document.referrer });
    setLoaded(true);
  }, [saved, storageKey]);
  useEffect(() => {
    if (!loaded || saved) return;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(s));
    } catch {}
  }, [s, loaded, saved, storageKey]);

  // Each screen starts at the top, with focus on its heading.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, [s.view, s.idx]);

  const set = (patch: Partial<State>) => setS((prev) => ({ ...prev, ...patch }));
  const go = (view: View, idx = s.idx) => set({ view, idx });

  const complete =
    s.answers.every((a) => a !== null) && s.c1 !== null && s.c2 !== null && s.c3.length > 0 && s.c4 !== null;

  const results = useMemo(() => {
    if (!complete || !(s.view === "results" || s.view === "call")) return null;
    return buildResults({
      answers: s.answers as number[],
      c1: s.c1!,
      c2: s.c2!,
      c3: s.c3,
      c4: s.c4!,
      firstName: s.firstName.trim(),
    }, pack);
  }, [complete, s, pack]);

  // Starting again keeps where she came from. On a results link, it returns to the start page.
  const retake = () => {
    const fresh: State = { ...initial, view: "c01", utm: s.utm, referrer: s.referrer };
    if (saved) {
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(fresh));
      } catch {}
      window.location.assign(HOME[audience]);
      return;
    }
    setS(fresh);
  };

  // Saves the diagnostic and sends her results email. Her results show either way.
  const submit = async () => {
    if (!complete || submitting || normalisePhone(s.phone) === null) return;
    if (s.diagnosticId) return go("results");
    setSubmitting(true);
    let diagnosticId: string | null = null;
    try {
      const res = await fetch("/api/fbd/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers: s.answers,
          c1: s.c1,
          c2: s.c2,
          c3: s.c3,
          c4: s.c4,
          firstName: s.firstName,
          email: s.email,
          phone: s.phone,
          audience,
          consent: s.consent,
          utm: s.utm,
          referrer: s.referrer,
          page: window.location.origin + window.location.pathname,
          website: (document.getElementById("fbd-website") as HTMLInputElement | null)?.value ?? "",
        }),
      });
      if (res.ok) diagnosticId = (await res.json()).id ?? null;
    } catch {}
    setSubmitting(false);
    set({ view: "results", diagnosticId });
  };

  const phoneOk = normalisePhone(s.phone) !== null;

  if (!loaded) return <div className="min-h-[60vh]" />;

  // Phones: a smaller statement so it, all four answers and the action bar fit on one screen.
  const h1 =
    "font-heading text-[22px] leading-[1.3] text-obsidian outline-none md:text-[clamp(28px,3.4vw,40px)] md:leading-[1.18]";

  // Men's version: the longer one-page landing, for people who arrive cold from a text or an email.
  if (s.view === "landing" && pack.LANDING) return <LandingM onStart={() => go("c01")} headingRef={headingRef} />;

  if (s.view === "landing") {
    return (
      <section data-tone="amber" className="mx-auto grid max-w-[1280px] gap-12 px-6 py-16 md:px-10 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className="fbd-enter lg:col-span-6 lg:self-center">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-bronze">{COPY.landing.eyebrow}</p>
          <h1 ref={headingRef} tabIndex={-1} className="font-heading text-[clamp(36px,4.6vw,60px)] leading-[1.1] text-obsidian outline-none">
            {COPY.landing.headline}
          </h1>
          <p className="mt-8 max-w-[52ch] text-[17px] leading-[1.75] text-slate">{COPY.landing.intro}</p>
          <button type="button" className={cn(btnPrimary, "mt-10")} onClick={() => go("c01")}>
            {COPY.landing.button}
          </button>
          <p className="mt-6 text-[13px] text-slate">{COPY.landing.meta}</p>
        </div>
        <aside className={cn("relative min-h-[420px] overflow-hidden lg:col-span-6 lg:min-h-[560px]", HERO[audience].box)}>
          <Image
            src={HERO[audience].src}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={cn("object-cover", HERO[audience].position)}
            priority
            unoptimized
          />
          <div className={cn("absolute inset-0", HERO[audience].shade)} />
          {/* Men's version: the four section colours run along the top of the photo. */}
          {audience === "m" && <div className="fbd-m-stripe absolute inset-x-0 top-0 h-[6px]" />}
          <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-warm-stone">{COPY.landing.panelTitle}</p>
            <p className="max-w-[46ch] text-[16px] leading-[1.75] text-ivory">{COPY.landing.panel}</p>
          </div>
        </aside>
      </section>
    );
  }

  if (s.view === "results" && results) {
    return (
      <Results
        results={results}
        placesFull={placesFull}
        onRequestCall={() => go("call")}
        onRetake={retake}
        headingRef={headingRef}
      />
    );
  }

  if (s.view === "call" && results) {
    return (
      <CallRequest
        diagnosticId={s.diagnosticId}
        call={{ ...s.call, phone: s.phone }}
        onChange={({ phone, ...rest }) => set({ ...(phone !== undefined && { phone }), call: { ...s.call, ...rest } })}
        onBack={() => go("results")}
        headingRef={headingRef}
      />
    );
  }

  // Question screens share one calm column.
  let body: React.ReactNode;
  let canContinue = false;
  let onNext = () => {};
  let onBack = () => {};

  if (s.view === "c01") {
    canContinue = s.c1 !== null;
    onNext = () => go("c02");
    onBack = () => go("landing");
    body = (
      <Question eyebrow={COPY.c01.eyebrow} question={COPY.c01.question} hint={COPY.c01.hint} headingRef={headingRef} h1={h1}>
        {C01.map((o, i) => (
          <Choice key={o.label} name="c01" checked={s.c1 === i} onChange={() => set({ c1: i })}>
            <b className="font-semibold">{o.label}:</b> {o.description}
          </Choice>
        ))}
      </Question>
    );
  } else if (s.view === "c02") {
    canContinue = s.c2 !== null;
    onNext = () => go("q", 0);
    onBack = () => go("c01");
    body = (
      <Question eyebrow={COPY.c02.eyebrow} question={COPY.c02.question} hint={COPY.c02.hint} headingRef={headingRef} h1={h1}>
        {C02.map((o, i) => (
          <Choice key={o.label} name="c02" checked={s.c2 === i} onChange={() => set({ c2: i })} description={o.description}>
            <b className="font-semibold">{o.label}</b>
          </Choice>
        ))}
      </Question>
    );
  } else if (s.view === "q") {
    const id = DISPLAY_ORDER[s.idx];
    canContinue = s.answers[id] !== null;
    onNext = () => (s.idx < DISPLAY_ORDER.length - 1 ? go("q", s.idx + 1) : go("c03"));
    onBack = () => (s.idx > 0 ? go("q", s.idx - 1) : go("c02"));
    body = (
      <div>
        <div className="flex justify-between gap-4 text-[13px] text-slate">
          <span>
            {COPY.statements.counter(s.idx + 1, DISPLAY_ORDER.length)}
          </span>
          <span>{COPY.statements.period}</span>
        </div>
        <div
          className="mb-5 mt-3 h-[3px] bg-warm-stone md:mb-10"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={DISPLAY_ORDER.length}
          aria-valuenow={s.idx}
          aria-label="Progress through the statements"
        >
          <div className="h-full bg-rosewood transition-[width] duration-300" style={{ width: `${(s.idx / DISPLAY_ORDER.length) * 100}%` }} />
        </div>
        {s.idx === 0 && (
          <>
            <p className="mb-3 max-w-[64ch] text-[13.5px] leading-[1.55] text-slate md:mb-4 md:text-base md:leading-[1.75]">
              {COPY.statements.intro}
            </p>
            <p className="mb-5 max-w-[64ch] border-l-2 border-rosewood py-0.5 pl-4 text-[13.5px] italic leading-[1.55] text-slate md:mb-10 md:py-1 md:pl-5 md:text-base md:leading-[1.75]">
              {COPY.statements.note}
            </p>
          </>
        )}
        <fieldset>
          <legend className="contents">
            <h1 ref={headingRef} tabIndex={-1} className={h1}>
              {pack.STATEMENTS[id]}
            </h1>
          </legend>
          <div className="mt-5 grid gap-2 md:mt-8 md:gap-3">
            {SCALE.map((label, i) => (
              <Choice
                key={label}
                name={`q${id}`}
                checked={s.answers[id] === i + 1}
                onChange={() => {
                  const answers = [...s.answers];
                  answers[id] = i + 1;
                  set({ answers });
                }}
              >
                {label}
              </Choice>
            ))}
          </div>
        </fieldset>
      </div>
    );
  } else if (s.view === "c03") {
    canContinue = s.c3.length > 0;
    onNext = () => go("c04");
    onBack = () => go("q", DISPLAY_ORDER.length - 1);
    const toggle = (i: number) => {
      if (i === C03_NONE) return set({ c3: s.c3.includes(C03_NONE) ? [] : [C03_NONE] });
      const rest = s.c3.filter((v) => v !== C03_NONE);
      if (rest.includes(i)) return set({ c3: rest.filter((v) => v !== i) });
      if (rest.length >= C03_MAX) return;
      set({ c3: [...rest, i].sort((a, b) => a - b) });
    };
    const full = s.c3.filter((v) => v !== C03_NONE).length >= C03_MAX;
    body = (
      <Question eyebrow={COPY.c03.eyebrow} question={COPY.c03.question} hint={COPY.c03.hint} headingRef={headingRef} h1={h1}>
        {[...C03.map((o) => o.label), C03_NONE_LABEL].map((label, i) => (
          <Choice
            key={label}
            type="checkbox"
            name="c03"
            checked={s.c3.includes(i)}
            disabled={full && !s.c3.includes(i) && i !== C03_NONE}
            onChange={() => toggle(i)}
          >
            {label}
          </Choice>
        ))}
      </Question>
    );
  } else if (s.view === "c04") {
    canContinue = s.c4 !== null;
    onNext = () => go("email");
    onBack = () => go("c03");
    body = (
      <Question eyebrow={COPY.c04.eyebrow} question={COPY.c04.question} hint={COPY.c04.hint} headingRef={headingRef} h1={h1}>
        {C04.map((label, i) => (
          <Choice key={label} name="c04" checked={s.c4 === i} onChange={() => set({ c4: i })}>
            {i + 1}. {label}
          </Choice>
        ))}
      </Question>
    );
  } else if (s.view === "email") {
    return (
      <Column tone="green">
        <h1 ref={headingRef} tabIndex={-1} className={h1}>
          {COPY.email.heading}
        </h1>
        <p className="mt-5 max-w-[60ch] leading-[1.75] text-slate">{COPY.email.body}</p>
        <form
          className="mt-8"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <label className={label} htmlFor="fbd-name">
            {COPY.email.firstName}
          </label>
          <input
            id="fbd-name"
            required
            autoComplete="given-name"
            value={s.firstName}
            onChange={(e) => set({ firstName: e.target.value })}
            className={field}
          />
          <label className={label} htmlFor="fbd-email">
            {COPY.email.email}
          </label>
          <input
            id="fbd-email"
            type="email"
            required
            autoComplete="email"
            value={s.email}
            onChange={(e) => set({ email: e.target.value })}
            className={field}
          />
          <label className={label} htmlFor="fbd-phone">
            {COPY.email.phone}
          </label>
          <input
            id="fbd-phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            value={s.phone}
            onChange={(e) => set({ phone: e.target.value })}
            onBlur={() => setPhoneTouched(true)}
            aria-describedby="fbd-phone-hint"
            aria-invalid={phoneTouched && !phoneOk}
            className={field}
          />
          <p id="fbd-phone-hint" className={cn("mt-2 text-[13px]", phoneTouched && !phoneOk ? "text-rosewood" : "text-slate")}>
            {phoneTouched && !phoneOk ? COPY.email.phoneError : COPY.email.phoneHint}
          </p>
          {/* Hidden from people; catches form-filling bots. */}
          <div aria-hidden="true" className="absolute left-[-10000px] h-px w-px overflow-hidden">
            <label htmlFor="fbd-website">Website</label>
            <input id="fbd-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <label className="mt-7 flex cursor-pointer items-start gap-3 text-[15px] leading-[1.65]">
            <input
              type="checkbox"
              checked={s.consent}
              onChange={(e) => set({ consent: e.target.checked })}
              className="mt-1 h-5 w-5 flex-none accent-rosewood"
            />
            <span>{COPY.email.consent}</span>
          </label>
          {!complete && (
            <p className="mt-6 text-[14px] text-rosewood" role="alert">
              {COPY.email.missing}
            </p>
          )}
          <nav className={actionBar}>
            <button type="button" className={btnSecondary + barButton} onClick={() => go("c04")}>
              {COPY.email.back}
            </button>
            <button type="submit" className={btnPrimary + barButton} disabled={!complete || !phoneOk || submitting}>
              {submitting ? COPY.email.submitting : COPY.email.submit}
            </button>
          </nav>
        </form>
        <p className="mt-10 max-w-[64ch] text-[13px] leading-[1.7] text-slate">{COPY.email.privacy}</p>
      </Column>
    );
  }

  return (
    <Column tone={s.view === "q" ? AREA_TONE[Math.floor(DISPLAY_ORDER[s.idx] / 9)] : "amber"}>
      {body}
      <nav className={actionBar}>
        <button type="button" className={btnSecondary + barButton} onClick={onBack}>
          {COPY.back}
        </button>
        <button type="button" className={btnPrimary + barButton} disabled={!canContinue} onClick={onNext}>
          {COPY.next}
        </button>
      </nav>
    </Column>
  );
}

function Column({ children, tone }: { children: React.ReactNode; tone: Tone }) {
  return <div data-tone={tone} className="fbd-enter mx-auto max-w-[760px] px-6 pb-10 pt-6 md:py-20">{children}</div>;
}

function Question({
  eyebrow,
  question,
  hint,
  headingRef,
  h1,
  children,
}: {
  eyebrow: string;
  question: string;
  hint: string;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  h1: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset>
      <legend className="contents">
        <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-bronze md:mb-5">{eyebrow}</span>
        <h1 ref={headingRef} tabIndex={-1} className={h1}>
          {question}
        </h1>
      </legend>
      <p className="mt-3 text-[14px] text-slate md:mt-4 md:text-[15px]">{hint}</p>
      <div className="mt-5 grid gap-2 md:mt-8 md:gap-3">{children}</div>
    </fieldset>
  );
}

function Choice({
  name,
  checked,
  onChange,
  children,
  description,
  type = "radio",
  disabled = false,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  children: React.ReactNode;
  description?: string;
  type?: "radio" | "checkbox";
  disabled?: boolean;
}) {
  return (
    <label
      className={cn(choice, checked && "fbd-on", disabled && "cursor-not-allowed opacity-50")}
    >
      <input
        type={type}
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className="mt-[3px] h-5 w-5 flex-none accent-rosewood"
      />
      <span>
        {children}
        {description && <small className="mt-0.5 block text-[13px] leading-[1.45] text-slate md:mt-1 md:text-[14px]">{description}</small>}
      </span>
    </label>
  );
}
