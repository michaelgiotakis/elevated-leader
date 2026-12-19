const point = (cx: number, cy: number, r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [Number((cx + r * Math.cos(a)).toFixed(2)), Number((cy + r * Math.sin(a)).toFixed(2))] as const;
};

// Nine connected elements, each joined to its neighbours and across the circle.
const NINE = Array.from({ length: 9 }, (_, i) => point(80, 80, 72, i * 40));
// Three parts holding one another up, with nobody needed at the centre.
const THREE = [0, 120, 240].map((d) => point(80, 88, 39, d));

const motifClass = "h-[88px] w-[88px] shrink-0 md:h-[112px] md:w-[112px]";

function TelMotif() {
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" className={motifClass}>
      <g fill="none" stroke="#B8864C">
        <circle cx="80" cy="80" r="72" strokeWidth="1.4" opacity="0.7" />
        {NINE.map(([x, y], i) => {
          const [x2, y2] = NINE[(i + 3) % 9];
          return <line key={i} x1={x} y1={y} x2={x2} y2={y2} strokeWidth="1.1" opacity="0.45" />;
        })}
      </g>
      {NINE.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill="#B8864C" />
      ))}
    </svg>
  );
}

function BusinessMotif() {
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" className={motifClass}>
      <g fill="#E3C08F" fillOpacity="0.08" stroke="#E3C08F" strokeWidth="1.8">
        {THREE.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="43" />
        ))}
      </g>
      {THREE.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill="#C98C8C" />
      ))}
    </svg>
  );
}

const panels = [
  {
    Motif: TelMotif,
    eyebrow: "Designed by TEL",
    title: "The Elevated Leader Ecosystem",
    items: ["Nine connected elements", "Structured development", "Practical application"],
    tone: { box: "border-warm-stone bg-[#FFFDF8]", eyebrow: "text-rosewood", item: "border-rosewood/20 text-obsidian/80" },
  },
  {
    Motif: BusinessMotif,
    eyebrow: "Built by you",
    title: "Your business ecosystem",
    items: ["A more capable leader", "A deliberately designed business", "A more autonomous organisation"],
    tone: { box: "border-obsidian bg-obsidian text-ivory", eyebrow: "text-gold", item: "border-warm-stone/20 text-warm-stone" },
  },
];

function Panel({ Motif, eyebrow, title, items, tone }: (typeof panels)[number]) {
  return (
    <div className={`rounded-md border px-7 py-7 md:px-9 md:py-8 ${tone.box}`}>
      <div className="mb-6 flex items-center justify-between gap-5">
        <div>
          <p className={`mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] ${tone.eyebrow}`}>{eyebrow}</p>
          <h3 className="text-balance font-heading text-[23px] font-normal leading-[1.25] md:text-[27px]">{title}</h3>
        </div>
        <Motif />
      </div>
      <ul>
        {items.map((item) => (
          <li key={item} className={`border-t py-3.5 text-[15px] last:pb-0 md:text-[16px] ${tone.item}`}>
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
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_170px_1fr] lg:gap-5">
      <Panel {...panels[0]} />
      <div className="flex flex-col items-center gap-3 text-center">
        <svg viewBox="0 0 160 12" aria-hidden="true" className="hidden w-full lg:block">
          <path d="M0 6H158M152 1l6 5-6 5" fill="none" stroke="#B8864C" strokeWidth="1.4" />
        </svg>
        <p className="max-w-[170px] text-[12px] font-semibold uppercase leading-[1.55] tracking-[0.14em] text-rosewood">
          Capability development and transfer
        </p>
        <svg viewBox="0 0 12 40" aria-hidden="true" className="h-10 lg:hidden">
          <path d="M6 0V38M1 32l5 6 5-6" fill="none" stroke="#B8864C" strokeWidth="1.4" />
        </svg>
      </div>
      <Panel {...panels[1]} />
    </div>
  );
}
