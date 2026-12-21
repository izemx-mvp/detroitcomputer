import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, LayoutGrid, RotateCcw, SearchX, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";

import {
  categories,
  getBrands,
  getPriceBounds,
  getProducts,
  getSubcategoryCount,
  getCategoryCount,
  sortOptions,
  type Category,
  type SortKey,
} from "@/lib/catalog";
import { categoryIcons, subcategoryIcons } from "@/lib/category-ui";
import { formatPrice } from "@/lib/format";
import { cleanSearch, searchToFilters, type ListingSearch } from "@/lib/search-schema";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";
import { ProductCard } from "@/components/site/product-card";
import { AppLink, WhatsAppIcon, btn } from "@/components/site/ui";

export type ListingProps = {
  search: ListingSearch;
  onSearch: (next: Partial<ListingSearch>) => void;
  /** Fixed scope from the route (category page, subcategory page). */
  scope?: { category?: Category; sub?: string };
};

const priceRanges = [
  { label: "Moins de 500 DH", min: undefined, max: 500 },
  { label: "500 – 2 000 DH", min: 500, max: 2000 },
  { label: "2 000 – 8 000 DH", min: 2000, max: 8000 },
  { label: "Plus de 8 000 DH", min: 8000, max: undefined },
] as const;

function FilterGroup({ title, children, defaultOpen = true }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border py-5 first:pt-0 last:border-0">
      <button type="button" onClick={() => setOpen(!open)} className="flex w-full cursor-pointer items-center justify-between text-left" aria-expanded={open}>
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-foreground">{title}</span>
        <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="pt-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CheckRow({ checked, onClick, label, count }: { checked: boolean; onClick: () => void; label: ReactNode; count?: number }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={checked}
      className="group flex w-full cursor-pointer items-center gap-3 rounded-lg py-1.5 text-left text-sm"
    >
      <span
        className={cn(
          "grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-all",
          checked ? "border-primary bg-primary text-white" : "border-border bg-white group-hover:border-primary/50",
        )}
      >
        {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </span>
      <span className={cn("flex-1 truncate", checked ? "font-semibold text-foreground" : "text-foreground/80")}>{label}</span>
      {typeof count === "number" && <span className="rounded-full bg-background px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">{count}</span>}
    </button>
  );
}

function Toggle({ checked, onClick, label }: { checked: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={checked} className="flex w-full cursor-pointer items-center justify-between py-1.5 text-sm">
      <span className={cn(checked ? "font-semibold" : "text-foreground/80")}>{label}</span>
      <span className={cn("relative h-6 w-11 rounded-full transition-colors", checked ? "bg-cta" : "bg-border")}>
        <motion.span layout className={cn("absolute top-1 h-4 w-4 rounded-full bg-white shadow", checked ? "right-1" : "left-1")} />
      </span>
    </button>
  );
}

