"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";
import { FadeUp } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Trecaff%C3%A8+-+Via+dei+due+Macelli/@41.9033508,7.8708492,7z/data=!4m12!1m2!2m1!1scafe+in+italy!3m8!1s0x132f61ab5cfaaed3:0xf4da7256fe11f8a!8m2!3d41.9033508!4d12.485107!9m1!1b1!15sCg1jYWZlIGluIGl0YWx5Wg8iDWNhZmUgaW4gaXRhbHmSAQRjYWZl4AEA!16s%2Fg%2F11c54_5rm1?entry=ttu&g_ep=EgoyMDI2MDQyOS4wIKXMDSoASAFQAw%3D%3D";

interface ReviewItem {
  text: string;
  author: string;
  origin: string;
}

export default function Reviews() {
  const t = useTranslations("reviews");
  const items = t.raw("items") as ReviewItem[];
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % items.length);
    }, 5500);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length]);

  const goTo = (i: number) => {
    setActive(i);
    resetTimer();
  };

  return (
    <section id="reviews" className="section-padding bg-cream">
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24 items-start">

          {/* Left: heading + badge */}
          <div>
            <FadeUp>
              <span className="label-tag mb-4 block">
                <span className="brass-divider" />
                {t("label")}
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-display text-display-md font-light text-espresso italic mb-10">
                {t("title")}
              </h2>
            </FadeUp>

            {/* Google rating badge */}
            <FadeUp delay={0.2}>
              <div className="inline-flex flex-col gap-3 p-6 bg-crema/60 border border-crema">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-5xl font-light text-espresso tabular-nums">
                    {t("badge_rating")}
                  </span>
                  <div className="flex gap-0.5 mb-1">
                    {[1, 2, 3, 4].map((i) => (
                      <Star key={i} size={14} className="fill-brass text-brass" />
                    ))}
                    <Star size={14} className="fill-brass/50 text-brass" />
                  </div>
                </div>
                <p className="font-body text-sm text-espresso/60 tabular-nums">
                  {t("badge_count")}
                </p>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-body text-xs text-brass hover:text-terracotta transition-colors tracking-wide group"
                >
                  {t("badge_link")}
                  <ExternalLink size={12} className="group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </FadeUp>
          </div>

          {/* Right: carousel */}
          <FadeUp delay={0.2} className="relative min-h-[280px] flex flex-col justify-between">
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={active}
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -32 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  {/* Large quote mark */}
                  <span
                    className="absolute -top-4 -left-2 font-display text-8xl text-brass/15 leading-none select-none pointer-events-none"
                    aria-hidden
                  >
                    &ldquo;
                  </span>

                  <p className="font-display text-xl md:text-2xl font-light italic text-espresso leading-[1.55] mb-8 relative z-10">
                    &ldquo;{items[active].text}&rdquo;
                  </p>

                  <footer className="flex items-center gap-3">
                    <div className="w-8 h-px bg-brass/40" />
                    <div>
                      <cite className="not-italic font-body text-sm font-medium text-espresso">
                        {items[active].author}
                      </cite>
                      <span className="font-body text-xs text-espresso/50 ml-2">
                        {items[active].origin}
                      </span>
                    </div>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-6 mt-10">
              <div className="flex gap-2">
                {items.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={cn(
                      "h-0.5 transition-all duration-400",
                      i === active ? "w-8 bg-terracotta" : "w-4 bg-espresso/20 hover:bg-espresso/40"
                    )}
                    aria-label={`Go to review ${i + 1}`}
                  />
                ))}
              </div>
              <span className="font-body text-xs text-espresso/40 tabular-nums ml-auto">
                {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
