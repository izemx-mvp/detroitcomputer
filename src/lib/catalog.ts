import Fuse from "fuse.js";

import { categories, categoryBySlug, type Category, type CategorySlug } from "@/data/categories";
import { products, type Product } from "@/data/products";

export type { Product, ProductSpec, StockStatus } from "@/data/products";
export type { Category, CategorySlug, Subcategory } from "@/data/categories";
export { categories, categoryBySlug, subcategoryBySlug } from "@/data/categories";

export type SortKey = "pertinence" | "prix-asc" | "prix-desc" | "nouveautes" | "nom";

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "pertinence", label: "Pertinence" },
  { value: "prix-asc", label: "Prix croissant" },
  { value: "prix-desc", label: "Prix décroissant" },
  { value: "nouveautes", label: "Nouveautés" },
  { value: "nom", label: "Nom A → Z" },
];

export type ProductFilters = {
  category?: string | undefined;
  sub?: string | undefined;
  brands?: string[] | undefined;
  min?: number | undefined;
  max?: number | undefined;
  stock?: boolean | undefined;
  condition?: "Neuf" | "Reconditionné" | undefined;
  promo?: boolean | undefined;
  q?: string | undefined;
  sort?: SortKey | undefined;
};

function relevance(p: Product): number {
  return (p.featured ? 4 : 0) + (p.isBestSeller ? 3 : 0) + (p.isNew ? 2 : 0) + (p.oldPrice ? 1 : 0);
}

export function getProducts(filters: ProductFilters = {}): Product[] {
  let list: Product[] = filters.q ? searchProducts(filters.q, 200) : [...products];

  if (filters.category) list = list.filter((p) => p.categorySlug === filters.category);
  if (filters.sub) list = list.filter((p) => p.subcategorySlug === filters.sub);
  if (filters.brands && filters.brands.length > 0) {
    const set = new Set(filters.brands.map((b) => b.toLowerCase()));
    list = list.filter((p) => set.has(p.brand.toLowerCase()));
  }
  if (typeof filters.min === "number") list = list.filter((p) => p.price >= (filters.min ?? 0));
  if (typeof filters.max === "number") list = list.filter((p) => p.price <= (filters.max ?? Infinity));
  if (filters.stock) list = list.filter((p) => p.stock === "en-stock");
  if (filters.condition) list = list.filter((p) => p.condition === filters.condition);
  if (filters.promo) list = list.filter((p) => Boolean(p.oldPrice));

  switch (filters.sort) {
    case "prix-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "prix-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "nouveautes":
      list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.price - a.price);
      break;
    case "nom":
      list.sort((a, b) => a.name.localeCompare(b.name, "fr"));
      break;
    default:
      if (!filters.q) list.sort((a, b) => relevance(b) - relevance(a));
  }
  return list;
}

export function getAllProducts(): Product[] {
  return products;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelated(product: Product, limit = 8): Product[] {
  const sameSub = products.filter(
    (p) => p.slug !== product.slug && p.subcategorySlug === product.subcategorySlug && p.categorySlug === product.categorySlug,
  );
  const sameCat = products.filter(
    (p) => p.slug !== product.slug && p.categorySlug === product.categorySlug && !sameSub.includes(p),
  );
  const sameBrand = products.filter(
    (p) => p.slug !== product.slug && p.brand === product.brand && p.categorySlug !== product.categorySlug,
  );
  return [...sameSub, ...sameCat, ...sameBrand].slice(0, limit);
}

let fuse: Fuse<Product> | null = null;
function getFuse(): Fuse<Product> {
  if (!fuse) {
    fuse = new Fuse(products, {
      keys: [
        { name: "name", weight: 3 },
        { name: "reference", weight: 2.5 },
        { name: "brand", weight: 2 },
        { name: "subcategory", weight: 1.5 },
        { name: "categoryName", weight: 1.2 },
        { name: "highlights", weight: 0.8 },
        { name: "specs.value", weight: 0.5 },
      ],
      threshold: 0.36,
      ignoreLocation: true,
      minMatchCharLength: 2,
      ignoreDiacritics: true,
    });
  }
  return fuse;
}

function normalize(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

export function searchProducts(query: string, limit = 8): Product[] {
  const q = query.trim();
  if (q.length < 2) return [];
  return getFuse()
    .search(q, { limit })
    .map((r) => r.item);
}

export function searchCategories(query: string): Category[] {
  const q = normalize(query);
  if (q.length < 2) return [];
  return categories.filter(
    (c) => normalize(c.name).includes(q) || c.subcategories.some((s) => normalize(s.name).includes(q)),
  );
}

export type BrandInfo = { name: string; slug: string; count: number; categories: CategorySlug[] };

export function brandSlug(name: string): string {
  return normalize(name).replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function getBrands(filter: { category?: string | undefined; sub?: string | undefined } = {}): BrandInfo[] {
  const map = new Map<string, BrandInfo>();
  for (const p of products) {
    if (filter.category && p.categorySlug !== filter.category) continue;
    if (filter.sub && p.subcategorySlug !== filter.sub) continue;
    const entry = map.get(p.brand) ?? { name: p.brand, slug: brandSlug(p.brand), count: 0, categories: [] };
    entry.count += 1;
    if (!entry.categories.includes(p.categorySlug)) entry.categories.push(p.categorySlug);
    map.set(p.brand, entry);
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "fr"));
}

export function getCategoryCount(slug: string): number {
  return products.filter((p) => p.categorySlug === slug).length;
}

export function getSubcategoryCount(categorySlug: string, subSlug: string): number {
  return products.filter((p) => p.categorySlug === categorySlug && p.subcategorySlug === subSlug).length;
}

export function getPriceBounds(list: Product[] = products): { min: number; max: number } {
  if (list.length === 0) return { min: 0, max: 0 };
  let min = Infinity;
  let max = 0;
  for (const p of list) {
    min = Math.min(min, p.price);
    max = Math.max(max, p.price);
  }
  return { min: Math.floor(min / 10) * 10, max: Math.ceil(max / 10) * 10 };
}

export function getFeatured(limit = 8): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}
export function getBestSellers(limit = 8): Product[] {
  return products.filter((p) => p.isBestSeller).slice(0, limit);
}
export function getNewArrivals(limit = 8): Product[] {
  return products.filter((p) => p.isNew).slice(0, limit);
}
export function getDeals(limit = 8): Product[] {
  return products
    .filter((p) => p.oldPrice)
    .sort((a, b) => (b.oldPrice ?? 0) - b.price - ((a.oldPrice ?? 0) - a.price))
    .slice(0, limit);
}
export function getProductsBySlugs(slugs: string[]): Product[] {
  return slugs.map((s) => getProduct(s)).filter((p): p is Product => Boolean(p));
}

export function getCategoryProducts(slug: string, limit = 4): Product[] {
  return getProducts({ category: slug }).slice(0, limit);
}

export function getCategory(slug: string): Category | undefined {
  return categoryBySlug(slug);
}
