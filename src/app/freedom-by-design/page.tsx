import { Diagnostic } from "@/components/fbd/Diagnostic";

export default function FreedomByDesignPage() {
  return <Diagnostic placesFull={process.env.FBD_PLACES_FULL === "true"} />;
}
