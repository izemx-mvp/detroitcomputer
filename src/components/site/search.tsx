import { useRouter } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CornerDownLeft, LayoutGrid, Search, TrendingUp, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { categories, getBestSellers, searchCategories, searchProducts } from "@/lib/catalog";
import { categoryIcons } from "@/lib/category-ui";
import { cn } from "@/lib/utils";
import { useUi } from "@/stores";
import { ProductVisual } from "./product-visual";
import { Price, StockBadge } from "./ui";

const popular = ["HP LaserJet", "Lenovo LOQ", "Onduleur", "Toner", "Wi-Fi 6", "Écran 24", "SSD", "Kaspersky"];

export function SearchDialog() {
  const { searchOpen, setSearchOpen } = useUi();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "/" && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setQ("");
    }
  }, [searchOpen]);

  const results = useMemo(() => searchProducts(q, 7), [q]);
  const cats = useMemo(() => searchCategories(q).slice(0, 4), [q]);
  const suggestions = useMemo(() => getBestSellers(4), []);
  const list = q.trim().length >= 2 ? results : suggestions;

  useEffect(() => setCursor(0), [q]);

  const go = (href: string) => {
    setSearchOpen(false);
    void router.navigate({ to: href as "/" });
  };

  const submitAll = () => {
    if (!q.trim()) return;
    setSearchOpen(false);
    void router.navigate({ to: "/catalogue" as "/", search: { q: q.trim() } as never });
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-primary-deep/55 px-3 pt-[8vh] backdrop-blur-md md:pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && setSearchOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Recherche"
            initial={{ y: -20, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -12, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-[0_40px_120px_-20px_oklch(0.2_0.1_259/0.6)]"
          >
            <div className="flex items-center gap-3 border-b border-border px-5">
              <Search className="h-5 w-5 shrink-0 text-primary" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearchOpen(false);
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setCursor((c) => Math.min(c + 1, list.length - 1));
                  }
                  if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setCursor((c) => Math.max(c - 1, 0));
                  }
                  if (e.key === "Enter") {
                    const hit = list[cursor];
                    if (hit && q.trim().length >= 2 && results.length) go(`/produit/${hit.slug}`);
                    else submitAll();
                  }
                }}
                placeholder="Produit, marque, référence…"
                className="h-16 flex-1 bg-transparent text-base font-medium outline-none placeholder:text-muted-foreground/70"
                aria-label="Rechercher"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-background text-muted-foreground hover:text-foreground"
                aria-label="Fermer la recherche"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[64vh] overflow-y-auto p-3">
              {q.trim().length < 2 && (
                <div className="px-2 pb-3 pt-2">
                  <p className="eyebrow text-muted-foreground">
                    <TrendingUp className="h-3.5 w-3.5 text-cta" /> Recherches populaires
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {popular.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setQ(p)}
                        className="cursor-pointer rounded-full border border-border bg-background px-3 py-1.5 text-sm font-semibold text-foreground transition-all hover:border-primary/30 hover:bg-primary-tint hover:text-primary"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  <p className="eyebrow mt-6 text-muted-foreground">
                    <LayoutGrid className="h-3.5 w-3.5 text-cta" /> Parcourir
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {categories.slice(0, 6).map((c) => {
                      const Icon = categoryIcons[c.slug] ?? LayoutGrid;
                      return (
                        <button
                          key={c.slug}
                          type="button"
                          onClick={() => go(`/categorie/${c.slug}`)}
                          className="flex cursor-pointer items-center gap-2 rounded-xl bg-background px-3 py-2.5 text-left text-[13px] font-semibold transition-colors hover:bg-primary-tint hover:text-primary"
                        >
                          <Icon className="h-4 w-4 text-primary" />
                          <span className="truncate">{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {cats.length > 0 && (
                <div className="flex flex-wrap gap-2 px-2 pb-3 pt-1">
                  {cats.map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => go(`/categorie/${c.slug}`)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary-tint px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary hover:text-white"
                    >
                      {c.name} <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  ))}
                </div>
              )}

              <p className="eyebrow px-2 pb-2 pt-2 text-muted-foreground">
                {q.trim().length >= 2 ? `${results.length} résultat${results.length > 1 ? "s" : ""}` : "Meilleures ventes"}
              </p>
              {q.trim().length >= 2 && results.length === 0 ? (
                <div className="px-2 py-8 text-center">
                  <p className="font-display text-2xl font-bold">Aucun produit trouvé</p>
                  <p className="mt-1 text-sm text-muted-foreground">Essayez une marque ou une référence, ou demandez-nous directement sur WhatsApp.</p>
                </div>
              ) : (
                <ul>
                  {list.map((p, i) => (
                    <li key={p.slug}>
                      <button
                        type="button"
                        onMouseEnter={() => setCursor(i)}
                        onClick={() => go(`/produit/${p.slug}`)}
                        className={cn(
                          "group flex w-full cursor-pointer items-center gap-4 rounded-2xl p-2 text-left transition-colors",
                          cursor === i ? "bg-primary-tint" : "hover:bg-background",
                        )}
                      >
                        <ProductVisual product={p} stage="thumb" interactive={false} className="h-16 w-20 shrink-0 rounded-xl" />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[11px] font-bold uppercase tracking-wider text-primary">
                            {p.brand} · <span className="text-muted-foreground">{p.reference}</span>
                          </span>
                          <span className="block truncate text-sm font-bold text-foreground">{p.name}</span>
                          <StockBadge stock={p.stock} className="mt-0.5" />
                        </span>
                        <Price value={p.price} size="sm" className="hidden shrink-0 sm:flex" />
                        <CornerDownLeft className={cn("h-4 w-4 shrink-0 text-primary transition-opacity", cursor === i ? "opacity-100" : "opacity-0")} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {q.trim().length >= 2 && results.length > 0 && (
                <button
                  type="button"
                  onClick={submitAll}
                  className="mt-2 w-full cursor-pointer rounded-2xl bg-background py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
                >
                  Voir tous les résultats pour « {q.trim()} »
                </button>
              )}
            </div>
            <div className="hidden items-center gap-4 border-t border-border bg-background px-5 py-2.5 text-[11px] font-semibold text-muted-foreground md:flex">
              <span>↑ ↓ naviguer</span>
              <span>Entrée ouvrir</span>
              <span>Échap fermer</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
