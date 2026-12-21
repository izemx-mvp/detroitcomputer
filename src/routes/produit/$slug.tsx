import { createFileRoute, notFound } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BadgeCheck,
  CheckCircle2,
  FileText,
  Heart,
  MapPin,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { RecentlyViewed } from "@/components/home/sections";
import { PixelCluster } from "@/components/site/brand";
import { QtyStepper } from "@/components/site/cart-drawer";
import { Reveal, Tilt } from "@/components/site/motion";
import { ProductBadges, ProductRail } from "@/components/site/product-card";
import { useProductActions } from "@/components/site/product-actions";
import { ProductVisual } from "@/components/site/product-visual";
import { AppLink, ArrowIcon, Breadcrumbs, Eyebrow, Faq, Price, SectionHeader, StockBadge, WhatsAppIcon, btn } from "@/components/site/ui";
import { site } from "@/config/site";
import { categoryBySlug, getProduct, getRelated, type Product } from "@/lib/catalog";
import { specIcon, tintFor } from "@/lib/category-ui";
import { discountPercent, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { productMessage, whatsappUrl } from "@/lib/whatsapp";
import { useRecent } from "@/stores";

export const Route = createFileRoute("/produit/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { name: product.name };
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.name ?? "Produit"} · Detroit Computer` }] }),
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const product = getProduct(slug)!;
  const push = useRecent((s) => s.push);
  useEffect(() => {
    push(product.slug);
  }, [product.slug, push]);

  return (
    <>
      <ProductMain key={product.slug} product={product} />
      <SpecsSection product={product} />
      <RelatedSection product={product} />
      <RecentlyViewed exclude={product.slug} />
      <div className="h-12" />
    </>
  );
}

function ProductMain({ product }: { product: Product }) {
  const { isFav, inQuote, toggleFavorite, addToCart, addToQuote } = useProductActions(product);
  const [qty, setQty] = useState(1);
  const reduce = useReducedMotion();
  const category = categoryBySlug(product.categorySlug);
  const tint = tintFor(product.categorySlug);
  const pct = discountPercent(product.price, product.oldPrice);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => setShowSticky(!entry?.isIntersecting && (entry?.boundingClientRect.top ?? 0) < 0), { threshold: 0 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 1023px)").matches;
    document.documentElement.style.setProperty("--sticky-cta", showSticky && isMobile ? "76px" : "0px");
    return () => {
      document.documentElement.style.setProperty("--sticky-cta", "0px");
    };
  }, [showSticky]);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: product.name, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Lien copié");
      }
    } catch {
      /* partage annulé */
    }
  };

  return (
    <section className="relative isolate overflow-hidden pb-16 pt-6 md:pb-24 md:pt-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-primary-tint to-transparent" aria-hidden />
      <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-grid-dark mask-fade-y" aria-hidden />
      <div className="container-site">
        <Breadcrumbs
          className="mb-6"
          items={[
            { label: "Catalogue", href: "/catalogue" },
            { label: product.categoryName, href: `/categorie/${product.categorySlug}` },
            { label: product.subcategory, href: `/categorie/${product.categorySlug}/${product.subcategorySlug}` },
            { label: product.name },
          ]}
        />

        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12 xl:gap-16">
          {/* Visual column */}
          <div className="contents min-w-0 lg:block">
            <Reveal>
              <Tilt max={4}>
                <div
                  className="relative overflow-hidden rounded-[32px] shadow-lift ring-1 ring-black/[0.04]"
                  style={{ background: `linear-gradient(160deg, ${tint.from}, ${tint.to})` }}
                >
                  <ProductVisual product={product} stage="hero" interactive={false} className="aspect-[4/3]" />
                  <ProductBadges product={product} className="absolute left-5 top-5" />
                  <div className="absolute right-5 top-5 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={toggleFavorite}
                      aria-label={isFav ? "Retirer des favoris" : "Ajouter aux favoris"}
                      aria-pressed={isFav}
                      className={cn(
                        "grid h-11 w-11 cursor-pointer place-items-center rounded-full shadow-soft backdrop-blur transition-all hover:scale-110",
                        isFav ? "bg-cta text-white" : "bg-white/80 text-foreground hover:text-cta",
                      )}
                    >
                      <Heart className={cn("h-5 w-5", isFav && "fill-current")} />
                    </button>
                    <button
                      type="button"
                      onClick={share}
                      aria-label="Partager"
                      className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/80 text-foreground shadow-soft backdrop-blur transition-all hover:scale-110 hover:text-primary"
                    >
                      <Share2 className="h-5 w-5" />
                    </button>
                  </div>
                  <PixelCluster size={7} className="absolute bottom-5 left-5 opacity-70" />
                  <span className="absolute bottom-5 right-5 rounded-full bg-white/70 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary-deep backdrop-blur">
                    {product.subcategory}
                  </span>
                </div>
              </Tilt>
            </Reveal>

            {/* Highlights bento */}
            <div className="order-last grid grid-cols-1 gap-3 sm:grid-cols-2 lg:order-none lg:mt-5 lg:gap-4">
              {product.highlights.map((h, i) => (
                <Reveal key={h} delay={i * 0.05} className={cn(i === 0 && product.highlights.length % 2 === 1 && "sm:col-span-2")}>
                  <div className="group flex h-full items-center gap-3 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-black/[0.03] transition-all hover:-translate-y-0.5 hover:shadow-lift">
                    <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-xl", i % 2 ? "bg-cta-tint text-cta-hover" : "bg-primary-tint text-primary")}>
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold leading-snug">{h}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Info column (sticky) */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <AppLink href={`/catalogue?marque=${encodeURIComponent(product.brand)}`} className="rounded-full bg-primary px-3 py-1 text-white hover:bg-primary-deep">
                  {product.brand}
                </AppLink>
                <span className="text-muted-foreground">Réf. {product.reference}</span>
                <span className="rounded-full bg-white px-2.5 py-1 text-muted-foreground ring-1 ring-border">{product.condition}</span>
              </div>
              <h1 className="mt-4 text-[2.3rem] font-extrabold leading-[0.98] text-balance md:text-5xl">{product.name}</h1>
              <p className="mt-4 leading-relaxed text-muted-foreground">{product.description}</p>

              <div className="relative mt-6 overflow-hidden rounded-[28px] bg-white p-5 shadow-lift ring-1 ring-black/[0.03] md:p-6">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cta/10 blur-2xl" aria-hidden />
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <Price value={product.price} oldPrice={product.oldPrice} size="xl" />
                    <p className="mt-1 text-xs font-semibold text-muted-foreground">
                      Prix TTC{pct ? ` · Vous économisez ${formatPrice((product.oldPrice ?? 0) - product.price)}` : ""}
                    </p>
                  </div>
                  <StockBadge stock={product.stock} className="rounded-full bg-background px-3 py-1.5" />
                </div>

                <div ref={ctaRef} className="mt-6 flex flex-wrap items-center gap-3">
                  <QtyStepper value={qty} onChange={setQty} />
                  <button type="button" onClick={() => addToCart(qty)} className={btn("cta", "lg", "min-w-0 flex-1")}>
                    <ShoppingBag className="h-5 w-5" /> Ajouter au panier
                  </button>
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <a href={whatsappUrl(productMessage(product, qty))} target="_blank" rel="noreferrer" className={btn("whatsapp", "md", "w-full")}>
                    <WhatsAppIcon className="h-4 w-4" /> Commander sur WhatsApp
                  </a>
                  <button type="button" onClick={() => addToQuote(qty)} className={btn("outline", "md", "w-full")}>
                    {inQuote ? <CheckCircle2 className="h-4 w-4 text-success" /> : <FileText className="h-4 w-4" />}
                    {inQuote ? "Dans votre devis" : "Ajouter au devis"}
                  </button>
                </div>
                {product.stock === "sur-commande" && (
                  <p className="mt-4 rounded-2xl bg-cta-tint px-4 py-3 text-xs font-semibold text-cta-hover">
                    Produit sur commande : livraison sous 5 à 10 jours ouvrés après validation.
                  </p>
                )}
              </div>

              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {[
                  { icon: Truck, title: "Livraison 24–72h", text: "Partout au Maroc" },
                  { icon: MapPin, title: "Retrait showroom", text: "Jirari 3, Tanger" },
                  { icon: ShieldCheck, title: "Garantie", text: product.specs.find((s) => s.label === "Garantie")?.value ?? "Constructeur" },
                  { icon: RotateCcw, title: "Retour 7 jours", text: "Produit non ouvert" },
                ].map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex items-center gap-3 rounded-2xl border border-border bg-white/70 px-4 py-3">
                    <Icon className="h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm leading-tight">
                      <span className="block font-bold">{title}</span>
                      <span className="text-xs text-muted-foreground">{text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              {category && (
                <p className="mt-5 text-sm text-muted-foreground">
                  Une question sur ce produit ? Appelez le{" "}
                  <a href={`tel:${site.phoneHref}`} className="font-bold text-primary">
                    {site.phone}
                  </a>{" "}
                  ou{" "}
                  <AppLink href={`/categorie/${category.slug}`} className="font-bold text-primary">
                    comparez l'univers {category.name.toLowerCase()}
                  </AppLink>
                  .
                </p>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile sticky CTA */}
      <AnimatePresence>
        {showSticky && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_30px_-12px_oklch(0.32_0.113_259.29/0.25)] backdrop-blur-lg lg:hidden"
          >
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-muted-foreground">{product.name}</p>
                <p className="price-tag text-xl">{formatPrice(product.price)}</p>
              </div>
              <a href={whatsappUrl(productMessage(product, qty))} target="_blank" rel="noreferrer" aria-label="Commander sur WhatsApp" className={btn("whatsapp", "md", "w-11 px-0")}>
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <button type="button" onClick={() => addToCart(qty)} className={btn("cta", "md")}>
                <ShoppingBag className="h-4 w-4" /> Ajouter
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function SpecsSection({ product }: { product: Product }) {
  const faq = [
    {
      q: "Comment commander ce produit ?",
      a: "Ajoutez-le au panier et envoyez votre commande sur WhatsApp, ou contactez-nous par téléphone. Nous vous répondons avec le délai et les modalités de paiement.",
    },
    {
      q: "Puis-je obtenir une facture au nom de ma société ?",
      a: "Oui, toutes nos factures mentionnent l'ICE de votre entreprise. Pour plusieurs unités, demandez un devis : un tarif adapté aux quantités peut être proposé.",
    },
    {
      q: "Le produit est-il couvert par une garantie ?",
      a: `Oui : ${product.specs.find((s) => s.label === "Garantie")?.value ?? "garantie constructeur"}. Notre atelier de Tanger assure le diagnostic et le suivi SAV.`,
    },
  ];
  return (
    <section className="relative bg-white py-16 md:py-24">
      <div className="container-site grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <SectionHeader eyebrow="Fiche technique" title={<>Caractéristiques</>} className="!mb-8" />
          <Reveal>
            <div className="overflow-hidden rounded-3xl ring-1 ring-border">
              <table className="w-full text-sm">
                <tbody>
                  {product.specs.map((s, i) => {
                    const Icon = specIcon(s.label);
                    return (
                      <tr key={s.label} className={cn("transition-colors hover:bg-primary-tint/60", i % 2 === 0 ? "bg-background" : "bg-white")}>
                        <th scope="row" className="w-[42%] px-4 py-4 text-left align-top font-semibold text-muted-foreground md:px-6">
                          <span className="inline-flex items-center gap-3">
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-primary shadow-sm ring-1 ring-border">
                              <Icon className="h-4 w-4" />
                            </span>
                            {s.label}
                          </span>
                        </th>
                        <td className="px-4 py-4 align-middle font-semibold text-foreground md:px-6">{s.value}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
        <div>
          <Reveal className="relative overflow-hidden rounded-3xl bg-deep p-6 text-white md:p-8">
            <div className="absolute inset-0 bg-grid-light opacity-40" aria-hidden />
            <div className="relative">
              <Eyebrow light>Conseil</Eyebrow>
              <p className="mt-4 font-display text-3xl font-bold leading-tight">Besoin de plusieurs unités ou d'une configuration sur mesure ?</p>
              <p className="mt-3 text-white/70">Nos conseillers préparent un devis adapté à vos quantités, avec installation et mise en service si besoin.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <AppLink href="/devis" className={btn("cta", "md")}>
                  Demander un devis <ArrowIcon />
                </AppLink>
                <a href={whatsappUrl(productMessage(product))} target="_blank" rel="noreferrer" className={btn("outline-light", "md")}>
                  <WhatsAppIcon className="h-4 w-4" /> Un conseiller
                </a>
              </div>
            </div>
          </Reveal>
          <div className="mt-8">
            <p className="eyebrow mb-4 text-primary">
              <BadgeCheck className="h-4 w-4 text-cta" /> Questions fréquentes
            </p>
            <Faq items={faq} />
          </div>
        </div>
      </div>
    </section>
  );
}

function RelatedSection({ product }: { product: Product }) {
  const related = getRelated(product, 8);
  if (related.length === 0) return null;
  return (
    <section className="section-y relative overflow-hidden bg-mesh-blue">
      <div className="absolute inset-0 bg-dots-dark opacity-40 mask-radial" aria-hidden />
      <div className="container-site relative">
        <SectionHeader
          eyebrow="Dans le même univers"
          title={
            <>
              Vous aimerez <span className="hl-underline text-cta">aussi</span>
            </>
          }
          action={
            <AppLink href={`/categorie/${product.categorySlug}`} className={btn("outline", "md")}>
              {product.categoryName} <ArrowIcon />
            </AppLink>
          }
        />
        <ProductRail products={related.slice(0, 4)} />
      </div>
    </section>
  );
}
