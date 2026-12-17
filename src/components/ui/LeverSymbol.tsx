import Image from "next/image";

// The three lever symbols, drawn from the brand's symbol set (flat bronze), each set
// in its lever's own atmosphere: midnight for Self, warm stone for Structure,
// eucalyptus for Leverage.
const SYMBOL = {
  self: { src: "/images/lever-symbols/self.svg", width: 290, height: 300 },
  structure: { src: "/images/lever-symbols/structure.svg", width: 330, height: 285 },
  leverage: { src: "/images/lever-symbols/leverage.svg", width: 315, height: 295 },
} as const;

const ATMOSPHERE = {
  self: "bg-[radial-gradient(ellipse_at_50%_42%,#323847_0%,#161D29_78%)]",
  structure: "bg-[radial-gradient(ellipse_at_50%_42%,#F6F1E9_0%,#E4D9CB_70%,#D4C7B7_100%)]",
  leverage: "bg-[radial-gradient(ellipse_at_50%_42%,#4E7264_0%,#2C4339_80%)]",
} as const;

export type Lever = keyof typeof SYMBOL;

/** Fills its (relative, sized) parent. `wide` suits landscape frames, where the symbol needs more height.
 *  `bare` drops the atmosphere and sets the symbol on its own, filling the parent's height.
 *  `metallic` uses the brushed rose-bronze finish from the brand's symbol set. */
export function LeverSymbol({
  lever,
  wide = false,
  bare = false,
  metallic = false,
  className = "",
}: {
  lever: Lever;
  wide?: boolean;
  bare?: boolean;
  metallic?: boolean;
  className?: string;
}) {
  const s = SYMBOL[lever];
  const src = metallic ? s.src.replace(".svg", "-metallic.svg") : s.src;
  if (bare) {
    return (
      <div className={`absolute inset-0 flex items-center justify-center ${className}`}>
        <Image src={src} alt="" width={s.width} height={s.height} unoptimized className="h-full w-auto max-w-full object-contain" />
      </div>
    );
  }
  return (
    <div className={`absolute inset-0 flex items-center justify-center ${ATMOSPHERE[lever]} ${className}`}>
      <Image
        src={src}
        alt=""
        width={s.width}
        height={s.height}
        unoptimized
        className={`${wide ? "h-[60%]" : "h-[46%]"} w-auto max-w-[62%] object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.18)]`}
      />
    </div>
  );
}
