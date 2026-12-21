import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { ProductTabs } from "@/components/home/sections";
import { EmptyState } from "@/components/site/empty-state";
import { ProductCard } from "@/components/site/product-card";
import { AppLink, ArrowIcon, PageHero, btn } from "@/components/site/ui";
import { getProductsBySlugs } from "@/lib/catalog";
import { useCart, useFavorites, useHydrated, useUi } from "@/stores";

export const Route = createFileRoute("/favoris")({
  head: () => ({ meta: [{ title: "Mes favoris · Detroit Computer" }] }),
  component: FavoritesPage,
});

function FavoritesPage() {
  const hydrated = useHydrated();
  const slugs = useFavorites((s) => s.slugs);
  const clear = useFavorites((s) => s.clear);
  const addCart = useCart((s) => s.add);
  const setCartOpen = useUi((s) => s.setCartOpen);
  const products = hydrated ? getProductsBySlugs(slugs) : [];

  return (
    <>
      <PageHero
        variant="mesh"
        crumbs={[{ label: "Favoris" }]}
        eyebrow="Ma sélection"
        title={
          <>
            Mes <span className="text-gradient-cta">favoris</span>
          </>
        }
        lead={products.length > 0 ? `${products.length} produit${products.length > 1 ? "s" : ""} mis de côté, enregistrés sur cet appareil.` : "Cliquez sur le cœur d'un produit pour le retrouver ici."}
      >
        {products.length > 0 && (
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                products.forEach((p) => addCart(p.slug));
                toast.success("Favoris ajoutés au panier");
                setCartOpen(true);
              }}
              className={btn("cta", "md")}
            >
              <ShoppingBag className="h-4 w-4" /> Tout ajouter au panier
            </button>
            <button type="button" onClick={clear} className={btn("outline", "md")}>
              <Trash2 className="h-4 w-4" /> Vider la liste
            </button>
          </div>
        )}
      </PageHero>
      <section className="container-site relative -mt-6 pb-24">
        {!hydrated ? (
          <div className="h-80 animate-pulse rounded-3xl bg-white/60" />
        ) : products.length === 0 ? (
          <div className="rounded-[32px] bg-white px-6 py-16 shadow-soft">
            <EmptyState
              kind="favorites"
              title="Aucun favori pour l'instant"
              text="Gardez sous la main les produits qui vous intéressent pour les comparer ou les commander plus tard."
              actions={
                <AppLink href="/catalogue" className={btn("cta", "lg")}>
                  Parcourir le catalogue <ArrowIcon />
                </AppLink>
              }
            />
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {products.map((p) => (
                <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
      {hydrated && products.length === 0 && <ProductTabs />}
      <div className="h-16" />
    </>
  );
}
