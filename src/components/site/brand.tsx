import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";

import logoUrl from "@/assets/logo.webp";
import { brandSlug } from "@/lib/catalog";
import { brandLogo } from "@/lib/images";
import { cn } from "@/lib/utils";

export { logoUrl };

export function Logo({ className, light = false }: { className?: string | undefined; light?: boolean }) {
  return (
    <Link to="/" aria-label="Detroit Computer, accueil" className={cn("inline-flex shrink-0 items-center", className)}>
      <img
        src={logoUrl}
        alt="Detroit Computer"
        width={800}
        height={465}
        className={cn("h-full w-auto select-none", light && "brightness-0 invert")}
        draggable={false}
      />
    </Link>
  );
}

/** Faded oversized logo mark used as a background decoration. */
export function LogoWatermark({ className, light = false }: { className?: string | undefined; light?: boolean }) {
  return (
    <img
      src={logoUrl}
      alt=""
      aria-hidden
      width={800}
      height={465}
      className={cn(
        "pointer-events-none absolute select-none",
        light ? "opacity-[0.05] brightness-0 invert" : "opacity-[0.045] grayscale",
        className,
      )}
      draggable={false}
    />
  );
}

type Square = { x: number; y: number; s: number; c: "blue" | "orange" | "white" | "deep" };

/* Layout echoing the logo: staggered squares drifting to the left */
const clusterSquares: Square[] = [
  { x: 4, y: 0, s: 3, c: "blue" },
  { x: 8, y: 0, s: 2, c: "orange" },
  { x: 0, y: 1, s: 1, c: "blue" },
  { x: 2, y: 3, s: 2, c: "orange" },
  { x: 5, y: 3, s: 3, c: "blue" },
  { x: 9, y: 3, s: 1, c: "blue" },
  { x: 7, y: 6, s: 2, c: "orange" },
  { x: 10, y: 5, s: 2, c: "blue" },
];

const colorMap = {
  blue: "var(--primary)",
  orange: "var(--cta)",
  white: "oklch(1 0 0 / 0.9)",
  deep: "var(--primary-deep)",
} as const;

/**
 * The pixel-squares motif from the logo. `assemble` animates the squares flying in.
 * `tone` swaps blue for white on dark backgrounds.
 */
export function PixelCluster({
  className,
  size = 12,
  assemble = false,
  tone = "brand",
  delay = 0,
}: {
  className?: string | undefined;
  size?: number;
  assemble?: boolean;
  tone?: "brand" | "light";
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const unit = size;
  const width = 12 * unit;
  const height = 8 * unit;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={cn("overflow-visible", className)}
      aria-hidden
    >
      {clusterSquares.map((sq, i) => {
        const fill = tone === "light" && sq.c === "blue" ? colorMap.white : colorMap[sq.c];
        const common = {
          x: sq.x * unit,
          y: sq.y * unit,
          width: sq.s * unit,
          height: sq.s * unit,
          rx: unit * 0.28,
          fill,
        };
        if (!assemble || reduce) return <rect key={i} {...common} />;
        return (
          <motion.rect
            key={i}
            {...common}
            initial={{ opacity: 0, x: (i % 2 ? -1 : 1) * unit * 6, y: (i % 3 ? 1 : -1) * unit * 4, rotate: 45 }}
            whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: delay + i * 0.07, type: "spring", stiffness: 140, damping: 16 }}
          />
        );
      })}
    </svg>
  );
}

/** Small inline pair of squares used in eyebrow labels. */
export function PixelDot({ className, light = false }: { className?: string | undefined; light?: boolean }) {
  return (
    <span className={cn("relative inline-flex h-3 w-4 shrink-0", className)} aria-hidden>
      <span className={cn("absolute left-0 top-0 h-2 w-2 rounded-[2px]", light ? "bg-white" : "bg-primary")} />
      <span className="absolute bottom-0 right-0 h-1.5 w-1.5 rounded-[2px] bg-cta" />
    </span>
  );
}

/** Scattered pixel squares as a background decoration. */
export function PixelField({ className, light = false }: { className?: string | undefined; light?: boolean }) {
  const squares = [
    [6, 12, 14, "o"],
    [18, 30, 8, "b"],
    [82, 14, 18, "b"],
    [90, 40, 9, "o"],
    [70, 78, 12, "o"],
    [12, 70, 10, "b"],
    [50, 8, 7, "o"],
    [36, 88, 14, "b"],
  ] as const;
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      {squares.map(([x, y, s, c], i) => (
        <span
          key={i}
          className={cn(
            "absolute rounded-[3px] animate-float",
            c === "o" ? "bg-cta/70" : light ? "bg-white/15" : "bg-primary/15",
          )}
          style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, animationDelay: `${i * 0.7}s` }}
        />
      ))}
    </div>
  );
}

/**
 * Brand logo from src/assets/brands/[slug]-logo.webp, or the brand name set in type when no
 * logo file exists (e.g. Panasonic).
 */
export function BrandLogo({
  name,
  className,
  textClassName,
}: {
  name: string;
  className?: string | undefined;
  textClassName?: string | undefined;
}) {
  const src = brandLogo(brandSlug(name));
  if (!src) {
    return (
      <span className={cn("font-display text-2xl font-extrabold uppercase leading-none tracking-tight text-foreground/70", textClassName)}>
        {name}
      </span>
    );
  }
  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={cn("max-h-full max-w-full object-contain mix-blend-multiply", className)}
    />
  );
}
