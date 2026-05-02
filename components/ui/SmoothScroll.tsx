"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Expose Lenis globally so modals/dialogs can call stop()/start()
declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.3,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 2,
      prevent: (node: Element) => node.closest("[data-lenis-prevent]") !== null,
    });

    window.__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const ticker = gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Smooth-scroll anchor links
    const handleAnchor = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      const href = target?.closest("a")?.getAttribute("href");
      if (href?.startsWith("#")) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.6 });
      }
    };

    document.addEventListener("click", handleAnchor);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
      delete window.__lenis;
      document.removeEventListener("click", handleAnchor);
    };
  }, []);

  return <>{children}</>;
}
