export type CategorySlug =
  | "ordinateurs"
  | "imprimantes-scanners"
  | "image-son"
  | "peripheriques"
  | "consommables"
  | "onduleurs"
  | "reseaux"
  | "logiciels"
  | "point-de-vente"
  | "solaire"
  | "ecrans-interactifs"
  | "accessoires-bureautique";

export type Subcategory = {
  slug: string;
  name: string;
};

export type Category = {
  slug: CategorySlug;
  name: string;
  description: string;
  subcategories: Subcategory[];
  icon: string;
};

export const categories: Category[] = [
  {
    slug: "ordinateurs",
    name: "Ordinateurs",
    description: "Des configurations adaptées à chaque usage.",
    subcategories: [
      { slug: "pc-de-bureau", name: "PC de bureau" },
      { slug: "pc-portables", name: "PC portables" },
      { slug: "tablettes-ipad", name: "Tablettes & iPad" },
    ],
    icon: "laptop",
  },
  {
    slug: "imprimantes-scanners",
    name: "Imprimantes & scanners",
    description: "Imprimez, numérisez et gérez vos documents.",
    subcategories: [
      { slug: "imprimantes", name: "Imprimantes" },
      { slug: "scanners", name: "Scanners" },
      { slug: "fax", name: "Fax" },
    ],
    icon: "printer",
  },
  {
    slug: "image-son",
    name: "Image & son",
    description: "Écrans, projection et audio pour vos espaces.",
    subcategories: [
      { slug: "tv", name: "TV" },
      { slug: "videoprojecteurs", name: "Vidéoprojecteurs" },
      { slug: "casques-ecouteurs", name: "Casques & écouteurs" },
      { slug: "enceintes", name: "Enceintes" },
      { slug: "appareils-photo", name: "Appareils photo" },
    ],
    icon: "monitor",
  },
  {
    slug: "peripheriques",
    name: "Périphériques",
    description: "Les essentiels pour un poste de travail complet.",
    subcategories: [
      { slug: "stockage", name: "Stockage" },
      { slug: "ecrans-pc", name: "Écrans PC" },
      { slug: "souris", name: "Souris" },
      { slug: "claviers", name: "Claviers" },
    ],
    icon: "mouse",
  },
  {
    slug: "consommables",
    name: "Consommables imprimantes",
    description: "Toners, cartouches et rubans compatibles avec vos équipements.",
    subcategories: [
      { slug: "toners", name: "Toners" },
      { slug: "cartouches", name: "Cartouches" },
      { slug: "rubans", name: "Rubans" },
    ],
    icon: "box",
  },
  {
    slug: "onduleurs",
    name: "Onduleurs",
    description: "Une alimentation de secours pour vos installations.",
    subcategories: [{ slug: "onduleurs", name: "Onduleurs" }],
    icon: "battery",
  },
  {
    slug: "reseaux",
    name: "Réseaux",
    description: "Les équipements pour connecter vos espaces et vos équipes.",
    subcategories: [
      { slug: "serveurs", name: "Serveurs" },
      { slug: "videosurveillance-domotique", name: "Vidéosurveillance & domotique" },
      { slug: "telephonie", name: "Téléphonie" },
      { slug: "reseaux-wifi", name: "Réseaux & Wi-Fi" },
    ],
    icon: "router",
  },
  {
    slug: "logiciels",
    name: "Logiciels",
    description: "Des outils logiciels pour la sécurité et le quotidien professionnel.",
    subcategories: [
      { slug: "antivirus-securite", name: "Antivirus & sécurité" },
      { slug: "bureautique-utilitaires", name: "Bureautique & utilitaires" },
      { slug: "logiciels-de-gestion", name: "Logiciels de gestion" },
    ],
    icon: "shield",
  },
  {
    slug: "point-de-vente",
    name: "Point de vente",
    description: "Le matériel essentiel pour votre comptoir et votre caisse.",
    subcategories: [
      { slug: "terminaux", name: "Terminaux" },
      { slug: "imprimantes-ticket", name: "Imprimantes ticket" },
      { slug: "lecteurs-accessoires", name: "Lecteurs & accessoires" },
    ],
    icon: "scan",
  },
  {
    slug: "solaire",
    name: "Solaire",
    description: "Équipements de conversion et de stockage solaire.",
    subcategories: [
      { slug: "onduleurs-solaires", name: "Onduleurs solaires" },
      { slug: "batteries", name: "Batteries" },
    ],
    icon: "sun",
  },
  {
    slug: "ecrans-interactifs",
    name: "Écrans interactifs",
    description: "Des écrans tactiles conçus pour les espaces de travail partagés.",
    subcategories: [
      { slug: "ecrans-interactifs", name: "Écrans interactifs" },
      { slug: "supports-accessoires", name: "Supports & accessoires" },
    ],
    icon: "presentation",
  },
  {
    slug: "accessoires-bureautique",
    name: "Accessoires & bureautique",
    description: "Les petits essentiels qui font la différence au bureau.",
    subcategories: [
      { slug: "cables-connectique", name: "Câbles & connectique" },
      { slug: "mobilier-classement", name: "Mobilier & classement" },
      { slug: "papeterie", name: "Papeterie" },
      { slug: "accessoires", name: "Accessoires" },
    ],
    icon: "briefcase",
  },
];

export function categoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function subcategoryBySlug(category: Category, slug: string): Subcategory | undefined {
  return category.subcategories.find((sub) => sub.slug === slug);
}
