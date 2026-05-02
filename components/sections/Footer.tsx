import { useTranslations } from "next-intl";
import { Link as LinkIcon } from "lucide-react";
import Logo from "@/components/ui/Logo";

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const SOCIALS = [
  {
    href: "https://www.instagram.com/trecaffe_roma/",
    label: "Instagram di Trecaffè — @trecaffe_roma",
    Icon: InstagramIcon,
    handle: "@trecaffe_roma",
  },
  {
    href: "https://www.facebook.com/trecaffe3",
    label: "Facebook di Trecaffè",
    Icon: FacebookIcon,
    handle: "trecaffe3",
  },
  {
    href: "https://linktr.ee/trecaffeitaly",
    label: "Linktree di Trecaffè",
    Icon: ({ size }: { size?: number }) => <LinkIcon size={size} strokeWidth={1.5} />,
    handle: "linktr.ee/trecaffeitaly",
  },
];

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="bg-ink text-cream/70 py-16">
      <div className="container-content">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-cream/10">

          {/* Brand */}
          <div>
            <div className="mb-5">
              <Logo variant="light" size="md" />
            </div>
            <p className="font-body text-sm text-cream/35 leading-relaxed italic">
              {t("tagline")}
            </p>
          </div>

          {/* Contact */}
          <div>
            <div className="font-body text-[10px] tracking-[0.25em] uppercase text-brass/60 mb-5">
              Contatti
            </div>
            <address className="not-italic font-body text-sm leading-[1.9] text-cream/55 whitespace-pre-line">
              {t("address")}
            </address>
            <a
              href="tel:+390667907410"
              className="font-body text-sm text-cream/55 hover:text-cream transition-colors block mt-1"
            >
              {t("phone")}
            </a>
            <a
              href={`mailto:${t("email")}`}
              className="font-body text-sm text-cream/55 hover:text-cream transition-colors block mt-1"
            >
              {t("email")}
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Via+dei+Due+Macelli+107+Roma+Italy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-body text-xs text-brass/60 hover:text-brass transition-colors mt-3 group"
            >
              <span className="w-3 h-px bg-brass/40 group-hover:w-5 transition-all duration-300" />
              Indicazioni stradali
            </a>
          </div>

          {/* Social */}
          <div>
            <div className="font-body text-[10px] tracking-[0.25em] uppercase text-brass/60 mb-5">
              Seguici
            </div>
            <div className="flex flex-col gap-3">
              {SOCIALS.map(({ href, label, Icon, handle }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex items-center gap-3 group"
                >
                  <span className="text-cream/30 group-hover:text-brass transition-colors duration-200 shrink-0">
                    <Icon size={15} />
                  </span>
                  <span className="font-body text-sm text-cream/45 group-hover:text-cream/80 transition-colors duration-200">
                    {handle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <p className="font-body text-xs text-cream/25">{t("rights")}</p>
          <p className="font-body text-xs text-cream/15 italic">{t("credit")}</p>
        </div>
      </div>
    </footer>
  );
}
