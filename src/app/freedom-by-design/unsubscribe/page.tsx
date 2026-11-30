import type { Metadata } from "next";
import { Unsubscribe } from "@/components/fbd/Unsubscribe";

export const metadata: Metadata = {
  title: { absolute: "Unsubscribe | The Elevated Leader" },
  robots: { index: false, follow: false },
};

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  return <Unsubscribe id={id ?? ""} />;
}
