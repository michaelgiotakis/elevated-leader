"use client";

import { useState } from "react";
import { CALL_TIMES, callTimePhrase } from "@/lib/fbd/content";
import { formatPhone, normalisePhone } from "@/lib/fbd/phone";
import { cn } from "@/lib/utils";
import { usePack } from "./PackContext";
import { btnPrimary, btnSecondary, choice, field, label } from "./styles";

export interface CallState {
  phone: string;
  times: string[];
  topic: string | null;
  requested: boolean;
  notesSent: boolean;
}

const h1 = "font-heading text-[clamp(28px,3.4vw,40px)] leading-[1.18] text-obsidian outline-none";
const eyebrow = "mb-5 block text-xs font-semibold uppercase tracking-[0.2em] text-bronze";

/**
 * The call request page (spec: "Call request page"), then her confirmation with the optional
 * call preparation notes (spec: "Call request confirmation page").
 */
export function CallRequest({
  diagnosticId,
  call,
  onChange,
  onBack,
  headingRef,
}: {
  diagnosticId: string | null;
  call: CallState;
  onChange: (patch: Partial<CallState>) => void;
  onBack: () => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const { COPY, CALL_TOPICS, PREP_QUESTIONS } = usePack();
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  // A number she's still typing isn't wrong yet: check it once she leaves the field.
  const [phoneTouched, setPhoneTouched] = useState(false);

  const phoneOk = normalisePhone(call.phone) !== null;
  const canSend = phoneOk && call.times.length > 0 && !!diagnosticId && !working;

  const request = async () => {
    if (!canSend) return;
    setWorking(true);
    setError(null);
    try {
      const res = await fetch("/api/fbd/call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: diagnosticId, phone: call.phone, times: call.times, topic: call.topic }),
      });
      if (!res.ok) throw new Error();
      onChange({ requested: true });
      window.scrollTo(0, 0);
    } catch {
      setError(COPY.call.error);
    }
    setWorking(false);
  };

  const sendNotes = async () => {
    if (!Object.values(notes).some((v) => v.trim()) || working) return;
    setWorking(true);
    setError(null);
    try {
      const res = await fetch("/api/fbd/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: diagnosticId, notes }),
      });
      if (!res.ok) throw new Error();
      onChange({ notesSent: true });
    } catch {
      setError(COPY.call.notesError);
    }
    setWorking(false);
  };

  if (call.requested) {
    const when = callTimePhrase(call.times);
    return (
      <div data-tone="green" className="fbd-enter mx-auto max-w-[760px] px-6 py-14 md:py-20">
        <span className={eyebrow}>{COPY.call.eyebrow}</span>
        <h1 ref={headingRef} tabIndex={-1} className={h1}>
          {COPY.call.done}
        </h1>
        <p className="mt-6 max-w-[62ch] leading-[1.8] text-slate">{COPY.call.doneBody(formatPhone(call.phone), when)}</p>

        <section className="mt-14 border-t border-warm-stone pt-10">
          <h2 className="font-sans text-[clamp(20px,2.2vw,24px)] font-semibold leading-[1.3] text-obsidian">{COPY.call.notesHeading}</h2>
          {call.notesSent ? (
            <p className="mt-4 max-w-[62ch] leading-[1.8] text-slate" role="status">
              {COPY.call.notesThanks}
            </p>
          ) : (
            <>
              <p className="mt-4 max-w-[62ch] leading-[1.8] text-slate">{COPY.call.notesIntro}</p>
              <ol className="mt-4">
                {PREP_QUESTIONS.map((q, i) => (
                  <li key={q.key}>
                    <label className={label} htmlFor={`fbd-note-${q.key}`}>
                      {i + 1}. {q.label} <span className="font-normal text-slate">{q.question}</span>
                    </label>
                    <textarea
                      id={`fbd-note-${q.key}`}
                      rows={3}
                      value={notes[q.key] ?? ""}
                      onChange={(e) => setNotes({ ...notes, [q.key]: e.target.value })}
                      className={cn(field, "resize-y leading-[1.6]")}
                    />
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <button
                  type="button"
                  className={btnPrimary}
                  onClick={sendNotes}
                  disabled={working || !Object.values(notes).some((v) => v.trim())}
                >
                  {working ? COPY.call.sending : COPY.call.notesButton}
                </button>
                <span className="text-[14px] text-slate">{COPY.call.notesAlt}</span>
              </div>
            </>
          )}
          {error && (
            <p className="mt-6 text-[14px] text-rosewood" role="alert">
              {error}
            </p>
          )}
        </section>

        <nav className="mt-12">
          <button type="button" className={btnSecondary} onClick={onBack}>
            {COPY.call.back}
          </button>
        </nav>
      </div>
    );
  }

  const toggleTime = (t: string) =>
    onChange({ times: call.times.includes(t) ? call.times.filter((x) => x !== t) : [...call.times, t] });

  return (
    <div data-tone="amber" className="fbd-enter mx-auto max-w-[760px] px-6 py-14 md:py-20">
      <span className={eyebrow}>{COPY.call.eyebrow}</span>
      <h1 ref={headingRef} tabIndex={-1} className={h1}>
        {COPY.call.heading}
      </h1>
      <p className="mt-6 max-w-[62ch] leading-[1.8] text-slate">{COPY.call.body}</p>

      <form
        className="mt-6"
        onSubmit={(e) => {
          e.preventDefault();
          request();
        }}
      >
        <label className={label} htmlFor="fbd-call-phone">
          {COPY.call.phone}
        </label>
        <input
          id="fbd-call-phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          value={call.phone}
          onChange={(e) => onChange({ phone: e.target.value })}
          onBlur={() => setPhoneTouched(true)}
          aria-invalid={phoneTouched && !phoneOk}
          className={field}
        />
        {phoneTouched && !phoneOk && <p className="mt-2 text-[13px] text-rosewood">{COPY.email.phoneError}</p>}

        <fieldset className="mt-8">
          <legend className="text-[14px] font-semibold">
            {COPY.call.times} <span className="font-normal text-slate">{COPY.call.timesHint}</span>
          </legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {CALL_TIMES.map((t) => (
              <label key={t} className={cn(choice, call.times.includes(t) && "fbd-on")}>
                <input
                  type="checkbox"
                  checked={call.times.includes(t)}
                  onChange={() => toggleTime(t)}
                  className="mt-[3px] h-5 w-5 flex-none accent-rosewood"
                />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-8">
          <legend className="text-[14px] font-semibold">{COPY.call.topic}</legend>
          <div className="mt-3 grid gap-2">
            {CALL_TOPICS.map((t) => (
              <label key={t} className={cn(choice, call.topic === t && "fbd-on")}>
                <input
                  type="radio"
                  name="fbd-call-topic"
                  checked={call.topic === t}
                  onChange={() => onChange({ topic: t })}
                  className="mt-[3px] h-5 w-5 flex-none accent-rosewood"
                />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {!diagnosticId && (
          <p className="mt-6 text-[14px] text-rosewood" role="alert">
            {COPY.call.noSave}
          </p>
        )}
        {error && (
          <p className="mt-6 text-[14px] text-rosewood" role="alert">
            {error}
          </p>
        )}

        <nav className="mt-10 flex flex-wrap justify-between gap-3">
          <button type="button" className={btnSecondary} onClick={onBack}>
            {COPY.call.back}
          </button>
          <button type="submit" className={btnPrimary} disabled={!canSend}>
            {working ? COPY.call.sending : COPY.call.button}
          </button>
        </nav>
      </form>
    </div>
  );
}
