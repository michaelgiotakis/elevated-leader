import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Diagnostic } from "@/components/fbd/Diagnostic";
import { db, type DiagnosticRow } from "@/lib/fbd/server/db";

export const metadata: Metadata = {
  title: { absolute: "Your Freedom By Design results | The Elevated Leader" },
  robots: { index: false, follow: false },
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Her results link from the emails: /results/{id}, and ?book=1 to open booking. */
export default async function SavedResults({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ book?: string }>;
}) {
  const { id } = await params;
  const { book } = await searchParams;
  const supabase = db();
  if (!supabase || !UUID.test(id)) notFound();

  const { data: row } = await supabase.from("fbd_diagnostics").select("*").eq("id", id).maybeSingle<DiagnosticRow>();
  if (!row) notFound();

  return (
    <Diagnostic
      calendlyUrl={process.env.NEXT_PUBLIC_CALENDLY_URL ?? null}
      placesFull={process.env.FBD_PLACES_FULL === "true"}
      openBooking={book === "1"}
      saved={{
        answers: row.answers,
        c1: row.c1,
        c2: row.c2,
        c3: row.c3,
        c4: row.c4,
        firstName: row.first_name,
        email: row.email,
        consent: row.consent,
        diagnosticId: row.id,
      }}
    />
  );
}
