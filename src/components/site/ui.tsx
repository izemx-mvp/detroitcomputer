import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  ChevronRight,
  Clock,
  CreditCard,
  Headset,
  Home,
  Truck,
} from "lucide-react";
import { forwardRef, useState, type AnchorHTMLAttributes, type ReactNode } from "react";

import { photo, pixelPattern } from "@/lib/images";
import { cn } from "@/lib/utils";
import { formatPrice, priceParts } from "@/lib/format";
import type { StockStatus } from "@/lib/catalog";
import { PixelDot } from "./brand";
import { Reveal } from "./motion";

/* ------------------------------------------------------------------ */
/* Links                                                               */
/* ------------------------------------------------------------------ */

/** Client-side link to a concrete path string (e.g. "/categorie/ordinateurs"). */
export const AppLink = forwardRef<
  HTMLAnchorElement,
  { href: string; children: ReactNode; className?: string | undefined } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">
>(function AppLink({ href, children, ...rest }, ref) {
  return (
    <Link ref={ref} to={href as "/"} {...(rest as object)}>
      {children}
    </Link>
  );
});

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

export type BtnVariant = "cta" | "primary" | "outline" | "ghost" | "light" | "outline-light" | "whatsapp";
export type BtnSize = "sm" | "md" | "lg";

export function btn(variant: BtnVariant = "cta", size: BtnSize = "md", className?: string): string {
  return cn(
    "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 cursor-pointer select-none disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta [&_svg]:size-[1.1em] [&_svg]:shrink-0",
    size === "sm" && "h-9 px-4 text-[13px]",
    size === "md" && "h-11 px-5 text-sm",
    size === "lg" && "h-14 px-7 text-[15px]",
    variant === "cta" &&
      "bg-cta text-white shadow-[0_10px_30px_-10px_oklch(0.677_0.157_49.42/0.8)] hover:bg-cta-hover hover:shadow-[0_14px_36px_-10px_oklch(0.677_0.157_49.42/0.9)]",
    variant === "primary" &&
      "bg-primary text-white shadow-[0_10px_30px_-12px_oklch(0.446_0.168_259.69/0.8)] hover:bg-primary-deep",
    variant === "outline" && "border border-border bg-white text-foreground hover:border-primary/40 hover:text-primary hover:shadow-soft",
    variant === "ghost" && "text-foreground hover:bg-primary-tint hover:text-primary",
    variant === "light" && "bg-white text-primary-deep shadow-lg hover:bg-cta-tint",
    variant === "outline-light" && "border border-white/25 bg-white/5 text-white backdrop-blur hover:border-white/60 hover:bg-white/10",
    variant === "whatsapp" && "bg-[#1FAF55] text-white shadow-[0_10px_30px_-12px_#1FAF55] hover:bg-[#168a42]",
    className,
  );
}

export function ArrowIcon({ className }: { className?: string | undefined }) {
  return (
    <span className={cn("relative inline-flex h-[1.1em] w-[1.1em] overflow-hidden", className)} aria-hidden>
      <ArrowRight className="absolute inset-0 h-full w-full transition-transform duration-300 group-hover/btn:translate-x-[130%] group-hover:translate-x-[130%]" />
      <ArrowRight className="absolute inset-0 h-full w-full -translate-x-[130%] transition-transform duration-300 group-hover/btn:translate-x-0 group-hover:translate-x-0" />
    </span>
  );
}

