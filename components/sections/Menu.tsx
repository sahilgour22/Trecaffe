"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FadeUp } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

type TabKey = "brunch" | "pastapizza" | "insalate" | "burgers" | "dolci" | "bevande";

interface MenuItem {
  name: string;
  desc: string;
  price: string;
}

const TAB_IMAGES: Record<TabKey, string> = {
  brunch: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80",
  pastapizza: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=700&q=80",
  insalate: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=80",
  burgers: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&q=80",
  dolci: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700&q=80",
  bevande: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=700&q=80",
};

const TAB_ALTS: Record<TabKey, string> = {
  brunch: "Brunch at Trecaffè",
  pastapizza: "Fresh pasta and pizza",
  insalate: "Fresh salad bowls",
  burgers: "Gourmet burger and fries",
  dolci: "Italian desserts",
  bevande: "Coffee and drinks at Trecaffè",
};

export default function Menu() {
  const t = useTranslations("menu");
  const [activeTab, setActiveTab] = useState<TabKey>("brunch");

  const tabs: { key: TabKey; label: string }[] = [
    { key: "brunch", label: t("tabs.brunch") },
    { key: "pastapizza", label: t("tabs.pastapizza") },
    { key: "insalate", label: t("tabs.insalate") },
    { key: "burgers", label: t("tabs.burgers") },
    { key: "dolci", label: t("tabs.dolci") },
    { key: "bevande", label: t("tabs.bevande") },
  ];

  const items = t.raw(`items.${activeTab}`) as MenuItem[];

  return (
    <section id="menu" className="section-padding overflow-hidden" style={{ background: "#F0E6D3" }}>
      <div className="container-content">

        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <FadeUp>
              <span className="label-tag mb-4 block">
                <span className="brass-divider" />
                {t("label")}
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-display text-display-md font-light text-espresso italic">
                {t("title")}
              </h2>
            </FadeUp>
          </div>
        </div>

        {/* Tabs — horizontally scrollable on mobile */}
        <FadeUp delay={0.15}>
          <nav
            className="flex overflow-x-auto scrollbar-hide gap-1 mb-10 -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap"
            aria-label="Menu categories"
            role="tablist"
          >
            {tabs.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                role="tab"
                aria-selected={activeTab === key}
                className={cn(
                  "relative font-body text-[11px] tracking-[0.18em] uppercase px-4 py-2.5 transition-all duration-200 shrink-0",
                  activeTab === key
                    ? "bg-espresso text-cream"
                    : "text-espresso/50 hover:text-espresso hover:bg-espresso/5"
                )}
              >
                {label}
              </button>
            ))}
          </nav>
        </FadeUp>

        {/* Content: list + image */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 lg:gap-12">

          {/* Menu items */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              role="tabpanel"
              className="grid grid-cols-1 md:grid-cols-2 gap-px bg-espresso/10"
            >
              {items.map((item, i) => (
                <div
                  key={i}
                  className="bg-cream/70 p-6 group hover:bg-cream transition-colors duration-200 relative"
                >
                  <span className="absolute top-5 right-5 font-body text-[10px] tabular-nums text-espresso/20">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="flex items-start justify-between gap-4 mb-2.5 pr-6">
                    <h3 className="font-display text-xl font-medium text-espresso leading-tight">
                      {item.name}
                    </h3>
                    <span className="font-body text-sm font-medium text-terracotta tabular-nums shrink-0 mt-0.5">
                      {item.price}
                    </span>
                  </div>
                  {item.desc && (
                    <p className="font-body text-sm text-espresso/55 leading-relaxed">
                      {item.desc}
                    </p>
                  )}

                  <div className="mt-4 h-px w-0 bg-brass/40 group-hover:w-12 transition-all duration-500" />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Category image — sticky on scroll */}
          <FadeUp delay={0.2} className="hidden lg:block">
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="relative aspect-[3/4] overflow-hidden"
                >
                  <Image
                    src={TAB_IMAGES[activeTab]}
                    alt={TAB_ALTS[activeTab]}
                    fill
                    className="object-cover"
                    sizes="300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="font-display text-xl italic text-cream/90">
                      {tabs.find(tab => tab.key === activeTab)?.label}
                    </div>
                    <div className="font-body text-xs text-cream/40 tracking-wide mt-1">
                      {items.length} {items.length === 1 ? "item" : "items"}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
