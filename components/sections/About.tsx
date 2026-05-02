"use client";

import { useTranslations } from "next-intl";
import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { FadeUp } from "@/components/ui/motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function CountUp({ target, suffix = "", decimals = 0 }: { target: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;

    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
      onUpdate: () => {
        el.textContent = obj.val.toFixed(decimals) + suffix;
      },
    });
  }, [target, suffix, decimals]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function About() {
  const t = useTranslations("about");
  const tConcept = useTranslations("concept");
  const shouldReduce = useReducedMotion();
  const imageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduce ? ["0%", "0%"] : ["-10%", "10%"]
  );

  const conceptItems = tConcept.raw("items") as { name: string; desc: string }[];

  return (
    <>
      {/* ── About / Story ── */}
      <section id="about" className="section-padding bg-cream overflow-hidden">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">

            {/* Image column */}
            <div ref={imageRef} className="relative aspect-[3/4] overflow-hidden order-2 lg:order-1">
              <motion.div style={{ y }} className="absolute inset-0 scale-[1.18]">
                <Image
                  src="/images/cafe-img2.webp"
                  alt="Interno di Trecaffè Roma — l'atmosfera calda del nostro locale"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>

              {/* Corner coffee bean accent image */}
              <motion.div
                initial={{ opacity: 0, x: 32, y: 32 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-6 -right-6 lg:-right-10 w-2/5 aspect-square overflow-hidden border-4 border-cream shadow-2xl z-10"
              >
                <Image
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=85"
                  alt="Chicchi di caffè selezionati per Trecaffè"
                  fill
                  className="object-cover"
                  sizes="200px"
                />
              </motion.div>

              {/* Brass corner accents */}
              <div className="absolute top-6 -left-3 w-6 h-24 border-t border-l border-brass/30 pointer-events-none" />
              <div className="absolute -bottom-3 right-10 w-24 h-6 border-b border-r border-brass/30 pointer-events-none" />
            </div>

            {/* Text column */}
            <div className="order-1 lg:order-2">
              <FadeUp>
                <span className="label-tag mb-5 block">
                  <span className="brass-divider" />
                  {t("label")}
                </span>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h2 className="font-display text-display-md font-light text-espresso mb-8 italic leading-[1.1]">
                  {t("title")}
                </h2>
              </FadeUp>

              <div className="space-y-5 mb-12">
                {(["p1", "p2", "p3"] as const).map((key, i) => (
                  <FadeUp key={key} delay={0.15 + i * 0.1}>
                    <p className="font-body text-base leading-[1.8] text-espresso/70">
                      {t(key)}
                    </p>
                  </FadeUp>
                ))}
              </div>

              {/* Stats */}
              <FadeUp delay={0.5}>
                <div className="grid grid-cols-3 gap-px bg-crema">
                  <div className="bg-cream py-5 px-2 md:py-6 md:px-4 text-center">
                    <div className="font-display text-2xl md:text-4xl font-light text-espresso tabular-nums mb-1">
                      <CountUp target={5616} suffix="+" />
                    </div>
                    <div className="font-body text-[9px] md:text-[10px] tracking-[0.15em] uppercase text-espresso/40">Recensioni</div>
                  </div>
                  <div className="bg-cream py-5 px-2 md:py-6 md:px-4 text-center">
                    <div className="font-display text-2xl md:text-4xl font-light text-espresso tabular-nums mb-1">
                      <CountUp target={4.6} suffix="★" decimals={1} />
                    </div>
                    <div className="font-body text-[9px] md:text-[10px] tracking-[0.15em] uppercase text-espresso/40">Rating</div>
                  </div>
                  <div className="bg-cream py-5 px-2 md:py-6 md:px-4 text-center">
                    <div className="font-display text-2xl md:text-4xl font-light text-espresso tabular-nums mb-1">
                      <CountUp target={4} suffix="" />
                    </div>
                    <div className="font-body text-[9px] md:text-[10px] tracking-[0.15em] uppercase text-espresso/40">Sedi a Roma</div>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* ── Tre modi — the three coffee concepts ── */}
      <section className="py-20 bg-espresso overflow-hidden">
        <div className="container-content">
          <FadeUp>
            <span className="label-tag mb-4 block text-brass/80">
              <span className="h-px w-16 bg-brass/40" />
              {tConcept("label")}
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-display text-display-md font-light text-cream italic mb-14">
              {tConcept("title")}
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-cream/10">
            {conceptItems.map((item, i) => (
              <FadeUp key={i} delay={0.1 + i * 0.12}>
                <div className="bg-espresso p-8 group hover:bg-espresso/80 transition-colors duration-300 h-full flex flex-col">
                  {/* Number */}
                  <div className="font-display text-6xl font-light text-brass/20 leading-none mb-6 tabular-nums">
                    0{i + 1}
                  </div>
                  <h3 className="font-display text-xl italic font-medium text-cream mb-3 leading-snug">
                    {item.name}
                  </h3>
                  <p className="font-body text-sm text-cream/50 leading-relaxed flex-1">
                    {item.desc}
                  </p>
                  <div className="mt-6 h-px w-0 bg-brass/40 group-hover:w-12 transition-all duration-500" />
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
