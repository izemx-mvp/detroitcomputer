import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Mail, ShieldCheck, Trash2, Truck } from "lucide-react";

import { ProductTabs } from "@/components/home/sections";
import { DeliveryProgress, QtyStepper, useCartLines } from "@/components/site/cart-drawer";
import { EmptyState } from "@/components/site/empty-state";
import { ProductVisual } from "@/components/site/product-visual";
import { AppLink, ArrowIcon, PageHero, StockBadge, WhatsAppIcon, btn } from "@/components/site/ui";
import { formatPrice } from "@/lib/format";
import { lineTotal, mailtoUrl, orderMessage, whatsappUrl } from "@/lib/whatsapp";
import { useCart, useHydrated, useQuote } from "@/stores";

export const Route = createFileRoute("/panier")({
  head: () => ({ meta: [{ title: "Panier · Detroit Computer" }] }),
  component: CartPage,
});

function CartPage() {
  const hydrated = useHydrated();
  const lines = useCartLines();
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const addQuote = useQuote((s) => s.add);
  const navigate = useNavigate();
  const total = lineTotal(lines);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const message = orderMessage(lines);

  return (
    <>
      <PageHero
        variant="mesh"
        crumbs={[{ label: "Panier" }]}
        eyebrow="Commande"
        title={
          <>
            Votre <span className="text-gradient-cta">panier</span>
          </>
        }
        lead={hydrated && count > 0 ? `${count} article${count > 1 ? "s" : ""} · commande finalisée avec un conseiller sur WhatsApp ou par e-mail.` : "Vos articles s'affichent ici, prêts à être envoyés à notre équipe."}
      />
      <section className="container-site relative -mt-6 pb-24">
        {!hydrated ? (
          <div className="h-80 animate-pulse rounded-3xl bg-white/60" />
        ) : lines.length === 0 ? (
          <div className="rounded-[32px] bg-white px-6 py-16 shadow-soft">
            <EmptyState
              kind="cart"
              title="Votre panier est vide"
              text="Ajoutez des produits depuis le catalogue : vous pourrez ensuite commander en un message WhatsApp."
              actions={
                <>
                  <AppLink href="/catalogue" className={btn("cta", "lg")}>
                    Explorer le catalogue <ArrowIcon />
                  </AppLink>
                  <AppLink href="/favoris" className={btn("outline", "lg")}>
                    Voir mes favoris
                  </AppLink>
                </>
              }
            />
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            <div className="space-y-4">
              <AnimatePresence initial={false}>
                {lines.map(({ product, qty }) => (
                  <motion.article
                    key={product.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    className="card-premium flex gap-4 p-4 md:gap-6 md:p-5"
                  >
                    <AppLink href={`/produit/${product.slug}`} className="group shrink-0">
                      <ProductVisual product={product} stage="thumb" className="h-24 w-24 rounded-2xl md:h-32 md:w-36" />
                    </AppLink>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                            {product.brand} · <span className="text-muted-foreground">Réf. {product.reference}</span>
                          </p>
                          <AppLink href={`/produit/${product.slug}`} className="mt-1 line-clamp-2 font-bold leading-snug hover:text-primary md:text-lg">
                            {product.name}
                          </AppLink>
                          <StockBadge stock={product.stock} className="mt-1.5" />
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(product.slug)}
                          aria-label={`Retirer ${product.name}`}
                          className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
                        <QtyStepper value={qty} onChange={(v) => setQty(product.slug, v)} size="sm" />
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">{formatPrice(product.price)} / unité</p>
                          <p className="price-tag text-2xl">{formatPrice(product.price * qty)}</p>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
              <div className="flex flex-wrap justify-between gap-3 pt-2">
                <AppLink href="/catalogue" className={btn("ghost", "md")}>
                  ← Continuer mes achats
                </AppLink>
                <button type="button" onClick={clear} className={btn("ghost", "md", "text-muted-foreground")}>
                  <Trash2 className="h-4 w-4" /> Vider le panier
                </button>
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="relative overflow-hidden rounded-[32px] bg-deep p-6 text-white shadow-lift md:p-7">
                <div className="absolute inset-0 bg-grid-light opacity-40" aria-hidden />
                <div className="relative">
                  <h2 className="text-3xl font-extrabold">Récapitulatif</h2>
                  <dl className="mt-6 space-y-3 text-sm">
                    <div className="flex justify-between text-white/75">
                      <dt>Sous-total ({count} article{count > 1 ? "s" : ""})</dt>
                      <dd className="font-semibold text-white">{formatPrice(total)}</dd>
                    </div>
                    <div className="flex justify-between text-white/75">
                      <dt>Livraison</dt>
                      <dd className="font-semibold text-white">{total >= 3000 ? "Offerte à Tanger" : "Calculée selon la ville"}</dd>
                    </div>
                    <div className="flex items-end justify-between border-t border-white/15 pt-4">
                      <dt className="font-semibold">Total TTC</dt>
                      <dd className="price-tag text-4xl">{formatPrice(total)}</dd>
                    </div>
                  </dl>
                  <div className="mt-5">
                    <DeliveryProgress total={total} light />
                  </div>
                  <div className="mt-6 space-y-3">
                    <a href={whatsappUrl(message)} target="_blank" rel="noreferrer" className={btn("whatsapp", "lg", "w-full")}>
                      <WhatsAppIcon className="h-5 w-5" /> Commander sur WhatsApp
                    </a>
                    <a href={mailtoUrl(`Commande · ${count} article${count > 1 ? "s" : ""}`, message)} className={btn("outline-light", "md", "w-full")}>
                      <Mail className="h-4 w-4" /> Envoyer par e-mail
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        lines.forEach((l) => addQuote(l.product.slug, l.qty));
                        void navigate({ to: "/liste-devis" });
                      }}
                      className={btn("outline-light", "md", "w-full")}
                    >
                      <FileText className="h-4 w-4" /> Transformer en demande de devis
                    </button>
                  </div>
                  <ul className="mt-6 space-y-2 text-xs text-white/65">
                    <li className="flex items-center gap-2">
                      <Truck className="h-4 w-4 text-cta" /> Livraison 24–72h partout au Maroc
                    </li>
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-cta" /> Aucun paiement en ligne : vous réglez à la validation
                    </li>
                  </ul>
                </div>
              </div>
              <details className="group mt-4 rounded-2xl bg-white p-4 text-sm shadow-soft">
                <summary className="cursor-pointer font-bold text-primary">Aperçu du message envoyé</summary>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-muted-foreground">{message}</pre>
              </details>
            </aside>
          </div>
        )}
      </section>
      {hydrated && lines.length === 0 && <ProductTabs />}
      <div className="h-16" />
    </>
  );
}
