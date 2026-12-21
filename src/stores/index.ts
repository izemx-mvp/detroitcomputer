import { useEffect, useState } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/*
 * Every persisted store uses skipHydration: the server and the first client render both
 * start from the empty state, then <StoreHydrator /> reads localStorage after mount.
 * That keeps badge counts identical between SSR and hydration.
 */

export type QtyItem = { slug: string; qty: number };

const storage = createJSONStorage(() => localStorage);

type CartState = {
  items: QtyItem[];
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (slug, qty = 1) =>
        set((s) => {
          const found = s.items.find((i) => i.slug === slug);
          if (found) {
            return { items: s.items.map((i) => (i.slug === slug ? { ...i, qty: Math.min(99, i.qty + qty) } : i)) };
          }
          return { items: [...s.items, { slug, qty }] };
        }),
      setQty: (slug, qty) =>
        set((s) => ({
          items: s.items.map((i) => (i.slug === slug ? { ...i, qty: Math.max(1, Math.min(99, qty)) } : i)),
        })),
      remove: (slug) => set((s) => ({ items: s.items.filter((i) => i.slug !== slug) })),
      clear: () => set({ items: [] }),
    }),
    { name: "dc-cart", storage, skipHydration: true },
  ),
);

type QuoteState = CartState;

export const useQuote = create<QuoteState>()(
  persist(
    (set) => ({
      items: [],
      add: (slug, qty = 1) =>
        set((s) => {
          const found = s.items.find((i) => i.slug === slug);
          if (found) {
            return { items: s.items.map((i) => (i.slug === slug ? { ...i, qty: Math.min(999, i.qty + qty) } : i)) };
          }
          return { items: [...s.items, { slug, qty }] };
        }),
      setQty: (slug, qty) =>
        set((s) => ({
          items: s.items.map((i) => (i.slug === slug ? { ...i, qty: Math.max(1, Math.min(999, qty)) } : i)),
        })),
      remove: (slug) => set((s) => ({ items: s.items.filter((i) => i.slug !== slug) })),
      clear: () => set({ items: [] }),
    }),
    { name: "dc-quote", storage, skipHydration: true },
  ),
);

type FavState = {
  slugs: string[];
  toggle: (slug: string) => boolean;
  remove: (slug: string) => void;
  clear: () => void;
};

export const useFavorites = create<FavState>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) => {
        const has = get().slugs.includes(slug);
        set({ slugs: has ? get().slugs.filter((s) => s !== slug) : [slug, ...get().slugs] });
        return !has;
      },
      remove: (slug) => set((s) => ({ slugs: s.slugs.filter((x) => x !== slug) })),
      clear: () => set({ slugs: [] }),
    }),
    { name: "dc-favorites", storage, skipHydration: true },
  ),
);

type RecentState = {
  slugs: string[];
  push: (slug: string) => void;
};

export const useRecent = create<RecentState>()(
  persist(
    (set) => ({
      slugs: [],
      push: (slug) => set((s) => ({ slugs: [slug, ...s.slugs.filter((x) => x !== slug)].slice(0, 12) })),
    }),
    { name: "dc-recent", storage, skipHydration: true },
  ),
);

/* Non-persisted UI state */
type UiState = {
  cartOpen: boolean;
  searchOpen: boolean;
  assistantOpen: boolean;
  mobileMenuOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setAssistantOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
};

export const useUi = create<UiState>()((set) => ({
  cartOpen: false,
  searchOpen: false,
  assistantOpen: false,
  mobileMenuOpen: false,
  setCartOpen: (cartOpen) => set({ cartOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setAssistantOpen: (assistantOpen) => set({ assistantOpen }),
  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
}));

let hydrated = false;
const listeners = new Set<() => void>();

export function hydrateStores() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  void Promise.all([
    useCart.persist.rehydrate(),
    useQuote.persist.rehydrate(),
    useFavorites.persist.rehydrate(),
    useRecent.persist.rehydrate(),
  ]).then(() => listeners.forEach((l) => l()));
}

/** True once persisted stores have been read on the client. */
export function useHydrated(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (
      useCart.persist.hasHydrated() &&
      useQuote.persist.hasHydrated() &&
      useFavorites.persist.hasHydrated() &&
      useRecent.persist.hasHydrated()
    ) {
      setReady(true);
      return;
    }
    const l = () => setReady(true);
    listeners.add(l);
    hydrateStores();
    return () => {
      listeners.delete(l);
    };
  }, []);
  return ready;
}

export function useCartCount(): number {
  return useCart((s) => s.items.reduce((n, i) => n + i.qty, 0));
}
