"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const GOOGLE_RESERVE_URL =
  "https://www.google.com/maps/reserve/v/dine/c/HyTPhNXg_tY?source=pa&opi=79508299&hl=en";

const HERO_IMAGES = [
  {
    src: "/images/cafe-img.webp",
    alt: "Trecaffè — Via dei Due Macelli, Roma",
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=90",
    alt: "Barista pouring latte art cappuccino",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1920&q=90",
    alt: "Morning light through cafe window",
  },
];

// Stagger variants — content animates in on MOUNT, not on scroll
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};
const lineReveal = {
  hidden: { yPercent: 105 },
  show: { yPercent: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const t = useTranslations("hero");

  const wrapperRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const img0Ref = useRef<HTMLDivElement>(null);
  const img1Ref = useRef<HTMLDivElement>(null);
  const img2Ref = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // GSAP only handles: image crossfade + background zoom on scroll.
  // All text is Framer Motion mount animations — visible immediately.
  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    // Pinned scroll only on desktop — mobile gets a static hero
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const wrapper = wrapperRef.current;
      const sticky = stickyRef.current;
      if (!wrapper || !sticky) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "+=220%",
          pin: sticky,
          scrub: 1.5,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      // Background zoom throughout
      tl.fromTo(img0Ref.current, { scale: 1 }, { scale: 1.14, ease: "none" }, 0);

      // Image 1 crossfades in at 35% scroll
      tl.fromTo(img1Ref.current, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1.14, ease: "none" }, 0.3);

      // Image 2 crossfades in at 65% scroll
      tl.fromTo(img2Ref.current, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1.14, ease: "none" }, 0.62);
    });

    return () => mm.revert();
  }, []);

  const headlineLines = t("headline").split("\n");

  return (
    <section ref={wrapperRef} className="relative h-screen lg:h-[320vh]">
      <div ref={stickyRef} className="sticky top-0 h-screen w-full overflow-hidden">

        {/* ── Background image stack ── */}
        <div className="absolute inset-0 z-0">
          <div ref={img0Ref} className="absolute inset-0 will-change-transform">
            <Image src={HERO_IMAGES[0].src} alt={HERO_IMAGES[0].alt} fill priority
              className="object-cover object-center" sizes="100vw" />
          </div>
          <div ref={img1Ref} className="absolute inset-0 opacity-0 will-change-transform">
            <Image src={HERO_IMAGES[1].src} alt={HERO_IMAGES[1].alt} fill
              className="object-cover object-center" sizes="100vw" />
          </div>
          <div ref={img2Ref} className="absolute inset-0 opacity-0 will-change-transform">
            <Image src={HERO_IMAGES[2].src} alt={HERO_IMAGES[2].alt} fill
              className="object-cover object-center" sizes="100vw" />
          </div>
        </div>

        {/* ── Overlays ── */}
        {/* Strong top gradient so navbar text is always legible */}
        <div className="absolute inset-x-0 top-0 h-40 z-[2] bg-gradient-to-b from-ink/70 to-transparent pointer-events-none" />
        {/* Main atmospheric overlay */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-br from-ink/65 via-ink/30 to-ink/70" />
        {/* Bottom gradient for text legibility */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 z-[2] bg-gradient-to-t from-ink/80 via-ink/30 to-transparent pointer-events-none" />

        {/* ── Film grain ── */}
        <div className="grain-layer absolute inset-0 z-[3] pointer-events-none" aria-hidden />

        {/* ── Top brass line ── */}
        <div className="absolute top-0 left-0 right-0 z-[5] h-px bg-gradient-to-r from-transparent via-brass/50 to-transparent" />

        {/* ── Content — animates in on mount via Framer Motion ── */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="absolute inset-x-0 bottom-0 top-16 md:top-20 z-[10] flex flex-col justify-end overflow-hidden"
        >
          <div className="px-5 md:px-14 lg:px-20 pb-14 md:pb-20 max-w-[1280px] w-full mx-auto">

            {/* Location badge */}
            <motion.div variants={item} className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-brass/70 shrink-0" />
              <span className="font-body text-[10px] tracking-[0.35em] uppercase text-cream/65">
                Roma · Via dei Due Macelli · 4.6★
              </span>
            </motion.div>

            {/* Headline — each line clips upward */}
            <div className="mb-7">
              {headlineLines.map((line, i) => (
                <div key={i} className="overflow-hidden leading-[1.02]">
                  <motion.div
                    variants={lineReveal}
                    className="font-display text-cream will-change-transform"
                    style={{
                      fontSize: "clamp(2.8rem, 7vw, 7rem)",
                      fontWeight: 300,
                      letterSpacing: "-0.02em",
                      fontStyle: i === 1 ? "italic" : "normal",
                    }}
                  >
                    {line}
                  </motion.div>
                </div>
              ))}
            </div>

            {/* Subhead */}
            <motion.p
              variants={item}
              className="font-body text-sm md:text-lg text-cream/65 mb-8 md:mb-10 max-w-xs md:max-w-md leading-[1.75]"
            >
              {t("subhead")}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={item} className="flex flex-wrap gap-4 items-center">
              <a
                href={GOOGLE_RESERVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 bg-terracotta text-cream font-body text-[11px] tracking-[0.22em] uppercase px-8 py-4 overflow-hidden transition-colors duration-300 hover:bg-terracotta/85 active:scale-[0.97]"
              >
                <span className="absolute inset-0 bg-white/8 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                <span className="relative">{t("cta_reserve")}</span>
                <span className="relative opacity-60 group-hover:translate-x-1 transition-transform duration-200">→</span>
              </a>
              <a
                href="#menu"
                className="inline-flex items-center gap-2 font-body text-[11px] tracking-[0.22em] uppercase text-cream/55 hover:text-cream transition-colors duration-300 group"
              >
                {t("cta_menu")}
                <span className="w-0 group-hover:w-7 h-px bg-brass transition-all duration-400 ease-out" />
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* ── Scroll indicator — fades out as soon as scroll starts ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="scroll-indicator absolute bottom-8 right-8 md:right-14 z-[10] flex flex-col items-center gap-3 pointer-events-none"
        >
          <span className="font-body text-[8px] tracking-[0.4em] uppercase text-cream/30 [writing-mode:vertical-lr] rotate-180">
            Scorri
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-cream/35 to-transparent relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-5 bg-cream/60 animate-scroll-line" />
          </div>
        </motion.div>

        {/* ── Progress bar — desktop only ── */}
        <div className="absolute bottom-0 left-0 right-0 z-[10] h-px bg-cream/5 hidden lg:block">
          <div
            ref={progressRef}
            className="h-full bg-brass/60 origin-left"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </section>
  );
}
