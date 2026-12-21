import { z } from "zod";

import type { ProductFilters, SortKey } from "./catalog";

const sortKeys = ["pertinence", "prix-asc", "prix-desc", "nouveautes", "nom"] as const;

/** Catalogue filters, kept in the URL search params. */
export const listingSearchSchema = z.object({
  q: z.string().optional().catch(undefined),
  categorie: z.string().optional().catch(undefined),
  sous: z.string().optional().catch(undefined),
  marque: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((v) => (v === undefined ? undefined : Array.isArray(v) ? v : v.split(",").filter(Boolean)))
    .catch(undefined),
  min: z.coerce.number().int().nonnegative().optional().catch(undefined),
  max: z.coerce.number().int().positive().optional().catch(undefined),
  stock: z.coerce.boolean().optional().catch(undefined),
  promo: z.coerce.boolean().optional().catch(undefined),
  etat: z.enum(["Neuf", "Reconditionné"]).optional().catch(undefined),
  tri: z.enum(sortKeys).optional().catch(undefined),
});

export type ListingSearch = z.infer<typeof listingSearchSchema>;

export function searchToFilters(search: ListingSearch, base: { category?: string | undefined; sub?: string | undefined } = {}): ProductFilters {
  return {
    q: search.q,
    category: base.category ?? search.categorie,
    sub: base.sub ?? search.sous,
    brands: search.marque,
    min: search.min,
    max: search.max,
    stock: search.stock,
    promo: search.promo,
    condition: search.etat,
    sort: search.tri as SortKey | undefined,
  };
}

/** Drops undefined / empty values so URLs stay clean. */
export function cleanSearch(search: Partial<ListingSearch>): Partial<ListingSearch> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(search)) {
    if (v === undefined || v === "" || v === false) continue;
    if (Array.isArray(v) && v.length === 0) continue;
    out[k] = v;
  }
  return out as Partial<ListingSearch>;
}
