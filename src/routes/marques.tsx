import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { BrandLogo, PixelCluster } from "@/components/site/brand";
import { Reveal, Tilt } from "@/components/site/motion";
import { ProductVisual } from "@/components/site/product-visual";
import { AppLink, ArrowIcon, PageHero, SectionHeader, Hl } from "@/components/site/ui";
import { categories, getBrands, getProducts } from "@/lib/catalog";
import { categoryIcons } from "@/lib/category-ui";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/marques")({
  head: () => ({ meta: [{ title: "Marques · Detroit Computer" }] }),
  component: BrandsPage,
});

function BrandsPage() {
  const brands = getBrands();
  const [q, setQ] = useState("");
  const [letter, setLetter] = useState<string | null>(null);
  const letters = useMemo(() => [...new Set(brands.map((b) => b.name[0]!.toUpperCase()))].sort(), [brands]);
  const top = brands.slice(0, 4);
  const filtered = brands
    .filter((b) => (letter ? b.name.toUpperCase().startsWith(letter) : true))
    .filter((b) => b.name.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name, "fr"));

  return (
    <>
      <PageHero
        crumbs={[{ label: "Marques" }]}
        eyebrow="Constructeurs"
        title={
          <>
            <span className="text-gradient-cta">{brands.length}</span> marques, un seul showroom.
          </>
        }
        lead="Des fabricants reconnus, garantis constructeur et suivis par notre atelier. Choisissez une marque pour voir ses produits."
        aside={
          <div className="relative mx-auto w-full max-w-md">
            <div className="grid grid-cols-3 gap-3">
              {brands.slice(0, 9).map((b, i) => (
                <AppLink
                  key={b.slug}
                  href={`/catalogue?marque=${encodeURIComponent(b.name)}`}
                  className={cn(
                    "group/logo grid aspect-[4/3] place-items-center rounded-2xl bg-white p-3 shadow-[0_20px_40px_-20px_rgba(0,8,30,0.6)] transition-transform duration-500 hover:-translate-y-1",
                    i % 3 === 1 && "translate-y-4",
                  )}
                >
                  <BrandLogo name={b.name} className="h-9 w-full sm:h-10" textClassName="text-base text-primary" />
                </AppLink>
              ))}
            </div>
            <PixelCluster size={8} tone="light" assemble className="absolute -bottom-8 -left-8 hidden lg:block" />
          </div>
        }
      />

      <section className="relative z-10 -mt-12">
        <div className="container-site grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {top.map((b, i) => {
            const sample = getProducts({ brands: [b.name] })[0];
            return (
              <Reveal key={b.slug} delay={i * 0.08}>
                <Tilt max={6}>
                  <AppLink
                    href={`/catalogue?marque=${encodeURIComponent(b.name)}`}
                    className={cn(
                      "group relative flex h-full flex-col overflow-hidden rounded-3xl p-5 shadow-lift transition-shadow md:p-6",
                      i === 0 ? "bg-cta text-white" : "bg-white",
                    )}
                  >
                    <p className={cn("text-xs font-bold uppercase tracking-wider", i === 0 ? "text-white/80" : "text-muted-foreground")}>#{i + 1} du catalogue</p>
                    <span className="mt-3 flex h-16 items-center rounded-2xl bg-white px-4 ring-1 ring-black/[0.04] md:h-20">
                      <BrandLogo name={b.name} className="h-9 w-[150px] object-left md:h-11" textClassName="text-3xl text-primary" />
                    </span>
                    <span className="sr-only">{b.name}</span>
                    <p className={cn("mt-3 text-sm font-semibold", i === 0 ? "text-white/85" : "text-primary")}>{b.count} produits</p>
                    {sample && <ProductVisual product={sample} stage="thumb" className="mt-4 aspect-[4/3] rounded-2xl" />}
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold">
                      Voir la gamme <ArrowIcon />
                    </span>
                  </AppLink>
                </Tilt>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section-y">
        <div className="container-site">
          <SectionHeader
            eyebrow="Annuaire"
            title={
              <>
                Toutes les marques de <Hl>A à Z</Hl>
              </>
            }
          />
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0">
              <button
                type="button"
                onClick={() => setLetter(null)}
                className={cn("h-10 shrink-0 cursor-pointer rounded-xl px-4 text-sm font-bold transition-colors", !letter ? "bg-primary text-white" : "bg-white text-foreground shadow-soft hover:text-primary")}
              >
                Toutes
              </button>
              {letters.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLetter(letter === l ? null : l)}
                  className={cn(
                    "h-10 w-10 shrink-0 cursor-pointer rounded-xl font-display text-lg font-bold transition-colors",
                    letter === l ? "bg-cta text-white" : "bg-white text-foreground shadow-soft hover:text-primary",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
            <label className="relative w-full lg:w-80">
              <span className="sr-only">Rechercher une marque</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Rechercher une marque…"
                className="h-12 w-full rounded-full border border-border bg-white pl-11 pr-4 text-sm outline-none focus:border-primary/40"
              />
            </label>
          </div>

          <motion.div layout className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((b) => (
                <motion.div key={b.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}>
                  <AppLink
                    href={`/catalogue?marque=${encodeURIComponent(b.name)}`}
                    className="group card-premium flex h-full items-center gap-4 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                  >
                    <span className="grid h-14 w-24 shrink-0 place-items-center rounded-2xl border border-border bg-white px-2.5 transition-colors group-hover:border-primary/30">
                      <BrandLogo name={b.name} className="h-8 w-full" textClassName="text-sm text-primary" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-lg font-bold">{b.name}</span>
                      <span className="mt-1 flex items-center gap-1.5">
                        {b.categories.slice(0, 4).map((c) => {
                          const Icon = categoryIcons[c] ?? LayoutGrid;
                          const cat = categories.find((x) => x.slug === c);
                          return (
                            <span key={c} title={cat?.name} className="grid h-6 w-6 place-items-center rounded-md bg-background text-muted-foreground">
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                          );
                        })}
                      </span>
                    </span>
                    <span className="rounded-full bg-background px-2.5 py-1 text-xs font-bold text-muted-foreground">{b.count}</span>
                  </AppLink>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {filtered.length === 0 && <p className="py-12 text-center text-muted-foreground">Aucune marque ne correspond à « {q} ».</p>}
        </div>
      </section>
      <div className="h-16" />
    </>
  );
}
