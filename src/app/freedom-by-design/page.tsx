import { Diagnostic } from "@/components/fbd/Diagnostic";

export default function FreedomByDesignPage() {
  return <Diagnostic calendlyUrl={process.env.NEXT_PUBLIC_CALENDLY_URL ?? null} placesFull={process.env.FBD_PLACES_FULL === "true"} />;
}
