"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { FadeUp } from "@/components/ui/motion";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const GALLERY_IMAGES = [
  { src: "/gallery/2024-09-21.webp",        span: "col-span-1 row-span-2" },
  { src: "/gallery/2025-11-01.webp",        span: "col-span-1 row-span-1" },
  { src: "/gallery/2026-02-08.webp",        span: "col-span-1 row-span-1" },
  { src: "/gallery/2026-03-22.webp",        span: "col-span-1 row-span-1" },
  { src: "/gallery/unnamed.webp",           span: "col-span-1 row-span-1" },
  { src: "/gallery/unnamed%20(1).webp",     span: "col-span-1 row-span-2" },
  { src: "/gallery/unnamed%20(2).webp",     span: "col-span-1 row-span-1" },
  { src: "/gallery/unnamed%20(3).webp",     span: "col-span-1 row-span-1" },
  { src: "/gallery/unnamed%20(4).webp",     span: "col-span-1 row-span-2" },
  { src: "/gallery/unnamed%20(5).webp",     span: "col-span-1 row-span-1" },
  { src: "/gallery/unnamed%20(6).webp",     span: "col-span-1 row-span-1" },
  { src: "/gallery/unnamed%20(7).webp",     span: "col-span-1 row-span-1" },
];

interface GalleryImage {
  alt: string;
  caption: string;
}

export default function Gallery() {
  const t = useTranslations("gallery");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const images = t.raw("images") as GalleryImage[];

  useEffect(() => {
    const items = gridRef.current?.querySelectorAll<HTMLElement>(".gallery-item");
    if (!items) return;

    // On mobile skip GSAP — just reveal immediately for performance
    if (window.matchMedia("(max-width: 767px)").matches) {
      items.forEach((el) => { el.style.opacity = "1"; });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    items.forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          ease: "power3.out",
          delay: (i % 3) * 0.1,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
          },
        }
      );
    });
  }, []);

  const total = GALLERY_IMAGES.length;

  const goNext = () =>
    lightboxIndex !== null && setLightboxIndex((lightboxIndex + 1) % total);

  const goPrev = () =>
    lightboxIndex !== null && setLightboxIndex((lightboxIndex - 1 + total) % total);

  return (
    <section id="gallery" className="section-padding bg-espresso overflow-hidden">
      <div className="container-content">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <FadeUp>
              <span className="label-tag mb-4 block text-brass/80">
                <span className="h-px w-16 bg-brass/40" />
                {t("label")}
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-display text-display-md font-light text-cream italic">
                {t("title")}
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.2}>
            <p className="font-body text-sm text-cream/35 max-w-xs leading-relaxed">
              Roma, Via dei Due Macelli. A due passi da tutto.
            </p>
          </FadeUp>
        </div>

        {/* Masonry grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3 auto-rows-[130px] md:auto-rows-[200px]"
          role="list"
          aria-label="Galleria fotografica Trecaffè"
        >
          {GALLERY_IMAGES.map((img, i) => {
            const meta = images[i] || { alt: `Trecaffè — foto ${i + 1}`, caption: "" };
            return (
              <button
                key={i}
                role="listitem"
                onClick={() => setLightboxIndex(i)}
                className={cn(
                  "gallery-item relative overflow-hidden group cursor-pointer opacity-0",
                  "focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-espresso",
                  img.span
                )}
                aria-label={`Apri: ${meta.alt}`}
              >
                <Image
                  src={img.src}
                  alt={meta.alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-5">
                  <p className="font-body text-xs text-cream/90 leading-snug translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                    {meta.caption}
                  </p>
                </div>

                {/* Corner number */}
                <div className="absolute top-3 right-3 font-body text-[10px] tabular-nums text-cream/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  0{i + 1}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-ink/96 flex items-center justify-center"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-5 right-5 text-cream/50 hover:text-cream p-2 focus-visible:ring-2 focus-visible:ring-terracotta"
              aria-label="Chiudi"
            >
              <X size={22} strokeWidth={1.5} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 md:left-8 text-cream/40 hover:text-cream p-3"
              aria-label="Precedente"
            >
              <ChevronLeft size={26} strokeWidth={1.5} />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="relative w-[90vw] max-w-4xl max-h-[85vh] aspect-[4/3] mx-12"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={GALLERY_IMAGES[lightboxIndex].src}
                alt={images[lightboxIndex]?.alt || "Gallery"}
                fill
                className="object-contain"
                sizes="90vw"
                priority
              />
              {images[lightboxIndex]?.caption && (
                <p className="absolute -bottom-8 left-0 right-0 text-center font-body text-xs text-cream/40 italic">
                  {images[lightboxIndex].caption}
                </p>
              )}
            </motion.div>

            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 md:right-8 text-cream/40 hover:text-cream p-3"
              aria-label="Successivo"
            >
              <ChevronRight size={26} strokeWidth={1.5} />
            </button>

            {/* Dot nav */}
            <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2">
              {GALLERY_IMAGES.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setLightboxIndex(i); }}
                  className={cn("w-1.5 h-1.5 rounded-full transition-all duration-200",
                    i === lightboxIndex ? "bg-cream scale-125" : "bg-cream/25 hover:bg-cream/50"
                  )}
                  aria-label={`Foto ${i + 1}`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