export function WhatsAppIcon({ className }: { className?: string | undefined }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43m8.03-17.46A11.3 11.3 0 0 0 12.05.72C5.79.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6.01-1.58a11.33 11.33 0 0 0 5.43 1.38h.01c6.25 0 11.34-5.08 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Typography                                                          */
/* ------------------------------------------------------------------ */

export function Eyebrow({ children, light = false, className }: { children: ReactNode; light?: boolean; className?: string | undefined }) {
  return (
    <span className={cn("eyebrow", light ? "text-white/80" : "text-primary", className)}>
      <PixelDot light={light} />
      {children}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
  light = false,
  action,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  action?: ReactNode;
  className?: string | undefined;
}) {
  return (
    <Reveal
      className={cn(
        "mb-10 flex flex-col gap-6 md:mb-14",
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <h2 className={cn("display-lg mt-4 text-balance", light ? "text-white" : "text-foreground")}>{title}</h2>
        {lead && (
          <p className={cn("mt-4 text-base leading-relaxed md:text-lg", light ? "text-white/70" : "text-muted-foreground")}>{lead}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}

/** Orange highlighted word with underline. */
export function Hl({ children, className }: { children: ReactNode; className?: string | undefined }) {
  return <span className={cn("hl-underline text-cta", className)}>{children}</span>;
}

/* ------------------------------------------------------------------ */
/* Trust chips                                                         */
/* ------------------------------------------------------------------ */

export const trustItems = [
  { icon: Truck, label: "Livraison 24–72h", sub: "Partout au Maroc" },
  { icon: BadgeCheck, label: "Produits garantis", sub: "Neufs & reconditionnés" },
  { icon: CreditCard, label: "Paiement flexible", sub: "Virement, chèque, espèces" },
  { icon: Headset, label: "Conseil expert", sub: "Équipe basée à Tanger" },
];

export function TrustChips({ light = false, className, compact = false }: { light?: boolean; className?: string | undefined; compact?: boolean }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {trustItems.map(({ icon: Icon, label }) => (
        <li
          key={label}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold",
            light ? "border-white/15 bg-white/10 text-white backdrop-blur" : "border-primary/10 bg-white text-primary-deep shadow-soft",
            compact && "px-2.5 py-1 text-[11px]",
          )}
        >
          <Icon className={cn("h-3.5 w-3.5", light ? "text-cta" : "text-cta")} />
          {label}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Breadcrumbs                                                         */
/* ------------------------------------------------------------------ */

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, light = false, className }: { items: Crumb[]; light?: boolean; className?: string | undefined }) {
  return (
    <nav aria-label="Fil d'Ariane" className={cn("text-xs font-medium", className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link
            to="/"
            className={cn("inline-flex items-center gap-1 transition-colors", light ? "text-white/60 hover:text-white" : "text-muted-foreground hover:text-primary")}
          >
            <Home className="h-3.5 w-3.5" />
            <span className="sr-only">Accueil</span>
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`} className="inline-flex items-center gap-1.5">
            <ChevronRight className={cn("h-3 w-3", light ? "text-white/35" : "text-muted-foreground/50")} />
            {item.href && i < items.length - 1 ? (
              <AppLink href={item.href} className={cn("transition-colors", light ? "text-white/60 hover:text-white" : "text-muted-foreground hover:text-primary")}>
                {item.label}
              </AppLink>
            ) : (
              <span className={cn(light ? "text-white" : "text-foreground")} aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Price, stock                                                        */
/* ------------------------------------------------------------------ */

export function Price({
  value,
  oldPrice,
  size = "md",
  light = false,
  className,
}: {
  value: number;
  oldPrice?: number | undefined;
  size?: "sm" | "md" | "lg" | "xl";
  light?: boolean;
  className?: string | undefined;
}) {
  const { int, dec } = priceParts(value);
  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-0.5", className)}>
      <span
        className={cn(
          "price-tag whitespace-nowrap leading-none",
          light ? "text-white" : "text-foreground",
          size === "sm" && "text-xl",
          size === "md" && "text-2xl",
          size === "lg" && "text-4xl",
          size === "xl" && "text-5xl md:text-6xl",
        )}
      >
        {int}
        <span className={cn("align-top", size === "xl" || size === "lg" ? "text-[0.45em]" : "text-[0.55em]")}>{dec}</span>
        <span className={cn("ml-1 font-sans font-bold tracking-normal", size === "xl" || size === "lg" ? "text-[0.36em]" : "text-[0.5em]", light ? "text-white/70" : "text-muted-foreground")}>
          DH
        </span>
      </span>
      {oldPrice && oldPrice > value && (
        <span className={cn("whitespace-nowrap text-xs font-medium line-through sm:text-sm", light ? "text-white/50" : "text-muted-foreground/70")}>{formatPrice(oldPrice)}</span>
      )}
    </div>
  );
}

export function StockBadge({ stock, className }: { stock: StockStatus; className?: string | undefined }) {
  const inStock = stock === "en-stock";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-semibold",
        inStock ? "text-success" : "text-cta-hover",
        className,
      )}
    >
      <span className="relative flex h-2 w-2">
        {inStock && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />}
        <span className={cn("relative inline-flex h-2 w-2 rounded-full", inStock ? "bg-success" : "bg-cta")} />
      </span>
      {inStock ? "En stock" : (
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3 w-3" /> Sur commande
        </span>
      )}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export type FaqItem = { q: string; a: string };

export function Faq({ items, className, light = false }: { items: FaqItem[]; className?: string | undefined; light?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "overflow-hidden rounded-2xl border transition-colors duration-300",
              light
                ? isOpen ? "border-white/25 bg-white/10" : "border-white/10 bg-white/5"
                : isOpen ? "border-primary/20 bg-white shadow-soft" : "border-border bg-white/70 hover:bg-white",
            )}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5"
            >
              <span className={cn("font-semibold md:text-[17px]", light ? "text-white" : "text-foreground")}>{item.q}</span>
              <span
                className={cn(
                  "grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300",
                  isOpen ? "rotate-180 bg-cta text-white" : light ? "bg-white/10 text-white" : "bg-primary-tint text-primary",
                )}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className={cn("px-5 pb-5 leading-relaxed md:px-6", light ? "text-white/70" : "text-muted-foreground")}>{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page hero (inner pages)                                             */
/* ------------------------------------------------------------------ */

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  aside,
  variant = "deep",
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
  variant?: "deep" | "mesh";
  className?: string | undefined;
}) {
  const light = variant === "deep";
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden",
        light ? "bg-deep text-white noise" : "bg-mesh-blue",
        "pb-16 pt-10 md:pb-24 md:pt-14",
        className,
      )}
    >
      {light ? (
        <img src={photo("bg-blue-mesh")} alt="" decoding="async" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60 mix-blend-screen" aria-hidden />
      ) : (
        <img
          src={pixelPattern}
          alt=""
          decoding="async"
          className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover object-right opacity-50 [mask-image:linear-gradient(to_left,black_20%,transparent_75%)]"
          aria-hidden
        />
      )}
      <div className={cn("absolute inset-0 -z-10 mask-radial", light ? "bg-grid-light" : "bg-grid-dark")} aria-hidden />
      <div className="container-site relative">
        {crumbs && <Breadcrumbs items={crumbs} light={light} className="mb-8" />}
        <div className={cn("grid items-center gap-10", aside && "lg:grid-cols-[1.25fr_1fr]")}>
          <Reveal>
            {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
            <h1 className={cn("display-xl mt-5 text-balance", light ? "text-white" : "text-foreground")}>{title}</h1>
            {lead && <p className={cn("mt-5 max-w-xl text-base leading-relaxed md:text-lg", light ? "text-white/70" : "text-muted-foreground")}>{lead}</p>}
            {children && <div className="mt-8">{children}</div>}
          </Reveal>
          {aside && <Reveal delay={0.15} className="relative">{aside}</Reveal>}
        </div>
      </div>
    </section>
  );
}

/** Small icon tile used in feature lists. */
export function IconTile({ icon: Icon, tone = "blue", className }: { icon: typeof Truck; tone?: "blue" | "orange" | "light"; className?: string | undefined }) {
  return (
    <span
      className={cn(
        "grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110",
        tone === "blue" && "bg-primary-tint text-primary",
        tone === "orange" && "bg-cta-tint text-cta-hover",
        tone === "light" && "bg-white/10 text-white ring-1 ring-white/15",
        className,
      )}
    >
      <Icon className="h-5 w-5" />
    </span>
  );
}

/** Framed photo with soft shadow, used for page heroes and editorial blocks. Children overlay the photo. */
export function PhotoFrame({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
  children,
}: {
  src: string;
  alt: string;
  className?: string | undefined;
  imgClassName?: string | undefined;
  priority?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={cn("relative isolate overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_80px_-32px_rgba(2,14,48,0.55)] ring-1 ring-black/5", className)}>
      <img
        src={src}
        alt={alt}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
        className={cn("absolute inset-0 -z-10 h-full w-full object-cover", imgClassName)}
      />
      {children}
    </div>
  );
}