function Filters({ search, onSearch, scope }: ListingProps) {
  const categorySlug = scope?.category?.slug ?? search.categorie;
  const subSlug = scope?.sub ?? search.sous;
  const brands = getBrands({ category: categorySlug, sub: subSlug });
  const bounds = getPriceBounds(getProducts({ category: categorySlug, sub: subSlug }));
  const selectedBrands = search.marque ?? [];
  const [min, setMin] = useState(search.min?.toString() ?? "");
  const [max, setMax] = useState(search.max?.toString() ?? "");
  useEffect(() => {
    setMin(search.min?.toString() ?? "");
    setMax(search.max?.toString() ?? "");
  }, [search.min, search.max]);
  const activeCategory = categories.find((c) => c.slug === categorySlug);

  return (
    <div>
      {!scope?.category && (
        <FilterGroup title="Catégories">
          <div className="space-y-0.5">
            {categories.map((c) => {
              const Icon = categoryIcons[c.slug] ?? LayoutGrid;
              const active = search.categorie === c.slug;
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => onSearch({ categorie: active ? undefined : c.slug, sous: undefined, marque: undefined })}
                  className={cn(
                    "flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2 py-2 text-left text-sm transition-colors",
                    active ? "bg-primary text-white" : "text-foreground/80 hover:bg-primary-tint hover:text-primary",
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="flex-1 truncate font-semibold">{c.name}</span>
                  <span className={cn("text-[11px] font-semibold", active ? "text-white/70" : "text-muted-foreground")}>{getCategoryCount(c.slug)}</span>
                </button>
              );
            })}
          </div>
        </FilterGroup>
      )}

      {activeCategory && activeCategory.subcategories.length > 1 && !scope?.sub && (
        <FilterGroup title="Sous-catégories">
          {activeCategory.subcategories.map((s) => (
            <CheckRow
              key={s.slug}
              checked={search.sous === s.slug}
              onClick={() => onSearch({ sous: search.sous === s.slug ? undefined : s.slug })}
              label={s.name}
              count={getSubcategoryCount(activeCategory.slug, s.slug)}
            />
          ))}
        </FilterGroup>
      )}

      <FilterGroup title="Marques">
        <div className="max-h-64 space-y-0.5 overflow-y-auto pr-1">
          {brands.map((b) => {
            const checked = selectedBrands.includes(b.name);
            return (
              <CheckRow
                key={b.slug}
                checked={checked}
                label={b.name}
                count={b.count}
                onClick={() => onSearch({ marque: checked ? selectedBrands.filter((x) => x !== b.name) : [...selectedBrands, b.name] })}
              />
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Prix">
        <div className="flex flex-wrap gap-1.5">
          {priceRanges.map((r) => {
            const active = search.min === r.min && search.max === r.max;
            return (
              <button
                key={r.label}
                type="button"
                onClick={() => onSearch(active ? { min: undefined, max: undefined } : { min: r.min, max: r.max })}
                className={cn(
                  "cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                  active ? "border-primary bg-primary text-white" : "border-border bg-white text-foreground/80 hover:border-primary/40",
                )}
              >
                {r.label}
              </button>
            );
          })}
        </div>
        <form
          className="mt-4 flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            onSearch({ min: min ? Number(min) : undefined, max: max ? Number(max) : undefined });
          }}
        >
          <label className="flex-1">
            <span className="sr-only">Prix minimum</span>
            <input
              inputMode="numeric"
              value={min}
              onChange={(e) => setMin(e.target.value.replace(/\D/g, ""))}
              placeholder={`${bounds.min} DH`}
              className="h-10 w-full rounded-xl border border-border bg-white px-3 text-sm outline-none focus:border-primary/50"
            />
          </label>
          <span className="text-muted-foreground">–</span>
          <label className="flex-1">
            <span className="sr-only">Prix maximum</span>
            <input
              inputMode="numeric"
              value={max}
              onChange={(e) => setMax(e.target.value.replace(/\D/g, ""))}
              placeholder={`${bounds.max} DH`}
              className="h-10 w-full rounded-xl border border-border bg-white px-3 text-sm outline-none focus:border-primary/50"
            />
          </label>
          <button type="submit" className="h-10 cursor-pointer rounded-xl bg-primary px-3 text-sm font-bold text-white hover:bg-primary-deep">
            OK
          </button>
        </form>
      </FilterGroup>

      <FilterGroup title="Disponibilité & état">
        <Toggle checked={Boolean(search.stock)} onClick={() => onSearch({ stock: search.stock ? undefined : true })} label="En stock uniquement" />
        <Toggle checked={Boolean(search.promo)} onClick={() => onSearch({ promo: search.promo ? undefined : true })} label="En promotion" />
        <div className="mt-3 flex gap-1.5">
          {(["Neuf", "Reconditionné"] as const).map((etat) => (
            <button
              key={etat}
              type="button"
              onClick={() => onSearch({ etat: search.etat === etat ? undefined : etat })}
              className={cn(
                "flex-1 cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold transition-colors",
                search.etat === etat ? "border-primary bg-primary-tint text-primary" : "border-border bg-white text-foreground/75 hover:border-primary/40",
              )}
            >
              {etat}
            </button>
          ))}
        </div>
      </FilterGroup>
    </div>
  );
}

function activeChips(search: ListingSearch, scope?: ListingProps["scope"]) {
  const chips: { label: string; clear: Partial<ListingSearch> }[] = [];
  if (search.q) chips.push({ label: `« ${search.q} »`, clear: { q: undefined } });
  if (search.categorie && !scope?.category) {
    const c = categories.find((x) => x.slug === search.categorie);
    if (c) chips.push({ label: c.name, clear: { categorie: undefined, sous: undefined } });
  }
  if (search.sous && !scope?.sub) {
    const c = scope?.category ?? categories.find((x) => x.slug === search.categorie);
    const s = c?.subcategories.find((x) => x.slug === search.sous);
    if (s) chips.push({ label: s.name, clear: { sous: undefined } });
  }
  for (const b of search.marque ?? []) chips.push({ label: b, clear: { marque: (search.marque ?? []).filter((x) => x !== b) } });
  if (search.min !== undefined || search.max !== undefined) {
    const label =
      search.min !== undefined && search.max !== undefined
        ? `${formatPrice(search.min, { decimals: false })} – ${formatPrice(search.max, { decimals: false })}`
        : search.min !== undefined
          ? `Dès ${formatPrice(search.min, { decimals: false })}`
          : `Jusqu'à ${formatPrice(search.max ?? 0, { decimals: false })}`;
    chips.push({ label, clear: { min: undefined, max: undefined } });
  }
  if (search.stock) chips.push({ label: "En stock", clear: { stock: undefined } });
  if (search.promo) chips.push({ label: "En promotion", clear: { promo: undefined } });
  if (search.etat) chips.push({ label: search.etat, clear: { etat: undefined } });
  return chips;
}

const PAGE = 12;

export function ProductListing({ search, onSearch, scope }: ListingProps) {
  const filters = searchToFilters(search, { category: scope?.category?.slug, sub: scope?.sub });
  const products = useMemo(() => getProducts(filters), [JSON.stringify(filters)]);
  const [visible, setVisible] = useState(PAGE);
  const [sheetOpen, setSheetOpen] = useState(false);
  const chips = activeChips(search, scope);
  const resetAll = () =>
    onSearch({ q: undefined, categorie: scope?.category ? search.categorie : undefined, sous: undefined, marque: undefined, min: undefined, max: undefined, stock: undefined, promo: undefined, etat: undefined });

  useEffect(() => setVisible(PAGE), [JSON.stringify(filters)]);
  useEffect(() => {
    if (sheetOpen) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sheetOpen]);

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr] xl:gap-10">
      <aside className="hidden lg:block">
        <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-3xl bg-white p-6 shadow-soft ring-1 ring-black/[0.03]">
          <div className="mb-5 flex items-center justify-between">
            <p className="inline-flex items-center gap-2 font-display text-2xl font-bold">
              <SlidersHorizontal className="h-5 w-5 text-cta" /> Filtres
            </p>
            {chips.length > 0 && (
              <button type="button" onClick={resetAll} className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-primary hover:text-cta">
                <RotateCcw className="h-3.5 w-3.5" /> Réinitialiser
              </button>
            )}
          </div>
          <Filters search={search} onSearch={onSearch} {...(scope ? { scope } : {})} />
        </div>
      </aside>

      <div className="min-w-0">
        <div className="sticky top-[68px] z-20 -mx-5 mb-5 flex items-center justify-between gap-3 border-b border-border bg-background/90 px-5 py-3 backdrop-blur-lg md:top-[76px] lg:static lg:mx-0 lg:rounded-2xl lg:border-0 lg:bg-white lg:px-5 lg:py-3 lg:shadow-soft lg:backdrop-blur-none">
          <p className="shrink-0 text-sm text-muted-foreground">
            <span className="font-display text-2xl font-bold text-foreground">{products.length}</span>
            <span className="hidden min-[400px]:inline"> produit{products.length > 1 ? "s" : ""}</span>
          </p>
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-border bg-white px-3.5 text-sm font-bold lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 text-cta" /> Filtres
              {chips.length > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-cta px-1 text-[10px] text-white">{chips.length}</span>}
            </button>
            <label className="relative min-w-0">
              <span className="sr-only">Trier par</span>
              <select
                value={search.tri ?? "pertinence"}
                onChange={(e) => onSearch({ tri: e.target.value === "pertinence" ? undefined : (e.target.value as SortKey) })}
                className="h-10 w-full max-w-[10.5rem] cursor-pointer appearance-none truncate rounded-full border border-border bg-white pl-3.5 pr-8 text-[13px] font-semibold outline-none hover:border-primary/40 sm:max-w-none sm:pl-4 sm:pr-9 sm:text-sm"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </label>
          </div>
        </div>

        {chips.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {chips.map((c) => (
              <motion.button
                layout
                key={c.label}
                type="button"
                onClick={() => onSearch(c.clear)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary-tint py-1.5 pl-3 pr-2 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-white"
              >
                {c.label} <X className="h-3.5 w-3.5" />
              </motion.button>
            ))}
            <button type="button" onClick={resetAll} className="cursor-pointer text-xs font-bold text-muted-foreground underline-offset-4 hover:text-cta hover:underline">
              Tout effacer
            </button>
          </div>
        )}

        {products.length === 0 ? (
          <div className="relative overflow-hidden rounded-3xl bg-white p-10 text-center shadow-soft">
            <div className="absolute inset-0 bg-dots-dark opacity-40 mask-radial" aria-hidden />
            <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-primary-tint text-primary">
              <SearchX className="h-9 w-9" />
            </div>
            <h3 className="relative mt-5 text-3xl font-extrabold">Aucun produit ne correspond</h3>
            <p className="relative mx-auto mt-2 max-w-md text-muted-foreground">
              Élargissez vos filtres, ou décrivez-nous ce que vous cherchez : nous pouvons commander de nombreuses références hors catalogue.
            </p>
            <div className="relative mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={resetAll} className={btn("primary", "md")}>
                <RotateCcw className="h-4 w-4" /> Réinitialiser les filtres
              </button>
              <a
                href={whatsappUrl(`Bonjour Detroit Computer, je cherche : ${search.q ?? "un produit"}`)}
                target="_blank"
                rel="noreferrer"
                className={btn("whatsapp", "md")}
              >
                <WhatsAppIcon className="h-4 w-4" /> Demander sur WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <>
            <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5 xl:gap-6">
              <AnimatePresence mode="popLayout">
                {products.slice(0, visible).map((p, i) => (
                  <motion.div
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: Math.min(i % PAGE, 8) * 0.04 } }}
                    exit={{ opacity: 0, scale: 0.96 }}
                  >
                    <ProductCard product={p} className="[&_h3]:text-[13px] sm:[&_h3]:text-[15px]" />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
            {visible < products.length && (
              <div className="mt-10 flex flex-col items-center gap-3">
                <div className="h-1.5 w-56 overflow-hidden rounded-full bg-border">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${(visible / products.length) * 100}%` }} />
                </div>
                <p className="text-xs font-semibold text-muted-foreground">
                  {visible} sur {products.length} produits
                </p>
                <button type="button" onClick={() => setVisible((v) => v + PAGE)} className={btn("outline", "md")}>
                  Afficher plus de produits
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Mobile filter sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <>
            <motion.div className="fixed inset-0 z-[60] bg-primary-deep/50 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSheetOpen(false)} />
            <motion.div
              role="dialog"
              aria-label="Filtres"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed inset-x-0 bottom-0 z-[61] flex max-h-[88dvh] flex-col rounded-t-[28px] bg-white lg:hidden"
            >
              <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-border" />
              <div className="flex items-center justify-between px-5 py-3">
                <p className="font-display text-2xl font-bold">Filtres</p>
                <button type="button" onClick={() => setSheetOpen(false)} aria-label="Fermer les filtres" className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-background">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 pb-4">
                <Filters search={search} onSearch={onSearch} {...(scope ? { scope } : {})} />
              </div>
              <div className="grid grid-cols-2 gap-2 border-t border-border p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <button type="button" onClick={resetAll} className={btn("outline", "md")}>
                  Réinitialiser
                </button>
                <button type="button" onClick={() => setSheetOpen(false)} className={btn("cta", "md")}>
                  Voir {products.length} produit{products.length > 1 ? "s" : ""}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Subcategory chips row with icons, used on category pages. */
export function SubcategoryChips({ category, active, light = false }: { category: Category; active?: string | undefined; light?: boolean }) {
  return (
    <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
      <AppLink
        href={`/categorie/${category.slug}`}
        className={cn(
          "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-all",
          !active ? "bg-cta text-white shadow-[0_10px_24px_-10px_oklch(0.677_0.157_49.42)]" : light ? "bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/20" : "bg-white text-foreground shadow-soft hover:text-primary",
        )}
      >
        Tout · {getCategoryCount(category.slug)}
      </AppLink>
      {category.subcategories.map((s) => {
        const Icon = subcategoryIcons[s.slug] ?? LayoutGrid;
        const isActive = active === s.slug;
        return (
          <AppLink
            key={s.slug}
            href={`/categorie/${category.slug}/${s.slug}`}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-all",
              isActive ? "bg-cta text-white shadow-[0_10px_24px_-10px_oklch(0.677_0.157_49.42)]" : light ? "bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/20" : "bg-white text-foreground shadow-soft hover:text-primary",
            )}
          >
            <Icon className="h-4 w-4" />
            {s.name}
            <span className={cn("text-xs", isActive ? "text-white/75" : light ? "text-white/60" : "text-muted-foreground")}>{getSubcategoryCount(category.slug, s.slug)}</span>
          </AppLink>
        );
      })}
    </div>
  );
}
