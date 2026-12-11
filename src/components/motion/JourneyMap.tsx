"use client";

import { useEffect, useRef } from "react";
import { EditorialImage } from "@/components/ui/EditorialImage";

// The printed route on experience-journey-map.webp, traced in the image's own 1920×823 space.
const ROUTE = "M422,207C424,208 431,209 435,211C439,213 443,217 447,218C451,219 455,219 459,219C463,219 468,217 472,217C476,217 480,217 484,218C488,219 492,220 496,221C500,222 505,222 509,224C513,226 517,230 521,233C525,236 529,242 533,244C537,246 542,246 546,247C550,248 553,249 558,250C563,251 570,253 575,254C580,255 583,255 587,255C591,255 595,254 599,256C603,259 608,265 612,270C616,275 620,283 624,287C628,291 632,294 636,296C640,298 645,298 649,299C653,300 657,301 661,302C665,303 669,303 673,306C677,309 682,311 686,318C690,325 694,342 698,348C702,354 706,351 710,352C714,353 719,356 723,355C727,354 731,349 735,346C739,343 743,341 747,339C751,338 756,337 760,337C764,337 768,339 772,339C776,339 780,339 784,337C788,335 793,331 797,329C801,327 805,325 809,324C813,323 817,322 821,322C825,322 830,323 834,324C838,325 842,329 846,329C850,329 855,319 859,325C863,331 865,348 871,363C877,378 890,406 896,417C902,428 904,425 908,427C912,429 916,431 920,431C924,431 929,431 933,429C937,427 939,424 945,421C951,419 964,416 970,414C976,412 978,412 982,411C986,410 990,410 994,410C998,410 1003,410 1007,411C1011,412 1015,414 1019,416C1023,418 1027,418 1031,421C1035,424 1040,430 1044,436C1048,442 1052,451 1056,458C1060,465 1064,469 1068,476C1072,483 1077,493 1081,498C1085,503 1089,504 1093,506C1097,509 1101,510 1105,513C1109,516 1114,521 1118,523C1122,525 1126,527 1130,527C1134,527 1138,526 1142,525C1146,524 1151,523 1155,521C1159,519 1163,515 1167,512C1171,509 1175,507 1179,505C1183,503 1188,503 1192,502C1196,502 1200,503 1204,502C1208,501 1212,500 1216,498C1220,496 1224,491 1229,492C1234,493 1240,500 1245,502C1250,505 1254,505 1258,507C1262,509 1266,510 1270,516C1274,522 1278,535 1282,542C1286,549 1291,556 1295,560C1299,564 1303,563 1307,565C1311,567 1315,570 1319,572C1323,574 1329,576 1332,577C1335,578 1335,577 1336,577";
// Each stop: x, y, and how far along the route it sits (0–1), measured once from the path.
const STOPS = [
  [558, 251, 0.128],
  [716, 355, 0.305],
  [854, 329, 0.432],
  [875, 394, 0.5],
  [1100, 505, 0.75],
  [1225, 494, 0.871],
];
const END = [1337, 577];
const DRAW_MS = 4200;
const DELAY_MS = 500;

/** The journey map: a bronze line traces the route, stop by stop, when the map comes into view. */
export function JourneyMap() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => {
      if (el.getBoundingClientRect().top > innerHeight * 0.8) return;
      removeEventListener("scroll", start);
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("jm-go")));
    };
    const raf = requestAnimationFrame(() => {
      el.classList.add("jm-armed");
      addEventListener("scroll", start, { passive: true });
      start();
    });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", start);
    };
  }, []);

  return (
    <div ref={ref} className="relative aspect-[16/9] overflow-hidden rounded bg-warm-stone/40 md:aspect-[21/9]">
      <EditorialImage
        src="/images/editorial-webp/experience-journey-map.webp"
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="(min-width: 1280px) 1152px, 100vw"
        className="object-cover"
      />
      <svg
        aria-hidden
        viewBox="0 0 1920 823"
        preserveAspectRatio="xMidYMid slice"
        className="jm-overlay absolute inset-0 h-full w-full"
      >
        <defs>
          <filter id="jm-glow" x="-5%" y="-20%" width="110%" height="140%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>
        <path d={ROUTE} pathLength={1} className="jm-line" stroke="#E3C08F" strokeWidth={14} opacity={0.55} filter="url(#jm-glow)" />
        <path d={ROUTE} pathLength={1} className="jm-line" stroke="#B8864C" strokeWidth={4.5} />
        {STOPS.map(([x, y, at]) => (
          <circle key={x} cx={x} cy={y} r={16} className="jm-pulse" style={{ animationDelay: `${DELAY_MS + at * DRAW_MS}ms` }} />
        ))}
        <circle
          cx={END[0]}
          cy={END[1]}
          r={26}
          className="jm-pulse jm-arrive"
          style={{ animationDelay: `${DELAY_MS + DRAW_MS}ms` }}
        />
      </svg>
    </div>
  );
}
