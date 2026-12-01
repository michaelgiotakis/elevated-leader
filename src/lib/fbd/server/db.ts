import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { C03_NONE, COPY } from "../content";
import { buildResults, score, type DiagnosticAnswers, type Results } from "../engine";
import type { Pack } from "../pack";
import { packFor } from "../packs";
import { PACK_W } from "../text-w";

let client: SupabaseClient | null = null;

/** Server-only Supabase client using the secret key. Null when the database isn't configured. */
export function db(): SupabaseClient | null {
  if (client) return client;
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return client;
}

export const BASE_URL = (process.env.FBD_BASE_URL ?? "https://diagnostic.theelevatedleader.com.au").replace(/\/$/, "");

export interface DiagnosticRow {
  id: string;
  created_at: string;
  audience: "w" | "m";
  first_name: string;
  email: string;
  consent: boolean;
  c1: number;
  c2: number;
  c3: number[];
  c4: number;
  answers: number[];
  phone: string | null;
  sequence_stopped_at: string | null;
  unsubscribed_at: string | null;
  call_requested_at: string | null;
  call_best_time: string[] | null;
  call_topic: string | null;
  prep_notes: Record<string, string> | null;
  prep_notes_at: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  referrer: string | null;
}

export function inputFromRow(row: DiagnosticRow): DiagnosticAnswers {
  return { answers: row.answers, c1: row.c1, c2: row.c2, c3: row.c3, c4: row.c4, firstName: row.first_name };
}

export function resultsFromRow(row: DiagnosticRow): Results {
  return buildResults(inputFromRow(row), packFor(row.audience));
}

export function links(row: Pick<DiagnosticRow, "id" | "consent">) {
  const results = `${BASE_URL}/results/${row.id}`;
  return {
    results,
    call: `${results}?call=1`,
    unsubscribe: row.consent ? `${BASE_URL}/unsubscribe?id=${row.id}` : null,
  };
}

/** Flat summary columns: easy to read in Supabase and to export to a CRM later. */
export function summaryColumns(input: DiagnosticAnswers, pack: Pack = PACK_W) {
  const { AREA, C01, C02, C03, C04 } = pack;
  const s = score(input.answers);
  const choices = input.c3.filter((i) => i !== C03_NONE);
  return {
    result_type: s.type,
    focus_areas: s.eligible.map((i) => AREA[i]).join("; ") || null,
    area_lead: s.areas[0].total,
    area_design: s.areas[1].total,
    area_operate: s.areas[2].total,
    dimension_totals: Object.fromEntries(s.dimensions.map((d) => [d.name, d.total])),
    goal: C01[input.c1].label,
    instinct: C02[input.c2].label,
    depends_on: input.c3.includes(C03_NONE) ? "None of these" : choices.map((i) => C03[i].label).join("; "),
    effort_return: C04[input.c4],
  };
}

export const CONSENT_TEXT = COPY.email.consent;
