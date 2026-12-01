import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Diagnostic } from "@/components/fbd/Diagnostic";
import { Shell } from "@/components/fbd/Shell";
import { formatPhone } from "@/lib/fbd/phone";
import { db, type DiagnosticRow } from "@/lib/fbd/server/db";

export const metadata: Metadata = {
  title: { absolute: "Your Freedom By Design results | The Elevated Leader" },
  robots: { index: false, follow: false },
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Her results link from the emails: /results/{id}. ?call=1 opens the call request page
 * (or her confirmation once she has requested); ?book=1 from emails sent before the change does too.
 */
export default async function SavedResults({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ call?: string; book?: string }>;
}) {
  const { id } = await params;
  const { call, book } = await searchParams;
  const supabase = db();
  if (!supabase || !UUID.test(id)) notFound();

  const { data: row } = await supabase
    .from("fbd_diagnostics")
    .select("*")
    .eq("id", id)
    .maybeSingle<DiagnosticRow>();
  if (!row) notFound();

  const audience = row.audience === "m" ? "m" : "w";
  return (
    <Shell audience={audience}>
      <Diagnostic
        audience={audience}
        placesFull={process.env.FBD_PLACES_FULL === "true"}
        openCall={call === "1" || book === "1"}
        saved={{
          answers: row.answers,
          c1: row.c1,
          c2: row.c2,
          c3: row.c3,
          c4: row.c4,
          firstName: row.first_name,
          email: row.email,
          phone: row.phone ? formatPhone(row.phone) : "",
          consent: row.consent,
          call: {
            times: row.call_best_time ?? [],
            topic: row.call_topic,
            requested: !!row.call_requested_at,
            notesSent: !!row.prep_notes_at,
          },
          diagnosticId: row.id,
        }}
      />
    </Shell>
  );
}
