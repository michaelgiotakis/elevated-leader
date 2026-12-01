import "server-only";
import { packFor } from "../packs";
import { formatPhone } from "../phone";
import type { ProspectSummary } from "../emails";
import { links, resultsFromRow, summaryColumns, inputFromRow, type DiagnosticRow } from "./db";

const sydney = new Intl.DateTimeFormat("en-AU", {
  timeZone: "Australia/Sydney",
  dateStyle: "medium",
  timeStyle: "short",
});

/** Turns her stored row into what the info@ notifications show. */
export function prospectSummary(row: DiagnosticRow): ProspectSummary {
  const pack = packFor(row.audience);
  const r = resultsFromRow(row);
  const s = summaryColumns(inputFromRow(row), pack);
  const utm = [row.utm_source, row.utm_medium, row.utm_campaign].filter(Boolean).join(" / ");
  return {
    firstName: row.first_name,
    email: row.email,
    phone: row.phone ? formatPhone(row.phone) : null,
    completedAt: `${sydney.format(new Date(row.created_at))} Sydney time`,
    consent: row.consent,
    source: utm || row.referrer || null,
    goal: s.goal,
    instinct: s.instinct,
    dependsOn: s.depends_on,
    effortReturn: s.effort_return,
    resultType: r.type,
    resultHeading: r.part1.heading,
    areas: { lead: s.area_lead, design: s.area_design, operate: s.area_operate },
    focusAreas: s.focus_areas,
    resultsUrl: links(row).results,
    call: row.call_requested_at ? { times: row.call_best_time ?? [], topic: row.call_topic } : undefined,
    notes: row.prep_notes
      ? pack.PREP_QUESTIONS.map((q) => ({ label: `${q.label} ${q.question}`, answer: row.prep_notes?.[q.key] ?? "" }))
      : undefined,
  };
}
