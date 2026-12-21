// Sample catalogue: replace with real WooCommerce data
import { categories } from "../categories";
import { accessoiresBureautique } from "./accessoires-bureautique";
import { consommables } from "./consommables";
import { ecransInteractifs } from "./ecrans-interactifs";
import { imageSon } from "./image-son";
import { imprimantesScanners } from "./imprimantes-scanners";
import { logiciels } from "./logiciels";
import { onduleurs } from "./onduleurs";
import { ordinateurs } from "./ordinateurs";
import { peripheriques } from "./peripheriques";
import { pointDeVente } from "./point-de-vente";
import { reseaux } from "./reseaux";
import { solaire } from "./solaire";
import type { Product, ProductInput } from "./types";

export type { Product, ProductInput, ProductSpec, StockStatus } from "./types";

const inputs: ProductInput[] = [
  ...ordinateurs,
  ...imprimantesScanners,
  ...imageSon,
  ...peripheriques,
  ...consommables,
  ...onduleurs,
  ...reseaux,
  ...logiciels,
  ...pointDeVente,
  ...solaire,
  ...ecransInteractifs,
  ...accessoiresBureautique,
];

export const products: Product[] = inputs.map((input) => {
  const category = categories.find((item) => item.slug === input.categorySlug);
  const sub = category?.subcategories.find((item) => item.name === input.subcategory);
  return {
    ...input,
    categoryName: category?.name ?? "Catalogue",
    subcategorySlug: sub?.slug ?? category?.subcategories[0]?.slug ?? "",
  };
});
