"use client";

import { useReducedMotion } from "framer-motion";

const ITEMS = [
  "Espresso Artigianale",
  "·",
  "Pasticceria Fresca",
  "·",
  "Cuore di Roma",
  "·",
  "Via dei Due Macelli",
  "·",
  "Cappuccino Perfetto",
  "·",
  "Fontana di Trevi",
  "·",
  "Dolci Tradizionali",
  "·",
  "4.6★ su Google",
  "·",
];

// Duplicate 3× so the loop is seamless
const TRACK = [...ITEMS, ...ITEMS, ...ITEMS];

export default function Marquee({
  bg = "bg-espresso",
  textColor = "text-cream/40",
}: {
  bg?: string;
  textColor?: string;
}) {
  const shouldReduce = useReducedMotion();

  return (
    <div className={`${bg} py-4 overflow-hidden`} aria-hidden>
      <div
        className="flex whitespace-nowrap"
        style={
          shouldReduce
            ? {}
            : {
                animation: "marquee-scroll 30s linear infinite",
              }
        }
      >
        {TRACK.map((item, i) => (
          <span
            key={i}
            className={`font-body text-[10px] tracking-[0.3em] uppercase mx-5 shrink-0 ${
              item === "·" ? "text-brass" : textColor
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
