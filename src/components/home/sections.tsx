import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeCheck,
  Building2,
  CheckCircle2,
  Clock,
  Cpu,
  GraduationCap,
  Headset,
  LayoutGrid,
  Network,
  PackageCheck,
  Percent,
  Receipt,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
  Wrench,
} from "lucide-react";
import { useMemo, useState } from "react";

import { site } from "@/config/site";
import {
  categories,
  getBestSellers,
  getBrands,
  getCategoryCount,
  getDeals,
  getFeatured,
  getAllProducts,
  getNewArrivals,
  getProductsBySlugs,
  type Category,
} from "@/lib/catalog";
import { categoryIcons, tintFor } from "@/lib/category-ui";
import { discountPercent } from "@/lib/format";
import { categoryPhoto, photo } from "@/lib/images";
import { cn } from "@/lib/utils";
import { useHydrated, useRecent } from "@/stores";
import { BrandLogo, LogoWatermark, PixelCluster, PixelDot, PixelField } from "@/components/site/brand";
import { DeviceIllustration, categoryIllustration } from "@/components/site/illustrations";
import { Counter, Marquee, Reveal, Stagger, Tilt } from "@/components/site/motion";
import { ProductCard, ProductRail } from "@/components/site/product-card";
import { ProductVisual } from "@/components/site/product-visual";
import { AppLink, ArrowIcon, Eyebrow, Faq, Hl, IconTile, Price, SectionHeader, btn, type FaqItem } from "@/components/site/ui";

/* ------------------------------------------------------------------ */
/* Value strip under hero                                              */
/* ------------------------------------------------------------------ */

