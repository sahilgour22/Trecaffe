"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { MapPin, Phone, Clock, Navigation, Mail } from "lucide-react";
import { FadeUp } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

interface LocationItem {
  name: string;
  address: string;
  phone: string;
  hours: string;
  maps: string;
}

const MAP_EMBEDS = [
  "https://maps.google.com/maps?q=Via+dei+Due+Macelli+107+Roma&z=16&output=embed",
  "https://maps.google.com/maps?q=Via+Leone+IV+10+Roma&z=16&output=embed",
  "https://maps.google.com/maps?q=Largo+Monte+d+Oro+91+Roma&z=16&output=embed",
  "https://maps.google.com/maps?q=Via+Mengarini+40+Roma&z=16&output=embed",
];

export default function Location() {
  const t = useTranslations("location");
  const locations = t.raw("locations") as LocationItem[];
  const [active, setActive] = useState(0);

  return (
    <section id="location" className="section-padding bg-cream overflow-hidden">
      <div className="container-content">

        {/* Header */}
        <div className="mb-14">
          <FadeUp>
            <span className="label-tag mb-4 block">
              <span className="brass-divider" />
              {t("label")}
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-display text-display-md font-light text-espresso italic mb-3">
              {t("title")}
            </h2>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="font-body text-sm text-espresso/50 italic border-l-2 border-brass/30 pl-4 max-w-lg">
              {t("near")}
            </p>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">

          {/* Left: location selector + details */}
          <div>
            {/* Location tabs */}
            <FadeUp delay={0.2}>
              <div className="grid grid-cols-2 gap-px bg-crema mb-8">
                {locations.map((loc, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={cn(
                      "text-left px-3 py-3 md:px-5 md:py-4 transition-all duration-200 group",
                      active === i
                        ? "bg-espresso text-cream"
                        : "bg-cream hover:bg-crema/70 text-espresso/60 hover:text-espresso"
                    )}
                  >
                    <div className={cn(
                      "font-display text-base font-medium leading-tight mb-0.5",
                      active === i ? "italic text-cream" : "text-espresso/80"
                    )}>
                      {loc.name}
                    </div>
                    <div className={cn(
                      "font-body text-[10px] tracking-wide truncate",
                      active === i ? "text-cream/50" : "text-espresso/35"
                    )}>
                      {loc.address.split("\n")[0]}
                    </div>
                  </button>
                ))}
              </div>
            </FadeUp>

            {/* Active location details */}
            <FadeUp delay={0.3}>
              <div className="space-y-6 pl-1">
                <div className="flex gap-4">
                  <MapPin size={17} className="text-terracotta shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <div className="font-body text-[10px] text-espresso/40 uppercase tracking-wider mb-1">
                      {t("label")}
                    </div>
                    <address className="not-italic font-body text-sm text-espresso leading-relaxed whitespace-pre-line">
                      {locations[active].address}
                    </address>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone size={17} className="text-terracotta shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <div className="font-body text-[10px] text-espresso/40 uppercase tracking-wider mb-1">
                      Telefono
                    </div>
                    <a
                      href={`tel:${locations[active].phone.replace(/\s/g, "")}`}
                      className="font-body text-sm text-espresso hover:text-terracotta transition-colors"
                    >
                      {locations[active].phone}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock size={17} className="text-terracotta shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <div className="font-body text-[10px] text-espresso/40 uppercase tracking-wider mb-1">
                      Orari
                    </div>
                    <p className="font-body text-sm text-espresso">{locations[active].hours}</p>
                    <p className="font-body text-xs text-espresso/40 mt-0.5">{t("services")}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail size={17} className="text-terracotta shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <div className="font-body text-[10px] text-espresso/40 uppercase tracking-wider mb-1">
                      {t("email_label")}
                    </div>
                    <a
                      href={`mailto:${t("email")}`}
                      className="font-body text-sm text-espresso hover:text-terracotta transition-colors"
                    >
                      {t("email")}
                    </a>
                  </div>
                </div>

                <a
                  href={locations[active].maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-body text-xs tracking-wide text-espresso/50 border-b border-espresso/20 hover:text-terracotta hover:border-terracotta/40 pb-0.5 transition-colors group mt-2"
                >
                  <Navigation size={12} className="group-hover:translate-x-0.5 transition-transform" />
                  Indicazioni stradali
                </a>
              </div>
            </FadeUp>
          </div>

          {/* Right: Map */}
          <FadeUp delay={0.25}>
            <div className="relative w-full aspect-[4/3] overflow-hidden border border-crema">
              {MAP_EMBEDS.map((src, i) => (
                <iframe
                  key={i}
                  src={src}
                  className={cn(
                    "absolute inset-0 w-full h-full border-0 transition-opacity duration-400",
                    i === active ? "opacity-100" : "opacity-0 pointer-events-none"
                  )}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Mappa Trecaffè — ${locations[i]?.name}`}
                />
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
