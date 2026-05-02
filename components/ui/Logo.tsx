import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /**
   * "light"  → white logo (for dark backgrounds: hero, footer, open mobile menu)
   * "dark"   → dark logo  (for cream/light backgrounds: scrolled nav)
   *
   * The source file is always /logo.png (white on transparent).
   * The "dark" variant uses Tailwind's `invert` filter to flip it black.
   */
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: { w: 130, h: 44 },
  md: { w: 160, h: 54 },
  lg: { w: 200, h: 68 },
};

export default function Logo({ className, variant = "dark", size = "md" }: LogoProps) {
  const { w, h } = sizes[size];

  return (
    <Image
      src="/images/logo.png"
      alt="Trecaffè"
      width={w}
      height={h}
      className={cn(
        "object-contain object-left",
        // White logo → invert to dark when on light (cream) background
        variant === "dark" && "invert",
        className
      )}
      priority
    />
  );
}
