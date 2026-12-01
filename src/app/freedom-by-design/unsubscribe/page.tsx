import type { Metadata } from "next";
import { Shell } from "@/components/fbd/Shell";
import { Unsubscribe } from "@/components/fbd/Unsubscribe";
import { db } from "@/lib/fbd/server/db";

export const metadata: Metadata = {
  title: { absolute: "Unsubscribe | The Elevated Leader" },
  robots: { index: false, follow: false },
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  // Shown in the look of the version she took.
  let audience: "w" | "m" = "w";
  const supabase = db();
  if (supabase && id && UUID.test(id)) {
    const { data } = await supabase.from("fbd_diagnostics").select("audience").eq("id", id).maybeSingle();
    if (data?.audience === "m") audience = "m";
  }
  return (
    <Shell audience={audience}>
      <Unsubscribe id={id ?? ""} />
    </Shell>
  );
}
