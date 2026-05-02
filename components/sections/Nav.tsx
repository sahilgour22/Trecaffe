"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useRouter, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import Logo from "@/components/ui/Logo";

const GOOGLE_RESERVE_URL =
  "https://www.google.com/maps/reserve/v/dine/c/HyTPhNXg_tY?source=pa&opi=79508299&hl=en";

export default function Nav({ locale }: { locale: string }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#menu", label: t("menu") },
    { href: "#gallery", label: t("gallery") },
    { href: "#reviews", label: t("reviews") },
    { href: "#location", label: t("location") },
  ];

  const toggleLocale = () => {
    const next = locale === "it" ? "en" : "it";
    router.push(pathname, { locale: next });
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-500",
          scrolled
            ? "bg-cream/96 backdrop-blur-md border-b border-crema/80 shadow-sm"
            : "bg-transparent"
        )}
      >
        <div className="container-content flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Logo
              variant={scrolled ? "dark" : "light"}
              size="sm"
              className="!w-[88px] !h-[30px] md:!w-[120px] md:!h-[40px]"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "font-body text-[11px] tracking-[0.18em] uppercase relative group transition-colors duration-300",
                  scrolled ? "text-espresso/70 hover:text-espresso" : "text-cream hover:text-cream drop-shadow-sm"
                )}
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brass transition-all duration-400 group-hover:w-full" />
              </a>
            ))}

            <button
              onClick={toggleLocale}
              className={cn(
                "font-body text-[10px] tracking-[0.25em] uppercase transition-all duration-300 px-2.5 py-1 border",
                scrolled
                  ? "border-espresso/15 text-espresso/50 hover:text-espresso hover:border-espresso/30"
                  : "border-cream/40 text-cream/90 hover:text-cream hover:border-cream"
              )}
              aria-label="Toggle language"
            >
              {t("toggleLang")}
            </button>

            <a
              href={GOOGLE_RESERVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "relative font-body text-[11px] tracking-[0.18em] uppercase px-6 py-3 overflow-hidden group transition-all duration-300",
                scrolled
                  ? "bg-espresso text-cream hover:bg-espresso/90"
                  : "bg-cream/15 text-cream border border-cream/50 hover:bg-cream/25 backdrop-blur-sm font-semibold"
              )}
            >
              <span className="relative">{t("reserve")}</span>
            </a>
          </nav>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleLocale}
              className={cn(
                "font-body text-[10px] tracking-[0.25em] uppercase px-2 py-1 border transition-colors",
                scrolled ? "border-espresso/20 text-espresso/50" : "border-cream/50 text-cream"
              )}
            >
              {t("toggleLang")}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className={cn("p-2 transition-colors", scrolled ? "text-espresso" : "text-cream")}
            >
              {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-ink/60 md:hidden"
            />
            <motion.div
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0% 0)" }}
              exit={{ clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-x-0 top-0 z-50 bg-espresso pt-20 pb-12 px-8 flex flex-col md:hidden"
              style={{ minHeight: "70vh" }}
            >
              <button
                onClick={() => setMenuOpen(false)}
                className="absolute top-6 right-6 text-cream/50 hover:text-cream"
                aria-label="Close menu"
              >
                <X size={20} strokeWidth={1.5} />
              </button>

              {/* Logo in menu */}
              <div className="mb-10">
                <Logo variant="light" size="sm" />
              </div>

              <nav className="flex flex-col gap-1 flex-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 + 0.15 }}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-3xl font-light text-cream/80 hover:text-cream py-3 border-b border-cream/8 italic transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <motion.a
                href={GOOGLE_RESERVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => setMenuOpen(false)}
                className="mt-8 bg-terracotta text-cream text-[11px] font-body tracking-[0.25em] uppercase py-4 text-center"
              >
                {t("reserve")}
              </motion.a>

              <p className="mt-6 font-body text-xs text-cream/20 tracking-wide">
                Via dei Due Macelli, 107 · Roma · +39 06 679 0741
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
