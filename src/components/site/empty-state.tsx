import { motion, useReducedMotion } from "framer-motion";
import { FileText, Heart, SearchX, ShoppingBag } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { PixelCluster } from "./brand";

const icons = { cart: ShoppingBag, favorites: Heart, quote: FileText, search: SearchX } as const;

/** Floating icon on a glowing stage, orbiting pixel squares, headline and actions. */
export function EmptyState({
  kind,
  title,
  text,
  actions,
  compact = false,
  className,
}: {
  kind: keyof typeof icons;
  title: string;
  text: string;
  actions?: ReactNode;
  compact?: boolean;
  className?: string | undefined;
}) {
  const reduce = useReducedMotion();
  const Icon = icons[kind];
  return (
    <div className={cn("mx-auto flex max-w-md flex-col items-center text-center", className)}>
      <div className={cn("relative grid place-items-center", compact ? "h-40 w-40" : "h-56 w-56")}>
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,oklch(0.85_0.08_258/0.7),transparent_65%)]" />
        <motion.div
          className="absolute inset-4 rounded-full border-2 border-dashed border-primary/20"
          animate={reduce ? {} : { rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className={cn("absolute rounded-[4px]", i % 2 ? "bg-cta" : "bg-primary")}
            style={{ width: 10 + (i % 2) * 6, height: 10 + (i % 2) * 6, left: `${[12, 78, 84, 18][i]}%`, top: `${[22, 14, 70, 78][i]}%` }}
            animate={reduce ? {} : { y: [0, -10, 0], rotate: [0, 15, 0] }}
            transition={{ duration: 3 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
          />
        ))}
        <motion.div
          className={cn(
            "relative grid place-items-center rounded-[28px] bg-gradient-to-br from-primary to-primary-deep text-white shadow-[0_24px_50px_-16px_oklch(0.446_0.168_259.69/0.8)]",
            compact ? "h-20 w-20" : "h-28 w-28",
          )}
          animate={reduce ? {} : { y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon className={compact ? "h-9 w-9" : "h-12 w-12"} strokeWidth={1.6} />
          <span className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-cta text-sm font-bold ring-4 ring-white">0</span>
        </motion.div>
      </div>
      <h2 className={cn("mt-4 font-extrabold text-foreground", compact ? "text-3xl" : "display-md")}>{title}</h2>
      <p className="mt-2 text-muted-foreground">{text}</p>
      {actions && <div className="mt-6 flex flex-wrap justify-center gap-3">{actions}</div>}
      {!compact && <PixelCluster size={5} className="mt-10 opacity-60" />}
    </div>
  );
}
