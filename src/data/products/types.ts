import type { CategorySlug } from "../categories";

export type StockStatus = "en-stock" | "sur-commande";

export type ProductSpec = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  brand: string;
  reference: string;
  categorySlug: CategorySlug;
  categoryName: string;
  subcategory: string;
  subcategorySlug: string;
  price: number;
  oldPrice?: number;
  condition: "Neuf" | "Reconditionné";
  stock: StockStatus;
  isNew: boolean;
  isBestSeller: boolean;
  highlights: string[];
  specs: ProductSpec[];
  description: string;
  image?: string;
  featured?: boolean;
};

/** What a category data file writes; categoryName and subcategorySlug are derived. */
export type ProductInput = Omit<Product, "categoryName" | "subcategorySlug">;
