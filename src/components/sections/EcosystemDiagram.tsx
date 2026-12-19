const point = (cx: number, cy: number, r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [Number((cx + r * Math.cos(a)).toFixed(2)), Number((cy + r * Math.sin(a)).toFixed(2))] as const;
};

// Nine connected elements, each joined to its neighbours and across the circle.
const NINE = Array.from({ length: 9 }, (_, i) => point(100, 100, 74, i * 40));
// Three parts holding one another up, with nobody needed at the centre.
const THREE = [0, 120, 240].map((d) => point(100, 108, 42, d));

function TelMotif() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="h-[150px] w-[150px] md:h-[180px] md:w-[180px]">
      <g fill="none" stroke="#E3C08F">
        <circle cx="100" cy="100" r="74" strokeWidth="1" opacity="0.55" />
        {NINE.map(([x, y], i) => {
          const [x2, y2] = NINE[(i + 3) % 9];
          return <line key={i} x1={x} y1={y} x2={x2} y2={y2} strokeWidth="0.8" opacity="0.35" />;
        })}
      </g>
      {NINE.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="#B8864C" />
      ))}
    </svg>
  );
}

function BusinessMotif() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="h-[150px] w-[150px] md:h-[180px] md:w-[180px]">
      <g fill="none" stroke="#B8864C" strokeWidth="1.6">
        {THREE.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="46" fill="#B8864C" fillOpacity="0.07" />
        ))}
      </g>
      {THREE.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="#7B4444" />
      ))}
    </svg>
  );
}

const panels = {
  tel: {
    eyebrow: "Designed by TEL",
    title: "The Elevated Leader Ecosystem",
    items: ["Nine connected elements", "Structured development", "Practical application"],
  },
  you: {
    eyebrow: "Built by you",
    title: "Your business ecosystem",
    items: ["A more capable leader", "A deliberately designed business", "A more autonomous organisation"],
  },
};

function Panel({ side }: { side: "tel" | "you" }) {
  const p = panels[side];
  const dark = side === "tel";
  return (
    <div
      className={`flex flex-col items-center rounded-md px-7 py-10 text-center md:px-10 md:py-12 ${
        dark ? "bg-[radial-gradient(ellipse_at_50%_30%,#323847_0%,#161D29_80%)] text-ivory" : "bg-ivory text-obsidian"
      }`}
    >
      {dark ? <TelMotif /> : <BusinessMotif />}
      <p className={`mt-7 text-[12px] font-semibold uppercase tracking-[0.16em] ${dark ? "text-gold" : "text-rosewood"}`}>{p.eyebrow}</p>
      <h3 className="mb-6 mt-2.5 font-heading text-[24px] font-normal leading-[1.25] md:text-[27px]">{p.title}</h3>
      <ul className="w-full max-w-[320px]">
        {p.items.map((item) => (
          <li key={item} className={`border-t py-3.5 text-[15px] ${dark ? "border-warm-stone/25 text-sand" : "border-warm-stone text-obsidian/75"}`}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** What TEL has designed, and what the founder builds with it. */
export function EcosystemDiagram() {
  return (
    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1fr_170px_1fr] lg:gap-7">
      <Panel side="tel" />
      <div className="flex flex-col items-center justify-center gap-3 text-center">
        <p className="max-w-[170px] font-heading text-[17px] italic leading-[1.35] text-rosewood">Capability development and transfer</p>
        <svg viewBox="0 0 120 12" aria-hidden="true" className="hidden w-[120px] lg:block">
          <path d="M0 6H118M112 1l6 5-6 5" fill="none" stroke="#B8864C" strokeWidth="1.4" />
        </svg>
        <svg viewBox="0 0 12 48" aria-hidden="true" className="h-12 lg:hidden">
          <path d="M6 0V46M1 40l5 6 5-6" fill="none" stroke="#B8864C" strokeWidth="1.4" />
        </svg>
      </div>
      <Panel side="you" />
    </div>
  );
}
