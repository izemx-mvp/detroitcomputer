import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ClipboardList, Clock, FileText, Mail, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

import { QtyStepper } from "@/components/site/cart-drawer";
import { EmptyState } from "@/components/site/empty-state";
import { ProductVisual } from "@/components/site/product-visual";
import { AppLink, ArrowIcon, PageHero, WhatsAppIcon, btn } from "@/components/site/ui";
import { getProduct, type Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { lineTotal, mailtoUrl, quoteListMessage, whatsappUrl } from "@/lib/whatsapp";
import { useHydrated, useQuote } from "@/stores";

export const Route = createFileRoute("/liste-devis")({
  head: () => ({ meta: [{ title: "Liste de devis · Detroit Computer" }] }),
  component: QuoteListPage,
});

function QuoteListPage() {
  const hydrated = useHydrated();
  const items = useQuote((s) => s.items);
  const setQty = useQuote((s) => s.setQty);
  const remove = useQuote((s) => s.remove);
  const clear = useQuote((s) => s.clear);
  const [note, setNote] = useState("");
  const lines = useMemo(
    () =>
      hydrated
        ? items.map((i) => ({ product: getProduct(i.slug), qty: i.qty })).filter((l): l is { product: Product; qty: number } => Boolean(l.product))
        : [],
    [items, hydrated],
  );
  const total = lineTotal(lines);
  const units = lines.reduce((n, l) => n + l.qty, 0);
  const message = quoteListMessage(lines, note.trim() || undefined);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Liste de devis" }]}
        eyebrow="Entreprises & volumes"
        title={
          <>
            Ma liste de <span className="text-gradient-cta">devis</span>
          </>
        }
        lead="Rassemblez les produits à chiffrer, ajustez les quantités et envoyez la liste : une offre détaillée vous revient sous 24h ouvrées."
      />
      <section className="container-site relative -mt-8 pb-24">
        {!hydrated ? (
          <div className="h-80 animate-pulse rounded-3xl bg-white/60" />
        ) : lines.length === 0 ? (
          <div className="rounded-[32px] bg-white px-6 py-16 shadow-lift">
            <EmptyState
              kind="quote"
              title="Votre liste de devis est vide"
              text="Sur chaque fiche produit, cliquez sur « Ajouter au devis ». Vous pouvez aussi décrire directement votre besoin."
              actions={
                <>
                  <AppLink href="/catalogue" className={btn("cta", "lg")}>
                    Choisir des produits <ArrowIcon />
                  </AppLink>
                  <AppLink href="/devis" className={btn("outline", "lg")}>
                    Décrire mon besoin
                  </AppLink>
                </>
              }
            />
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            <div className="card-premium overflow-hidden">
              <div className="flex items-center justify-between border-b border-border px-5 py-4 md:px-6">
                <p className="inline-flex items-center gap-2 font-bold">
                  <ClipboardList className="h-5 w-5 text-cta" /> {lines.length} référence{lines.length > 1 ? "s" : ""} · {units} unité{units > 1 ? "s" : ""}
                </p>
                <button type="button" onClick={clear} className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-destructive">
                  <Trash2 className="h-3.5 w-3.5" /> Tout retirer
                </button>
              </div>
              <ul className="divide-y divide-border">
                <AnimatePresence initial={false}>
                  {lines.map(({ product, qty }, i) => (
                    <motion.li
                      key={product.slug}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, height: 0 }}
                      className={i % 2 ? "bg-background/60" : "bg-white"}
                    >
                      <div className="flex flex-wrap items-center gap-4 px-5 py-4 md:px-6">
                        <span className="font-display text-xl font-bold text-primary/30">{String(i + 1).padStart(2, "0")}</span>
                        <ProductVisual product={product} stage="thumb" interactive={false} className="h-16 w-20 shrink-0 rounded-xl" />
                        <div className="min-w-0 flex-1 basis-40">
                          <AppLink href={`/produit/${product.slug}`} className="line-clamp-1 font-bold hover:text-primary">
                            {product.name}
                          </AppLink>
                          <p className="text-xs text-muted-foreground">
                            {product.brand} · Réf. {product.reference} · {formatPrice(product.price)} / u.
                          </p>
                        </div>
                        <QtyStepper value={qty} onChange={(v) => setQty(product.slug, v)} size="sm" max={999} />
                        <p className="price-tag w-32 text-right text-lg">{formatPrice(product.price * qty)}</p>
                        <button
                          type="button"
                          onClick={() => remove(product.slug)}
                          aria-label={`Retirer ${product.name}`}
                          className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
              <div className="border-t border-border p-5 md:p-6">
                <label htmlFor="note" className="text-sm font-bold">
                  Précisions pour notre équipe <span className="font-normal text-muted-foreground">(facultatif)</span>
                </label>
                <textarea
                  id="note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={3}
                  placeholder="Délai souhaité, installation, configuration, ville de livraison…"
                  className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary/40 focus:bg-white"
                />
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="relative overflow-hidden rounded-[32px] bg-mesh-orange p-6 shadow-lift md:p-7">
                <div className="absolute inset-0 bg-dots-dark opacity-30" aria-hidden />
                <div className="relative">
                  <FileText className="h-8 w-8 text-cta" />
                  <h2 className="mt-4 text-3xl font-extrabold">Envoyer ma demande</h2>
                  <p className="mt-2 text-sm text-muted-foreground">Total indicatif selon les prix affichés ; l'offre finale tient compte des quantités.</p>
                  <p className="price-tag mt-5 text-4xl">{formatPrice(total)}</p>
                  <div className="mt-6 space-y-3">
                    <a href={whatsappUrl(message)} target="_blank" rel="noreferrer" className={btn("whatsapp", "lg", "w-full")}>
                      <WhatsAppIcon className="h-5 w-5" /> Envoyer sur WhatsApp
                    </a>
                    <a href={mailtoUrl(`Demande de devis · ${lines.length} référence${lines.length > 1 ? "s" : ""}`, message)} className={btn("primary", "md", "w-full")}>
                      <Mail className="h-4 w-4" /> Envoyer par e-mail
                    </a>
                    <AppLink href="/devis" className={btn("outline", "md", "w-full")}>
                      Compléter avec mes coordonnées <ArrowIcon />
                    </AppLink>
                  </div>
                  <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                    <Clock className="h-4 w-4 text-cta" /> Réponse sous 24h ouvrées
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
      <div className="h-16" />
    </>
  );
}
