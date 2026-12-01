import { Diagnostic } from "@/components/fbd/Diagnostic";
import { Shell } from "@/components/fbd/Shell";

export default function FreedomByDesignPage() {
  return (
    <Shell>
      <Diagnostic audience="w" placesFull={process.env.FBD_PLACES_FULL === "true"} />
    </Shell>
  );
}
