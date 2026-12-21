import { useRouter } from "@tanstack/react-router";
import { toast } from "sonner";

import type { Product } from "@/lib/catalog";
import { useCart, useFavorites, useHydrated, useQuote, useUi } from "@/stores";

export function useProductActions(product: Product) {
  const router = useRouter();
  const hydrated = useHydrated();
  const addCart = useCart((s) => s.add);
  const addQuote = useQuote((s) => s.add);
  const toggleFav = useFavorites((s) => s.toggle);
  const favSlugs = useFavorites((s) => s.slugs);
  const quoteItems = useQuote((s) => s.items);
  const setCartOpen = useUi((s) => s.setCartOpen);

  const isFav = hydrated && favSlugs.includes(product.slug);
  const inQuote = hydrated && quoteItems.some((i) => i.slug === product.slug);

  return {
    isFav,
    inQuote,
    addToCart: (qty = 1, openDrawer = true) => {
      addCart(product.slug, qty);
      if (openDrawer) setCartOpen(true);
      else
        toast.success("Ajouté au panier", {
          description: product.name,
          action: { label: "Voir", onClick: () => setCartOpen(true) },
        });
    },
    toggleFavorite: () => {
      const added = toggleFav(product.slug);
      toast(added ? "Ajouté aux favoris" : "Retiré des favoris", { description: product.name });
    },
    addToQuote: (qty = 1) => {
      addQuote(product.slug, qty);
      toast.success("Ajouté à votre liste de devis", {
        description: product.name,
        action: { label: "Voir la liste", onClick: () => void router.navigate({ to: "/liste-devis" as "/" }) },
      });
    },
  };
}