export function ValueStrip() {
  const items = [
    { icon: Truck, title: "Livraison 24–72h", text: "Partout au Maroc, le jour même à Tanger" },
    { icon: ShieldCheck, title: "Garantie constructeur", text: "1 à 2 ans selon les marques" },
    { icon: Receipt, title: "Facture pro", text: "ICE, devis et paiement sur facture" },
    { icon: Headset, title: "Conseil d'expert", text: "Une équipe technique à Tanger" },
  ];
  return (
    <section className="relative z-10 -mt-12 md:-mt-14">
      <div className="container-site">
        <Stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-border shadow-lift lg:grid-cols-4">
          {items.map(({ icon, title, text }) => (
            <div key={title} className="group flex h-full flex-col items-start gap-3 bg-white p-4 sm:flex-row md:gap-4 md:p-6">
              <IconTile icon={icon} tone="orange" className="h-10 w-10 md:h-12 md:w-12" />
              <div className="min-w-0">
                <p className="text-[13px] font-bold leading-tight text-foreground sm:text-sm md:text-base">{title}</p>
                <p className="mt-1 text-xs leading-snug text-muted-foreground md:text-sm">{text}</p>
              </div>
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Category bento                                                      */
/* ------------------------------------------------------------------ */

const bentoSpan: Record<string, string> = {
  ordinateurs: "col-span-2 row-span-2",
  "imprimantes-scanners": "col-span-2",
  reseaux: "col-span-2 lg:col-span-1",
  solaire: "col-span-2",
  "ecrans-interactifs": "col-span-2 lg:col-span-1",
  "accessoires-bureautique": "col-span-2",
};

function CategoryTile({ category }: { category: Category }) {
  const big = category.slug === "ordinateurs";
  const wide = Boolean(bentoSpan[category.slug]?.includes("col-span-2")) && !big;
  const tint = tintFor(category.slug);
  const Icon = categoryIcons[category.slug] ?? LayoutGrid;
  const count = getCategoryCount(category.slug);
  const src = categoryPhoto(category.slug, big ? "lg" : "md");
  return (
    <Tilt max={4} className="group relative h-full">
      <AppLink
        href={`/categorie/${category.slug}`}
        className={cn(
          "relative isolate flex h-full flex-col overflow-hidden rounded-3xl p-4 ring-1 ring-black/[0.05] transition-shadow duration-500 hover:shadow-lift sm:p-5 md:p-6",
          big ? "min-h-[360px] lg:min-h-[520px]" : "min-h-[220px]",
        )}
        style={{ background: `linear-gradient(145deg, ${tint.from}, ${tint.to})` }}
      >
        {src ? (
          <img
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            className={cn(
              "absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]",
              wide ? "object-[60%_45%]" : "object-center",
            )}
          />
        ) : (
          <DeviceIllustration
            kind={categoryIllustration[category.slug] ?? "laptop"}
            className="pointer-events-none absolute right-[-6%] top-4 -z-10 w-[58%]"
          />
        )}
        {/* Legibility veil: the studio photos are light, the copy sits on a deep-blue fade */}
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[oklch(0.2_0.09_262/0.92)] via-[oklch(0.24_0.09_262/0.35)] to-transparent transition-opacity duration-500 group-hover:opacity-95"
          aria-hidden
        />
        <div className="flex items-start justify-between gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/90 text-primary shadow-sm backdrop-blur transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-cta group-hover:text-white md:h-11 md:w-11">
            <Icon className="h-5 w-5" />
          </span>
          <span className="whitespace-nowrap rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-primary-deep shadow-sm backdrop-blur">
            {count} réf.
          </span>
        </div>
        <div className={cn("relative mt-auto pt-6 text-white", wide && "md:max-w-[70%]")}>
          <h3
            className={cn(
              "font-extrabold leading-[0.95] drop-shadow-[0_2px_12px_rgba(0,10,40,0.35)]",
              big ? "text-4xl md:text-6xl" : "text-[1.35rem] min-[400px]:text-[1.55rem] md:text-[1.7rem]",
            )}
          >
            {category.name}
          </h3>
          {(big || wide) && <p className="mt-1.5 hidden max-w-[22rem] text-sm text-white/80 sm:block">{category.description}</p>}
          <div className="mt-3 hidden max-h-0 flex-wrap gap-1.5 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 md:flex">
            {category.subcategories.slice(0, big ? 4 : 2).map((s) => (
              <span key={s.slug} className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white ring-1 ring-white/25 backdrop-blur">
                {s.name}
              </span>
            ))}
          </div>
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-white">
            Explorer <ArrowIcon className="text-cta" />
          </span>
        </div>
      </AppLink>
    </Tilt>
  );
}

export function CategoryBento() {
  return (
    <section className="section-y relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grid-dark mask-fade-y opacity-70" aria-hidden />
      <div className="container-site">
        <SectionHeader
          eyebrow="12 univers"
          title={
            <>
              Tout votre équipement, <Hl>un seul</Hl> interlocuteur.
            </>
          }
          lead="Du poste de travail au réseau, de l'impression à l'énergie solaire : choisissez votre univers et trouvez la bonne référence."
          action={
            <AppLink href="/catalogue" className={btn("outline", "md")}>
              Tout le catalogue <ArrowIcon />
            </AppLink>
          }
        />
        <div className="grid grid-flow-dense auto-rows-[minmax(220px,auto)] grid-cols-2 gap-3 md:gap-4 lg:auto-rows-[minmax(250px,auto)] lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 4) * 0.06} className={bentoSpan[c.slug]}>
              <CategoryTile category={c} />
            </Reveal>
          ))}
          <Reveal delay={0.12} className="col-span-2">
            <AppLink
              href="/catalogue"
              className="group relative flex h-full min-h-[200px] flex-col justify-between overflow-hidden rounded-3xl bg-deep p-6 text-white noise md:p-7"
            >
              <div className="absolute inset-0 bg-grid-light opacity-50" aria-hidden />
              <PixelCluster size={10} tone="light" className="absolute right-6 top-6 transition-transform duration-700 group-hover:scale-110" />
              <span className="relative eyebrow text-white/70">Catalogue complet</span>
              <div className="relative">
                <p className="font-display text-4xl font-extrabold leading-none md:text-5xl">
                  {getAllProducts().length} références, <span className="text-cta">{getBrands().length} marques</span>
                </p>
                <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-cta px-5 py-2.5 text-sm font-bold transition-colors group-hover:bg-cta-hover">
                  Tout voir <ArrowIcon />
                </span>
              </div>
            </AppLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Product tabs                                                        */
/* ------------------------------------------------------------------ */

export function ProductTabs() {
  const tabs = useMemo(
    () => [
      { id: "featured", label: "À la une", icon: Sparkles, products: getFeatured(8) },
      { id: "best", label: "Meilleures ventes", icon: BadgeCheck, products: getBestSellers(8) },
      { id: "new", label: "Nouveautés", icon: Cpu, products: getNewArrivals(8) },
      { id: "deals", label: "Promotions", icon: Percent, products: getDeals(8) },
    ],
    [],
  );
  const [active, setActive] = useState("featured");
  const current = tabs.find((t) => t.id === active) ?? tabs[0]!;
  return (
    <section className="section-y relative isolate overflow-hidden bg-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute -left-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,oklch(0.9_0.06_258/0.7),transparent_70%)]" aria-hidden />
      <div className="absolute -right-32 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,oklch(0.93_0.05_60/0.8),transparent_70%)]" aria-hidden />
      <LogoWatermark className="-right-40 top-8 -z-10 w-[760px]" />
      <div className="container-site">
        <SectionHeader
          eyebrow="Sélection"
          title={
            <>
              Les références que nos clients <Hl>choisissent</Hl>.
            </>
          }
          lead="Une sélection mise à jour selon les demandes de nos clients professionnels et particuliers."
          className="!mb-8"
        />
        <div className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0 lg:mb-10 lg:inline-flex lg:rounded-full lg:bg-background lg:p-1.5 lg:ring-1 lg:ring-border">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              className={cn(
                "relative inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors",
                active === t.id ? "text-white" : "bg-background text-foreground/75 hover:text-primary lg:bg-transparent",
              )}
            >
              {active === t.id && (
                <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-primary shadow-[0_10px_24px_-10px_oklch(0.446_0.168_259.69)]" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
              )}
              <t.icon className="relative h-4 w-4" />
              <span className="relative">{t.label}</span>
              <span className={cn("relative rounded-full px-1.5 text-[11px]", active === t.id ? "bg-white/20" : "bg-white text-muted-foreground")}>{t.products.length}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={current.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
            <ProductRail products={current.products} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Deals band                                                          */
/* ------------------------------------------------------------------ */

export function DealsBand() {
  const deals = getDeals(5);
  const [top, ...rest] = deals;
  if (!top) return null;
  const pct = discountPercent(top.price, top.oldPrice);
  return (
    <section className="section-y relative overflow-hidden bg-mesh-orange">
      <div className="absolute inset-0 bg-dots-dark opacity-40 mask-radial" aria-hidden />
      <div className="container-site relative">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="relative flex min-w-0 flex-col justify-center overflow-hidden rounded-[32px] bg-primary-deep p-6 text-white shadow-lift md:p-10">
            <div className="absolute inset-0 bg-grid-light opacity-40" aria-hidden />
            <LogoWatermark light className="-right-24 -top-10 w-[520px]" />
            <div className="relative grid items-center gap-6 md:grid-cols-2">
              <div>
                <Eyebrow light>Offre du moment</Eyebrow>
                <p className="mt-5 font-display text-7xl font-extrabold leading-none text-cta md:text-8xl">-{pct}%</p>
                <h3 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">{top.name}</h3>
                <p className="mt-2 text-sm text-white/65">
                  {top.brand} · Réf. {top.reference}
                </p>
                <Price value={top.price} oldPrice={top.oldPrice} size="lg" light className="mt-5" />
                <AppLink href={`/produit/${top.slug}`} className={btn("cta", "lg", "mt-7")}>
                  Voir l'offre <ArrowIcon />
                </AppLink>
              </div>
              <Tilt max={8}>
                <ProductVisual product={top} className="aspect-square rounded-3xl ring-1 ring-white/20" stage="hero" />
              </Tilt>
            </div>
          </Reveal>
          <div className="flex min-w-0 flex-col">
            <Reveal>
              <Eyebrow>Promotions</Eyebrow>
              <h2 className="display-lg mt-4">
                Des prix <Hl>barrés</Hl>, pas la qualité.
              </h2>
              <p className="mt-3 text-muted-foreground">Une sélection de références en remise, mise à jour selon nos arrivages.</p>
            </Reveal>
            <Stagger className="mt-6 grid grid-cols-1 gap-3" itemClassName="min-w-0">
              {rest.map((p) => (
                <AppLink
                  key={p.slug}
                  href={`/produit/${p.slug}`}
                  className="group flex items-center gap-4 rounded-2xl bg-white/90 p-3 shadow-soft backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-lift"
                >
                  <ProductVisual product={p} stage="thumb" className="h-16 w-20 shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{p.name}</p>
                    <Price value={p.price} oldPrice={p.oldPrice} size="sm" className="mt-0.5 flex-wrap" />
                  </div>
                  <span className="shimmer shrink-0 rounded-full bg-cta px-2.5 py-1 text-xs font-bold text-white">-{discountPercent(p.price, p.oldPrice)}%</span>
                </AppLink>
              ))}
            </Stagger>
            <AppLink href="/catalogue?promo=true" className="group mt-5 inline-flex items-center gap-2 self-start text-sm font-bold text-primary">
              Toutes les promotions <ArrowIcon />
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* B2B                                                                 */
/* ------------------------------------------------------------------ */

export function BusinessBlock() {
  const segments = [
    { icon: Building2, label: "PME & bureaux", img: photo("b2b-office", "md") },
    { icon: GraduationCap, label: "Écoles & centres", img: photo("b2b-school", "md") },
    { icon: Store, label: "Commerces & restaurants", img: photo("b2b-retail", "md") },
    { icon: Network, label: "Administrations", img: photo("b2b-server-room", "md") },
  ];
  const points = [
    "Devis détaillé sous 24h ouvrées, avec alternatives",
    "Facture conforme (ICE) et paiement sur facture",
    "Installation, configuration et mise en réseau",
    "Contrat de maintenance et suivi du parc",
  ];
  return (
    <section className="relative isolate overflow-hidden bg-deep py-20 text-white noise md:py-28">
      <div className="absolute inset-0 -z-10 bg-grid-light mask-radial" aria-hidden />
      <PixelField light />
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeader
            light
            className="!mb-0"
            eyebrow="Offre entreprises"
            title={
              <>
                Équipez vos équipes, <span className="text-gradient-cta">on s'occupe du reste.</span>
              </>
            }
            lead="Un interlocuteur unique pour votre parc informatique : sélection du matériel, livraison, installation et maintenance."
          />
          <ul className="mt-8 space-y-3">
            {points.map((p, i) => (
              <Reveal key={p} delay={i * 0.06} as="li" className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cta" />
                <span className="text-white/85">{p}</span>
              </Reveal>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <AppLink href="/entreprises" className={btn("cta", "lg")}>
              Découvrir l'offre pro <ArrowIcon />
            </AppLink>
            <AppLink href="/devis" className={btn("outline-light", "lg")}>
              Demander un devis
            </AppLink>
          </div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {segments.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className={cn(i % 2 === 1 && "translate-y-8")}>
                <div className="group relative isolate flex h-full min-h-[190px] flex-col justify-between overflow-hidden rounded-3xl p-4 ring-1 ring-white/15 sm:min-h-[220px] sm:p-5 md:p-6">
                  <img
                    src={s.img}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[oklch(0.18_0.08_262/0.95)] via-[oklch(0.22_0.09_262/0.55)] to-[oklch(0.22_0.09_262/0.15)]" aria-hidden />
                  <IconTile icon={s.icon} tone="light" />
                  <p className="mt-6 font-display text-xl font-bold leading-tight break-words hyphens-auto min-[400px]:text-2xl md:text-3xl">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3} className="relative mt-14 grid grid-cols-3 gap-3 rounded-3xl bg-white p-5 text-foreground shadow-2xl md:p-6">
            <div>
              <p className="price-tag text-4xl text-primary md:text-5xl">
                <Counter to={24} />h
              </p>
              <p className="mt-1 text-xs font-semibold text-muted-foreground">Délai de réponse devis</p>
            </div>
            <div>
              <p className="price-tag text-4xl text-primary md:text-5xl">
                <Counter to={12} />
              </p>
              <p className="mt-1 text-xs font-semibold text-muted-foreground">Univers produits</p>
            </div>
            <div>
              <p className="price-tag text-4xl text-cta md:text-5xl">
                <Counter to={getBrands().length} />
              </p>
              <p className="mt-1 text-xs font-semibold text-muted-foreground">Marques référencées</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Services bento                                                      */
/* ------------------------------------------------------------------ */

export function ServicesBento() {
  return (
    <section className="section-y relative overflow-hidden">
      <div className="container-site">
        <SectionHeader
          eyebrow="Services"
          title={
            <>
              Plus qu'un magasin, <Hl>un atelier</Hl>.
            </>
          }
          lead="Notre équipe technique vous accompagne avant, pendant et après l'achat."
          action={
            <AppLink href="/services" className={btn("outline", "md")}>
              Tous nos services <ArrowIcon />
            </AppLink>
          }
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Reveal className="min-w-0 md:col-span-2 lg:row-span-2">
            <div className="group relative isolate flex h-full min-h-[460px] flex-col overflow-hidden rounded-[28px] bg-primary p-7 text-white md:p-9">
              <img
                src={photo("services-support", "md")}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_70%] transition-transform duration-[1.4s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[oklch(0.32_0.113_259.29)] via-[oklch(0.32_0.113_259.29/0.82)] to-[oklch(0.32_0.113_259.29/0.1)]" aria-hidden />
              <div className="relative z-10">
                <IconTile icon={Wrench} tone="light" />
                <h3 className="mt-6 max-w-sm text-4xl font-extrabold leading-none md:text-5xl">Installation & mise en service</h3>
                <p className="mt-4 max-w-md text-white/75">
                  Postes, imprimantes réseau, Wi-Fi, caméras, onduleurs et caisses : on livre, on installe et on configure sur site, à Tanger et dans la région.
                </p>
              </div>
              <div className="relative mt-auto flex items-end justify-between gap-4 pt-6">
                <AppLink href="/services" className={btn("light", "md")}>
                  Découvrir <ArrowIcon />
                </AppLink>
              </div>
            </div>
          </Reveal>
          {[
            { icon: ShieldCheck, title: "Maintenance & SAV", text: "Diagnostic en atelier, suivi de garantie et contrats de maintenance.", tone: "bg-white" },
            { icon: Headset, title: "Conseil avant achat", text: "Le bon matériel pour votre usage et votre budget.", tone: "bg-cta-tint" },
            { icon: Truck, title: "Livraison rapide", text: "24–72h partout au Maroc, le jour même à Tanger.", tone: "bg-primary-tint" },
            { icon: PackageCheck, title: "Reconditionné testé", text: "PC contrôlés par notre atelier, garantis 6 mois.", tone: "bg-white" },
          ].map((s, i) => (
            <Reveal key={s.title} delay={0.08 * (i + 1)} className="">
              <div className={cn("group h-full rounded-[28px] p-6 ring-1 ring-black/[0.04] transition-all duration-500 hover:-translate-y-1 hover:shadow-lift", s.tone)}>
                <div className="flex items-start gap-4">
                  <IconTile icon={s.icon} tone={i === 1 ? "orange" : "blue"} />
                  <div>
                    <h3 className="font-sans text-lg font-bold tracking-normal">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Brands marquee                                                      */
/* ------------------------------------------------------------------ */

export function BrandsMarquee() {
  const brands = getBrands();
  const half = Math.ceil(brands.length / 2);
  return (
    <section className="relative isolate overflow-hidden border-y border-border bg-white py-14 md:py-20">
      <div className="absolute inset-0 -z-10 bg-dots-dark opacity-60 mask-radial" aria-hidden />
      <PixelCluster size={7} className="absolute right-[8%] top-10 -z-10 hidden opacity-60 lg:block" />
      <div className="container-site mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Eyebrow>Marques</Eyebrow>
          <h2 className="display-md mt-3">
            {brands.length} marques <Hl>de confiance</Hl>
          </h2>
        </div>
        <AppLink href="/marques" className="group inline-flex items-center gap-2 text-sm font-bold text-primary">
          Voir toutes les marques <ArrowIcon />
        </AppLink>
      </div>
      <Marquee duration={50}>
        {brands.slice(0, half).map((b) => (
          <AppLink
            key={b.slug}
            href={`/catalogue?marque=${encodeURIComponent(b.name)}`}
            className="group/logo mx-2 flex h-20 w-[180px] items-center justify-center rounded-2xl border border-border bg-white px-6 transition-all hover:border-primary/30 hover:shadow-soft md:h-24 md:w-[210px]"
          >
            <BrandLogo
              name={b.name}
              className="h-10 w-[130px] opacity-60 grayscale transition-all duration-300 group-hover/logo:scale-105 group-hover/logo:opacity-100 group-hover/logo:grayscale-0 md:h-11"
              textClassName="text-foreground/40 group-hover/logo:text-primary"
            />
          </AppLink>
        ))}
      </Marquee>
      <Marquee duration={55} reverse className="mt-4">
        {brands.slice(half).map((b) => (
          <AppLink
            key={b.slug}
            href={`/catalogue?marque=${encodeURIComponent(b.name)}`}
            className="group/logo mx-2 flex h-20 w-[180px] items-center justify-center rounded-2xl border border-border bg-white px-6 transition-all hover:border-cta/40 hover:shadow-soft md:h-24 md:w-[210px]"
          >
            <BrandLogo
              name={b.name}
              className="h-10 w-[130px] opacity-60 grayscale transition-all duration-300 group-hover/logo:scale-105 group-hover/logo:opacity-100 group-hover/logo:grayscale-0 md:h-11"
              textClassName="text-foreground/40 group-hover/logo:text-cta"
            />
          </AppLink>
        ))}
      </Marquee>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Why us                                                              */
/* ------------------------------------------------------------------ */

export function WhyUs() {
  const reasons = [
    { n: "01", title: "Des prix affichés", text: "Pas de « prix sur demande » : chaque référence est chiffrée en DH TTC, pour comparer en toute transparence." },
    { n: "02", title: "Un vrai stock à Tanger", text: "La majorité du catalogue est disponible immédiatement dans notre showroom de Jirari." },
    { n: "03", title: "Des marques reconnues", text: "HP, Lenovo, Dell, Canon, Epson, APC, Ubiquiti… des fabricants fiables, garantis constructeur." },
    { n: "04", title: "Un suivi humain", text: "Un conseiller répond sur WhatsApp et au téléphone, avant comme après l'achat." },
  ];
  return (
    <section className="section-y relative overflow-hidden bg-mesh-blue">
      <div className="absolute inset-0 bg-grid-dark mask-radial" aria-hidden />
      <div className="container-site relative grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            className="!mb-6"
            eyebrow="Pourquoi Detroit Computer"
            title={
              <>
                L'informatique, <Hl>sans détour</Hl>.
              </>
            }
            lead="Une équipe locale, des prix clairs et un accompagnement qui ne s'arrête pas au paiement."
          />
          <PixelCluster size={12} assemble className="hidden lg:block" />
        </div>
        <Stagger className="grid gap-4 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <div key={r.n} className={cn("group card-premium h-full p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift md:p-7", i % 2 === 1 && "sm:translate-y-10")}>
              <span className="font-display text-6xl font-extrabold leading-none text-primary/10 transition-colors duration-500 group-hover:text-cta/30">{r.n}</span>
              <h3 className="mt-4 font-sans text-xl font-bold tracking-normal">{r.title}</h3>
              <p className="mt-2 text-muted-foreground">{r.text}</p>
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stats band                                                          */
/* ------------------------------------------------------------------ */

export function StatsBand() {
  const stats = [
    { to: 81, suffix: "", label: "Références en ligne" },
    { to: 12, suffix: "", label: "Univers produits" },
    { to: 72, suffix: "h", label: "Livraison max. au Maroc" },
    { to: 6, suffix: " j/7", label: "Showroom ouvert à Tanger" },
  ];
  return (
    <section className="relative bg-white py-14 md:py-20">
      <div className="container-site">
        <div className="relative grid grid-cols-2 gap-y-10 overflow-hidden rounded-[32px] bg-background px-4 py-12 ring-1 ring-border md:py-14 lg:grid-cols-4">
          <div className="absolute inset-0 bg-dots-dark opacity-50 mask-radial" aria-hidden />
          <LogoWatermark className="-bottom-24 left-1/2 w-[640px] -translate-x-1/2" />
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className={cn("relative px-4 text-center", i > 0 && "lg:border-l lg:border-border")}>
              <p className={cn("price-tag text-6xl md:text-7xl", i % 2 ? "text-gradient-cta" : "text-primary")}>
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm font-semibold text-muted-foreground">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export const homeFaq: FaqItem[] = [
  {
    q: "Comment passer commande ?",
    a: "Ajoutez vos produits au panier puis cliquez sur « Commander sur WhatsApp » : votre récapitulatif (références, quantités, total) est envoyé à notre équipe, qui vous répond avec le délai de livraison et les modalités de paiement.",
  },
  {
    q: "Livrez-vous en dehors de Tanger ?",
    a: "Oui, nous livrons partout au Maroc en 24 à 72h ouvrées. À Tanger, la livraison est souvent possible le jour même pour les produits en stock.",
  },
  {
    q: "Quels moyens de paiement acceptez-vous ?",
    a: "Virement, chèque, espèces à la livraison ou au showroom. Les entreprises peuvent régler sur facture après validation du devis.",
  },
  {
    q: "Les prix affichés sont-ils TTC ?",
    a: "Oui, tous les prix sont indiqués en dirhams TTC. Pour les commandes en volume, demandez un devis : nous adaptons l'offre à vos quantités.",
  },
  {
    q: "Que couvre la garantie ?",
    a: "Les produits neufs bénéficient de la garantie constructeur (1 an minimum). Les PC reconditionnés sont garantis 6 mois par notre atelier.",
  },
];

export function HomeFaq() {
  return (
    <section className="section-y relative isolate overflow-hidden bg-mesh-blue">
      <div className="absolute inset-0 -z-10 bg-grid-dark mask-radial" aria-hidden />
      <PixelField />
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            className="!mb-6"
            eyebrow="Questions fréquentes"
            title={
              <>
                On vous <Hl>répond</Hl>.
              </>
            }
            lead="Les réponses aux questions qu'on nous pose le plus souvent. Une autre question ? Écrivez-nous."
          />
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className={btn("whatsapp", "md")}>
            Poser ma question
          </a>
        </div>
        <Reveal>
          <Faq items={homeFaq} />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Recently viewed                                                     */
/* ------------------------------------------------------------------ */

export function RecentlyViewed({ exclude, title = "Vus récemment" }: { exclude?: string; title?: string }) {
  const hydrated = useHydrated();
  const slugs = useRecent((s) => s.slugs);
  const products = hydrated ? getProductsBySlugs(slugs.filter((s) => s !== exclude)).slice(0, 4) : [];
  if (products.length < 2) return null;
  return (
    <section className="relative py-14 md:py-20">
      <div className="container-site">
        <div className="mb-8 flex items-center gap-3">
          <Clock className="h-5 w-5 text-cta" />
          <h2 className="display-md">{title}</h2>
          <PixelDot className="ml-1" />
        </div>
        <ProductRail products={products} />
      </div>
    </section>
  );
}

export { ProductCard };
