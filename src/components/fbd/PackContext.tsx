"use client";

import { createContext, useContext } from "react";
import type { Audience, Pack } from "@/lib/fbd/pack";
import { PACKS } from "@/lib/fbd/packs";

const PackCtx = createContext<Pack>(PACKS.w);

/** Gives every diagnostic screen the wording for its audience (women's or men's). */
export function PackProvider({ audience, children }: { audience: Audience; children: React.ReactNode }) {
  return <PackCtx.Provider value={PACKS[audience]}>{children}</PackCtx.Provider>;
}

export const usePack = () => useContext(PackCtx);
