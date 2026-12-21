import { useRouter, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useEffect, useMemo } from "react";

import { getProduct, type Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { lineTotal, orderMessage, whatsappUrl, type LineItem } from "@/lib/whatsapp";
import { useCart, useHydrated, useQuote, useUi } from "@/stores";
import { EmptyState } from "./empty-state";
import { ProductVisual } from "./product-visual";
import { AppLink, ArrowIcon, WhatsAppIcon, btn } from "./ui";

export function useCartLines(): LineItem[] {
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  return useMemo(
    () =>
      hydrated
        ? items
            .map((i) => ({ product: getProduct(i.slug), qty: i.qty }))
            .filter((l): l is { product: Product; qty: number } => Boolean(l.product))
        : [],
    [items, hydrated],
  );
}

export function QtyStepper({
  value,
  onChange,
  size = "md",
  max = 99,
}: {
  value: number;
  onChange: (v: number) => void;
  size?: "sm" | "md";
  max?: number;
}) {
  return (
    <div className={cn("inline-flex items-center rounded-full border border-border bg-white", size === "sm" ? "h-8" : "h-11")}>
      <button
        type="button"
        aria-label="Diminuer la quantité"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        className={cn("grid cursor-pointer place-items-center rounded-full text-foreground transition-colors hover:bg-primary-tint disabled:opacity-30", size === "sm" ? "h-8 w-8" : "h-11 w-11")}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className={cn("min-w-7 text-center font-bold tabular-nums", size === "sm" ? "text-sm" : "text-base")} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label="Augmenter la quantité"
        onClick={() => onChange(Math.min(max, value + 1))}
        className={cn("grid cursor-pointer place-items-center rounded-full text-foreground transition-colors hover:bg-primary-tint", size === "sm" ? "h-8 w-8" : "h-11 w-11")}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

const FREE_DELIVERY = 3000;

export function DeliveryProgress({ total, light = false }: { total: number; light?: boolean }) {
  const pct = Math.min(100, (total / FREE_DELIVERY) * 100);
  const missing = FREE_DELIVERY - total;
  return (
    <div className={cn("rounded-2xl p-3.5", light ? "bg-white/10" : "bg-primary-tint")}>
      <p className={cn("flex items-center gap-2 text-xs font-semibold", light ? "text-white" : "text-primary-deep")}>
        <Truck className="h-4 w-4 text-cta" />
        {missing > 0 ? (
          <span>
            Plus que <strong>{formatPrice(missing)}</strong> pour la livraison offerte à Tanger
          </span>
        ) : (
          <span>Livraison offerte à Tanger pour cette commande</span>
        )}
      </p>
      <div className={cn("mt-2.5 h-1.5 overflow-hidden rounded-full", light ? "bg-white/15" : "bg-white")}>
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-cta to-[oklch(0.78_0.15_70)]"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export function CartDrawer() {
  const { cartOpen, setCartOpen } = useUi();
  const lines = useCartLines();
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const addQuote = useQuote((s) => s.add);
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const total = lineTotal(lines);

  useEffect(() => setCartOpen(false), [pathname, setCartOpen]);
  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [cartOpen, setCartOpen]);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[55] bg-primary-deep/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Panier"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed inset-y-0 right-0 z-[56] flex w-full max-w-[440px] flex-col bg-background shadow-2xl"
          >
            <div className="relative overflow-hidden bg-deep px-5 py-5 text-white">
              <div className="absolute inset-0 bg-grid-light opacity-50" aria-hidden />
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="eyebrow text-white/60">Votre sélection</p>
                  <h2 className="mt-1 text-3xl font-extrabold">
                    Panier <span className="text-cta">({lines.reduce((n, l) => n + l.qty, 0)})</span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Fermer le panier"
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 items-center justify-center p-6">
                <EmptyState
                  kind="cart"
                  title="Votre panier est vide"
                  text="Parcourez le catalogue et ajoutez vos équipements en un clic."
                  compact
                  actions={
                    <AppLink href="/catalogue" className={btn("cta", "md")}>
                      Découvrir le catalogue <ArrowIcon />
                    </AppLink>
                  }
                />
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto p-4">
                  <DeliveryProgress total={total} />
                  <AnimatePresence initial={false}>
                    {lines.map(({ product, qty }) => (
                      <motion.div
                        key={product.slug}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 60, height: 0, marginTop: 0 }}
                        className="flex gap-3 rounded-2xl bg-white p-3 shadow-soft"
                      >
                        <AppLink href={`/produit/${product.slug}`} className="shrink-0">
                          <ProductVisual product={product} stage="thumb" interactive={false} className="h-20 w-20 rounded-xl" />
                        </AppLink>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-primary">{product.brand}</p>
                          <AppLink href={`/produit/${product.slug}`} className="line-clamp-2 text-sm font-bold leading-snug hover:text-primary">
                            {product.name}
                          </AppLink>
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <QtyStepper value={qty} onChange={(v) => setQty(product.slug, v)} size="sm" />
                            <span className="price-tag text-lg">{formatPrice(product.price * qty)}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(product.slug)}
                          aria-label={`Retirer ${product.name}`}
                          className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
                <div className="space-y-3 border-t border-border bg-white p-4">
                  <div className="flex items-end justify-between">
                    <span className="text-sm font-semibold text-muted-foreground">Total TTC</span>
                    <span className="price-tag text-3xl">{formatPrice(total)}</span>
                  </div>
                  <a href={whatsappUrl(orderMessage(lines))} target="_blank" rel="noreferrer" className={btn("whatsapp", "lg", "w-full")}>
                    <WhatsAppIcon className="h-5 w-5" /> Commander sur WhatsApp
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    <AppLink href="/panier" className={btn("outline", "md")}>
                      <ShoppingBag className="h-4 w-4" /> Voir le panier
                    </AppLink>
                    <button
                      type="button"
                      onClick={() => {
                        lines.forEach((l) => addQuote(l.product.slug, l.qty));
                        setCartOpen(false);
                        void router.navigate({ to: "/liste-devis" as "/" });
                      }}
                      className={btn("outline", "md")}
                    >
                      <FileText className="h-4 w-4" /> En devis
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
