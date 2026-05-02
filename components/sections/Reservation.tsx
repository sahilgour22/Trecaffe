"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { CalendarCheck, ArrowUpRight } from "lucide-react";
import { FadeUp } from "@/components/ui/motion";
import dynamic from "next/dynamic";

const ReservationModal = dynamic(() => import("./ReservationModal"), { ssr: false });

const GOOGLE_RESERVE_URL =
  "https://www.google.com/maps/reserve/v/dine/c/HyTPhNXg_tY?source=pa&opi=79508299&hl=en";

export default function Reservation() {
  const t = useTranslations("reservation");
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section
      id="reservation"
      className="section-padding bg-espresso text-cream overflow-hidden relative"
    >
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.03]" aria-hidden>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_40px,rgba(255,255,255,0.5)_40px,rgba(255,255,255,0.5)_41px)]" />
      </div>

      <div className="container-content relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <FadeUp>
            <span className="label-tag mb-6 block justify-center text-brass/80">
              <span className="h-px w-16 bg-brass/40" />
              {t("label")}
              <span className="h-px w-16 bg-brass/40" />
            </span>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2 className="font-display text-display-lg font-light text-cream italic mb-4">
              {t("title")}
            </h2>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="font-body text-base text-cream/60 mb-12 leading-relaxed">
              {t("subtitle")}
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href={GOOGLE_RESERVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 bg-terracotta text-cream font-body text-sm tracking-widest uppercase px-10 py-4 hover:bg-terracotta/90 transition-colors"
              >
                <CalendarCheck size={16} strokeWidth={1.5} />
                {t("google_cta")}
                <ArrowUpRight size={14} className="opacity-60" />
              </motion.a>

              <button
                onClick={() => setModalOpen(true)}
                className="font-body text-sm text-cream/50 hover:text-cream/80 underline underline-offset-4 transition-colors"
              >
                {t("form_link")}
              </button>
            </div>
          </FadeUp>

          {/* Hours reminder */}
          <FadeUp delay={0.4}>
            <div className="mt-14 pt-10 border-t border-cream/10 flex flex-wrap justify-center gap-8 text-center">
              {[
                { label: "Orari", value: "07:00 — 21:00" },
                { label: "Tutti i giorni", value: "Lun — Dom" },
                { label: "Telefono", value: "+39 06 679 0741" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div className="font-display text-lg text-cream/80 italic">{value}</div>
                  <div className="font-body text-xs text-cream/30 tracking-wider uppercase mt-1">{label}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>

      <ReservationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
