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

export type Category = {
  slug: CategorySlug;
  name: string;
  description: string;
  subcategories: string[];
  icon: string;
};

export const categories: Category[] = [
  {
    slug: "ordinateurs",
    name: "Ordinateurs",
    description: "Des configurations adaptées à chaque usage.",
    subcategories: ["PC de bureau", "PC portables", "Tablettes & iPad"],
    icon: "laptop",
  },
  {
    slug: "imprimantes-scanners",
    name: "Imprimantes & scanners",
    description: "Imprimez, numérisez et gérez vos documents.",
    subcategories: ["Imprimantes", "Scanners", "Fax"],
    icon: "printer",
  },
  {
    slug: "image-son",
    name: "Image & son",
    description: "Écrans, projection et audio pour vos espaces.",
    subcategories: ["TV", "Vidéoprojecteurs", "Casques & écouteurs", "Enceintes", "Appareils photo"],
    icon: "monitor",
  },
  {
    slug: "peripheriques",
    name: "Périphériques",
    description: "Les essentiels pour un poste de travail complet.",
    subcategories: ["Stockage", "Écrans PC", "Souris", "Claviers"],
    icon: "mouse",
  },
  {
    slug: "consommables",
    name: "Consommables imprimantes",
    description: "Toners, cartouches et rubans compatibles avec vos équipements.",
    subcategories: ["Toners", "Cartouches", "Rubans"],
    icon: "box",
  },
  {
    slug: "onduleurs",
    name: "Onduleurs",
    description: "Une alimentation de secours pour vos installations.",
    subcategories: ["Onduleurs"],
    icon: "battery",
  },
  {
    slug: "reseaux",
    name: "Réseaux",
    description: "Les équipements pour connecter vos espaces et vos équipes.",
    subcategories: ["Serveurs", "Vidéosurveillance & domotique", "Téléphonie", "Réseaux & Wi-Fi"],
    icon: "router",
  },
  {
    slug: "logiciels",
    name: "Logiciels",
    description: "Des outils logiciels pour la sécurité et le quotidien professionnel.",
    subcategories: ["Antivirus & sécurité", "Bureautique & utilitaires", "Logiciels de gestion"],
    icon: "shield",
  },
  {
    slug: "point-de-vente",
    name: "Point de vente",
    description: "Le matériel essentiel pour votre comptoir et votre caisse.",
    subcategories: ["Terminaux", "Imprimantes ticket", "Lecteurs & accessoires"],
    icon: "scan",
  },
  {
    slug: "solaire",
    name: "Solaire",
    description: "Équipements de conversion et de stockage solaire.",
    subcategories: ["Onduleurs solaires", "Batteries"],
    icon: "sun",
  },
  {
    slug: "ecrans-interactifs",
    name: "Écrans interactifs",
    description: "Des écrans tactiles conçus pour les espaces de travail partagés.",
    subcategories: ["Écrans interactifs", "Supports & accessoires"],
    icon: "presentation",
  },
  {
    slug: "accessoires-bureautique",
    name: "Accessoires & bureautique",
    description: "Les petits essentiels qui font la différence au bureau.",
    subcategories: ["Câbles & connectique", "Mobilier & classement", "Papeterie", "Accessoires"],
    icon: "briefcase",
  },
];

export function categoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
