import { PACK_M } from "./content-m.ts";
import type { Audience, Pack } from "./pack.ts";
import { PACK_W } from "./text-w.ts";

export const PACKS: Record<Audience, Pack> = { w: PACK_W, m: PACK_M };

/** The pack for a stored or requested audience; anything unknown is the original. */
export function packFor(audience: string | null | undefined): Pack {
  return audience === "m" ? PACK_M : PACK_W;
}

/** Where each version's landing page lives on the diagnostic subdomain. */
export const HOME: Record<Audience, string> = { w: "/", m: "/m" };
