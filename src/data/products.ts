import { categories, type CategorySlug } from "./categories";

export type Product = {
  slug: string;
  name: string;
  brand: string;
  reference: string;
  categorySlug: CategorySlug;
  categoryName: string;
  subcategory: string;
  price: number;
  condition: "Neuf" | "Reconditionné";
  availability: "to-confirm";
  highlights: string[];
  specs: { label: string; value: string }[];
  description: string;
  image?: string;
  featured?: boolean;
};

type RawProduct = Omit<Product, "categoryName" | "highlights" | "specs" | "description" | "availability">;

const rawProducts: RawProduct[] = [
  // Ordinateurs — supplied references
  { slug: "hp-prostudio-4-g1i-aio-by7e5et", name: "HP ProStudio 4 G1i AIO", brand: "HP", reference: "BY7E5ET", categorySlug: "ordinateurs", subcategory: "PC de bureau", price: 12720, condition: "Neuf", featured: true },
  { slug: "hp-pro-290-g9-d1az9at", name: "HP Pro 290 G9", brand: "HP", reference: "D1AZ9AT", categorySlug: "ordinateurs", subcategory: "PC de bureau", price: 11880, condition: "Neuf" },
  { slug: "lenovo-loq-15irx9-83dv01bkfe", name: "Lenovo LOQ 15IRX9", brand: "Lenovo", reference: "83DV01BKFE", categorySlug: "ordinateurs", subcategory: "PC portables", price: 14390, condition: "Neuf", featured: true },
  { slug: "hp-15-fd2003nk-d3zu6ea", name: "HP 15-fd2003nk", brand: "HP", reference: "D3ZU6EA", categorySlug: "ordinateurs", subcategory: "PC portables", price: 11280, condition: "Neuf" },
  { slug: "samsung-galaxy-tab-a11-sm-x135", name: "Samsung Galaxy Tab A11 8.7\"", brand: "Samsung", reference: "SM-X135GZSAMWD", categorySlug: "ordinateurs", subcategory: "Tablettes & iPad", price: 2200, condition: "Neuf" },
  { slug: "hp-15-fd1109nk-d82kkea", name: "HP 15-fd1109nk", brand: "HP", reference: "D82KKEA", categorySlug: "ordinateurs", subcategory: "PC portables", price: 13520, condition: "Neuf" },
  { slug: "lenovo-loq-17irx10-83jh002qfe", name: "Lenovo LOQ 17IRX10 i7", brand: "Lenovo", reference: "83JH002QFE", categorySlug: "ordinateurs", subcategory: "PC portables", price: 16400, condition: "Neuf" },
  { slug: "hp-proone-440-g9-a54wtet", name: "HP ProOne 440 G9", brand: "HP", reference: "A54WTET", categorySlug: "ordinateurs", subcategory: "PC de bureau", price: 13680, condition: "Neuf" },
  { slug: "lenovo-v15-g4-abp-83cr005rfe", name: "Lenovo V15 G4 ABP Ryzen 7", brand: "Lenovo", reference: "83CR005RFE", categorySlug: "ordinateurs", subcategory: "PC portables", price: 8650, condition: "Neuf" },
  { slug: "hp-elitedesk-800-g3-sff-reconditionne", name: "HP EliteDesk 800 G3 SFF", brand: "HP", reference: "800 G3 SFF", categorySlug: "ordinateurs", subcategory: "PC de bureau", price: 1600, condition: "Reconditionné" },
  // Ordinateurs — catalogue de démonstration à confirmer
  { slug: "dell-optiplex-7010-sff", name: "Dell OptiPlex 7010 SFF", brand: "Dell", reference: "OP7010-SFF", categorySlug: "ordinateurs", subcategory: "PC de bureau", price: 8950, condition: "Neuf" },
  { slug: "lenovo-thinkcentre-neo-50t", name: "Lenovo ThinkCentre neo 50t", brand: "Lenovo", reference: "12JB000MFE", categorySlug: "ordinateurs", subcategory: "PC de bureau", price: 9990, condition: "Neuf" },
  { slug: "dell-inspiron-15-3530", name: "Dell Inspiron 15 3530", brand: "Dell", reference: "I3530-5514BLK", categorySlug: "ordinateurs", subcategory: "PC portables", price: 9240, condition: "Neuf" },
  { slug: "lenovo-tab-m11", name: "Lenovo Tab M11", brand: "Lenovo", reference: "ZADA0280MA", categorySlug: "ordinateurs", subcategory: "Tablettes & iPad", price: 2890, condition: "Neuf" },

  // Imprimantes & scanners — supplied references
  { slug: "hp-laserjet-m111w-7md68a", name: "HP LaserJet M111w", brand: "HP", reference: "7MD68A", categorySlug: "imprimantes-scanners", subcategory: "Imprimantes", price: 1750, condition: "Neuf", featured: true },
  { slug: "canon-lbp6030b-8468b006aa", name: "Canon LBP6030B", brand: "Canon", reference: "8468B006AA", categorySlug: "imprimantes-scanners", subcategory: "Imprimantes", price: 2100, condition: "Neuf" },
  { slug: "hp-laserjet-pro-4303dw-5hh65a", name: "HP LaserJet Pro 4303dw", brand: "HP", reference: "5HH65A", categorySlug: "imprimantes-scanners", subcategory: "Imprimantes", price: 6800, condition: "Neuf", featured: true },
  { slug: "epson-ds-1630-b11b239402", name: "Epson DS-1630", brand: "Epson", reference: "B11B239402", categorySlug: "imprimantes-scanners", subcategory: "Scanners", price: 2740, condition: "Neuf" },
  { slug: "canon-mf3010", name: "Canon i-SENSYS MF3010", brand: "Canon", reference: "MF3010", categorySlug: "imprimantes-scanners", subcategory: "Imprimantes", price: 3000, condition: "Neuf" },
  { slug: "hp-137fnw-4zb84a", name: "HP 137fnw", brand: "HP", reference: "4ZB84A", categorySlug: "imprimantes-scanners", subcategory: "Imprimantes", price: 2950, condition: "Neuf" },
  { slug: "hp-178nw-4zb96a", name: "HP 178nw", brand: "HP", reference: "4ZB96A", categorySlug: "imprimantes-scanners", subcategory: "Imprimantes", price: 4200, condition: "Neuf" },
  { slug: "hp-m182n-7kw54a", name: "HP Color LaserJet Pro M182n", brand: "HP", reference: "7KW54A", categorySlug: "imprimantes-scanners", subcategory: "Imprimantes", price: 4320, condition: "Neuf" },
  // Imprimantes & scanners — catalogue de démonstration à confirmer
  { slug: "canon-pixma-g3410", name: "Canon PIXMA G3410", brand: "Canon", reference: "G3410", categorySlug: "imprimantes-scanners", subcategory: "Imprimantes", price: 2390, condition: "Neuf" },
  { slug: "epson-workforce-es-50", name: "Epson WorkForce ES-50", brand: "Epson", reference: "B11B252401", categorySlug: "imprimantes-scanners", subcategory: "Scanners", price: 1890, condition: "Neuf" },
  { slug: "hp-officejet-pro-9120b", name: "HP OfficeJet Pro 9120b", brand: "HP", reference: "4U555B", categorySlug: "imprimantes-scanners", subcategory: "Imprimantes", price: 3890, condition: "Neuf" },

  // Image & son
  { slug: "samsung-crystal-uhd-55", name: "Samsung Crystal UHD 55\"", brand: "Samsung", reference: "UE55DU7172", categorySlug: "image-son", subcategory: "TV", price: 6290, condition: "Neuf" },
  { slug: "epson-eb-e20", name: "Epson EB-E20", brand: "Epson", reference: "V11H981040", categorySlug: "image-son", subcategory: "Vidéoprojecteurs", price: 6990, condition: "Neuf", featured: true },
  { slug: "logitech-h390", name: "Logitech H390 USB Headset", brand: "Logitech", reference: "981-000406", categorySlug: "image-son", subcategory: "Casques & écouteurs", price: 390, condition: "Neuf" },
  { slug: "jbl-go-4", name: "JBL Go 4", brand: "JBL", reference: "JBLGO4BLU", categorySlug: "image-son", subcategory: "Enceintes", price: 590, condition: "Neuf" },
  { slug: "canon-eos-2000d", name: "Canon EOS 2000D + 18–55 mm", brand: "Canon", reference: "2728C003", categorySlug: "image-son", subcategory: "Appareils photo", price: 5290, condition: "Neuf" },
  { slug: "lg-uhd-4k-50", name: "LG UHD 4K 50\"", brand: "LG", reference: "50UT80006LA", categorySlug: "image-son", subcategory: "TV", price: 5790, condition: "Neuf" },

  // Périphériques
  { slug: "samsung-t7-1tb", name: "Samsung Portable SSD T7 1 To", brand: "Samsung", reference: "MU-PC1T0T/WW", categorySlug: "peripheriques", subcategory: "Stockage", price: 1390, condition: "Neuf" },
  { slug: "dell-p2425h", name: "Dell P2425H 24\"", brand: "Dell", reference: "P2425H", categorySlug: "peripheriques", subcategory: "Écrans PC", price: 2190, condition: "Neuf", featured: true },
  { slug: "logitech-m185", name: "Logitech Wireless Mouse M185", brand: "Logitech", reference: "910-002235", categorySlug: "peripheriques", subcategory: "Souris", price: 139, condition: "Neuf" },
  { slug: "logitech-k120", name: "Logitech Keyboard K120", brand: "Logitech", reference: "920-002522", categorySlug: "peripheriques", subcategory: "Claviers", price: 119, condition: "Neuf" },
  { slug: "kingston-datatraveler-128", name: "Kingston DataTraveler Exodia 128 Go", brand: "Kingston", reference: "DTX/128GB", categorySlug: "peripheriques", subcategory: "Stockage", price: 99, condition: "Neuf" },
  { slug: "hp-series-5-524sf", name: "HP Series 5 524sf 24\"", brand: "HP", reference: "94C19AA", categorySlug: "peripheriques", subcategory: "Écrans PC", price: 1690, condition: "Neuf" },
  { slug: "logitech-mx-master-3s", name: "Logitech MX Master 3S", brand: "Logitech", reference: "910-006559", categorySlug: "peripheriques", subcategory: "Souris", price: 1090, condition: "Neuf" },
  { slug: "logitech-k380s", name: "Logitech Pebble Keys 2 K380s", brand: "Logitech", reference: "920-011848", categorySlug: "peripheriques", subcategory: "Claviers", price: 429, condition: "Neuf" },

  // Consommables imprimantes
  { slug: "hp-142a-toner-w1420a", name: "Toner HP 142A", brand: "HP", reference: "W1420A", categorySlug: "consommables", subcategory: "Toners", price: 690, condition: "Neuf" },
  { slug: "canon-725-toner", name: "Toner Canon 725", brand: "Canon", reference: "3484B002", categorySlug: "consommables", subcategory: "Toners", price: 590, condition: "Neuf" },
  { slug: "hp-305-black-cartridge", name: "Cartouche HP 305 noire", brand: "HP", reference: "3YM61AE", categorySlug: "consommables", subcategory: "Cartouches", price: 169, condition: "Neuf" },
  { slug: "epson-104-black-ink", name: "Encre Epson 104 noire", brand: "Epson", reference: "C13T00P140", categorySlug: "consommables", subcategory: "Cartouches", price: 119, condition: "Neuf" },
  { slug: "epson- ERC-09b-ribbon", name: "Ruban Epson ERC-09B", brand: "Epson", reference: "C43S015354", categorySlug: "consommables", subcategory: "Rubans", price: 79, condition: "Neuf" },

  // Onduleurs
  { slug: "apc-back-ups-650va", name: "APC Back-UPS 650VA", brand: "APC", reference: "BX650LI-GR", categorySlug: "onduleurs", subcategory: "Onduleurs", price: 790, condition: "Neuf" },
  { slug: "eaton-3s-700va", name: "Eaton 3S 700VA", brand: "Eaton", reference: "3S700D", categorySlug: "onduleurs", subcategory: "Onduleurs", price: 890, condition: "Neuf", featured: true },
  { slug: "apc-easy-ups-1200va", name: "APC Easy UPS 1200VA", brand: "APC", reference: "BVX1200LI-GR", categorySlug: "onduleurs", subcategory: "Onduleurs", price: 1390, condition: "Neuf" },
  { slug: "eaton-5e-1600va", name: "Eaton 5E 1600VA", brand: "Eaton", reference: "5E1600IUSB", categorySlug: "onduleurs", subcategory: "Onduleurs", price: 1790, condition: "Neuf" },
  { slug: "riello-vision-800va", name: "Riello Vision 800VA", brand: "Riello", reference: "VST 800", categorySlug: "onduleurs", subcategory: "Onduleurs", price: 1690, condition: "Neuf" },

  // Réseaux
  { slug: "tp-link-archer-ax23", name: "TP-Link Archer AX23 Wi-Fi 6", brand: "TP-Link", reference: "ARCHER AX23", categorySlug: "reseaux", subcategory: "Réseaux & Wi-Fi", price: 790, condition: "Neuf" },
  { slug: "tp-link-tl-sg108", name: "TP-Link TL-SG108 8 ports", brand: "TP-Link", reference: "TL-SG108", categorySlug: "reseaux", subcategory: "Réseaux & Wi-Fi", price: 299, condition: "Neuf" },
  { slug: "ubiquiti-unifi-u6-plus", name: "Ubiquiti UniFi U6+", brand: "Ubiquiti", reference: "U6+", categorySlug: "reseaux", subcategory: "Réseaux & Wi-Fi", price: 1490, condition: "Neuf", featured: true },
  { slug: "dell-poweredge-t150", name: "Dell PowerEdge T150", brand: "Dell", reference: "PE-T150", categorySlug: "reseaux", subcategory: "Serveurs", price: 14990, condition: "Neuf" },
  { slug: "hikvision-4ch-nvr", name: "Hikvision NVR 4 voies", brand: "Hikvision", reference: "DS-7604NI-K1", categorySlug: "reseaux", subcategory: "Vidéosurveillance & domotique", price: 1290, condition: "Neuf" },
  { slug: "yealink-t31p", name: "Yealink SIP-T31P", brand: "Yealink", reference: "SIP-T31P", categorySlug: "reseaux", subcategory: "Téléphonie", price: 549, condition: "Neuf" },
  { slug: "tp-link-deco-x20-2-pack", name: "TP-Link Deco X20 (pack de 2)", brand: "TP-Link", reference: "DECO X20 2-PACK", categorySlug: "reseaux", subcategory: "Réseaux & Wi-Fi", price: 1590, condition: "Neuf" },

  // Logiciels
  { slug: "kaspersky-standard-1-device", name: "Kaspersky Standard · 1 appareil", brand: "Kaspersky", reference: "STD-1D-12M", categorySlug: "logiciels", subcategory: "Antivirus & sécurité", price: 249, condition: "Neuf" },
  { slug: "kaspersky-plus-3-devices", name: "Kaspersky Plus · 3 appareils", brand: "Kaspersky", reference: "PLUS-3D-12M", categorySlug: "logiciels", subcategory: "Antivirus & sécurité", price: 499, condition: "Neuf", featured: true },
  { slug: "microsoft-office-home-2024", name: "Microsoft Office Home 2024", brand: "Microsoft", reference: "EP2-06799", categorySlug: "logiciels", subcategory: "Bureautique & utilitaires", price: 1290, condition: "Neuf" },
  { slug: "microsoft-365-business-standard", name: "Microsoft 365 Business Standard", brand: "Microsoft", reference: "M365-BS-12M", categorySlug: "logiciels", subcategory: "Bureautique & utilitaires", price: 1390, condition: "Neuf" },
  { slug: "sage-50c-gestion", name: "Sage 50cloud Gestion", brand: "Sage", reference: "SAGE-50C", categorySlug: "logiciels", subcategory: "Logiciels de gestion", price: 2490, condition: "Neuf" },

  // Point de vente
  { slug: "sunmi-v2s-pos", name: "SUNMI V2s terminal mobile", brand: "SUNMI", reference: "V2S", categorySlug: "point-de-vente", subcategory: "Terminaux", price: 3390, condition: "Neuf" },
  { slug: "zebra-ds2208-scanner", name: "Zebra DS2208 lecteur code-barres", brand: "Zebra", reference: "DS2208-SR7U2100SGW", categorySlug: "point-de-vente", subcategory: "Lecteurs & accessoires", price: 990, condition: "Neuf", featured: true },
  { slug: "epson-tm-t20iii", name: "Epson TM-T20III", brand: "Epson", reference: "C31CH51012", categorySlug: "point-de-vente", subcategory: "Imprimantes ticket", price: 1790, condition: "Neuf" },
  { slug: "honeywell-voyager-1250g", name: "Honeywell Voyager 1250g", brand: "Honeywell", reference: "1250G-2USB-1", categorySlug: "point-de-vente", subcategory: "Lecteurs & accessoires", price: 849, condition: "Neuf" },
  { slug: "sunmi-t2-mini-pos", name: "SUNMI T2 Mini caisse tactile", brand: "SUNMI", reference: "T2 MINI", categorySlug: "point-de-vente", subcategory: "Terminaux", price: 6890, condition: "Neuf" },

  // Solaire
  { slug: "must-pv18-3024-vpm", name: "MUST PV18-3024 VPM", brand: "MUST", reference: "PV18-3024 VPM", categorySlug: "solaire", subcategory: "Onduleurs solaires", price: 5290, condition: "Neuf" },
  { slug: "growatt-spf-3500-es", name: "Growatt SPF 3500 ES", brand: "Growatt", reference: "SPF 3500 ES", categorySlug: "solaire", subcategory: "Onduleurs solaires", price: 7490, condition: "Neuf", featured: true },
  { slug: "pylontech-us2000c", name: "Pylontech US2000C 2,4 kWh", brand: "Pylontech", reference: "US2000C", categorySlug: "solaire", subcategory: "Batteries", price: 9890, condition: "Neuf" },
  { slug: "felicity-12v-200ah", name: "Felicity Solar 12 V 200 Ah", brand: "Felicity Solar", reference: "FLA 12-200", categorySlug: "solaire", subcategory: "Batteries", price: 2390, condition: "Neuf" },

  // Écrans interactifs
  { slug: "samsung-flip-pro-55", name: "Samsung Flip Pro 55\"", brand: "Samsung", reference: "WM55B", categorySlug: "ecrans-interactifs", subcategory: "Écrans interactifs", price: 18900, condition: "Neuf" },
  { slug: "dahua-deep-hub-65", name: "Dahua DeepHub 65\"", brand: "Dahua", reference: "DHI-LPH65-MC480-U", categorySlug: "ecrans-interactifs", subcategory: "Écrans interactifs", price: 22900, condition: "Neuf", featured: true },
  { slug: "support-mobile-ecran-interactif", name: "Support mobile pour écran interactif", brand: "Dahua", reference: "DHI-PKC-MS0B", categorySlug: "ecrans-interactifs", subcategory: "Supports & accessoires", price: 1890, condition: "Neuf" },
  { slug: "support-mural-universel-86", name: "Support mural universel 86\"", brand: "Peerless-AV", reference: "ST650P", categorySlug: "ecrans-interactifs", subcategory: "Supports & accessoires", price: 1290, condition: "Neuf" },

  // Accessoires & bureautique
  { slug: "anker-usb-c-hub-8in1", name: "Anker USB-C Hub 8-en-1", brand: "Anker", reference: "A8383", categorySlug: "accessoires-bureautique", subcategory: "Câbles & connectique", price: 790, condition: "Neuf" },
  { slug: "belkin-usb-c-cable-2m", name: "Belkin câble USB-C 2 m", brand: "Belkin", reference: "CAB003BT2MBK", categorySlug: "accessoires-bureautique", subcategory: "Câbles & connectique", price: 159, condition: "Neuf" },
  { slug: "fellowes-lx45-shredder", name: "Fellowes LX45 destructeur", brand: "Fellowes", reference: "LX45", categorySlug: "accessoires-bureautique", subcategory: "Mobilier & classement", price: 1190, condition: "Neuf" },
  { slug: "canon-pixma-ts3450", name: "Canon PIXMA TS3450", brand: "Canon", reference: "TS3450", categorySlug: "accessoires-bureautique", subcategory: "Accessoires", price: 790, condition: "Neuf" },
  { slug: "logitech-c920s", name: "Logitech C920s HD Pro Webcam", brand: "Logitech", reference: "960-001252", categorySlug: "accessoires-bureautique", subcategory: "Accessoires", price: 890, condition: "Neuf", featured: true },
  { slug: "rhino-a4-paper-ream", name: "Papier A4 80 g · rame", brand: "Navigator", reference: "A4-80G-RAME", categorySlug: "accessoires-bureautique", subcategory: "Papeterie", price: 59, condition: "Neuf" },
];

const specProfiles: Record<string, { label: string; values: string[] }[]> = {
  ordinateurs: [
    { label: "Usage", values: ["Bureautique", "Polyvalent", "Création & performance"] },
    { label: "Format", values: ["PC de bureau", "PC portable", "Tablette"] },
  ],
  "imprimantes-scanners": [
    { label: "Fonctions", values: ["Impression", "Impression & copie", "Numérisation"] },
    { label: "Technologie", values: ["Laser monochrome", "Jet d'encre couleur", "Multifonction"] },
  ],
  "image-son": [
    { label: "Univers", values: ["Image", "Projection", "Audio"] },
    { label: "Usage", values: ["Professionnel & quotidien", "Bureau & présentation", "Maison & bureau"] },
  ],
  peripheriques: [
    { label: "Famille", values: ["Stockage", "Affichage", "Saisie"] },
    { label: "Usage", values: ["Poste de travail", "Bureau", "Mobilité"] },
  ],
  consommables: [
    { label: "Famille", values: ["Toner", "Cartouche", "Ruban"] },
    { label: "Compatibilité", values: ["Vérification selon l'imprimante", "Référence fabricant"] },
  ],
  onduleurs: [
    { label: "Protection", values: ["Alimentation de secours", "Protection des équipements"] },
    { label: "Dimensionnement", values: ["À confirmer selon la charge", "Conseil selon votre installation"] },
  ],
  reseaux: [
    { label: "Famille", values: ["Réseau & Wi-Fi", "Serveur", "Téléphonie & sécurité"] },
    { label: "Usage", values: ["Connectivité", "Infrastructure", "Équipement professionnel"] },
  ],
  logiciels: [
    { label: "Famille", values: ["Sécurité", "Bureautique", "Gestion"] },
    { label: "Licence", values: ["Durée et nombre d'appareils selon la référence", "Activation selon la licence"] },
  ],
  "point-de-vente": [
    { label: "Famille", values: ["Terminal de caisse", "Impression ticket", "Lecture code-barres"] },
    { label: "Usage", values: ["Point de vente", "Comptoir professionnel"] },
  ],
  solaire: [
    { label: "Famille", values: ["Onduleur solaire", "Batterie"] },
    { label: "Installation", values: ["Dimensionnement à confirmer", "Compatibilité à vérifier selon le système"] },
  ],
  "ecrans-interactifs": [
    { label: "Famille", values: ["Écran tactile collaboratif", "Support d'écran"] },
    { label: "Installation", values: ["Format à choisir selon l'espace", "Compatibilité selon le modèle"] },
  ],
  "accessoires-bureautique": [
    { label: "Famille", values: ["Accessoire de bureau", "Connectique", "Fourniture"] },
    { label: "Usage", values: ["Bureau & mobilité", "Poste de travail"] },
  ],
};

export const products: Product[] = rawProducts.map((raw, index) => {
  const category = categories.find((item) => item.slug === raw.categorySlug);
  const profiles = specProfiles[raw.categorySlug] ?? [];
  const selectedProfiles = profiles.slice(0, 2).map((profile) => ({
    label: profile.label,
    value: profile.values[index % profile.values.length] ?? "À confirmer",
  }));
  const highlights = [
    `${raw.brand} · ${raw.reference}`,
    raw.condition === "Neuf" ? "État neuf" : "Reconditionné",
    "Disponibilité à confirmer",
  ];
  return {
    ...raw,
    categoryName: category?.name ?? "Catalogue",
    availability: "to-confirm",
    highlights,
    specs: [
      { label: "Marque", value: raw.brand },
      ...selectedProfiles,
      { label: "Référence", value: raw.reference },
      { label: "Disponibilité", value: "À confirmer auprès de l'équipe" },
    ],
    description: `${raw.name} : une référence ${raw.categoryName?.toLowerCase?.() ?? "informatique"} à choisir selon votre usage. Contactez l'équipe Detroit Computer pour vérifier la disponibilité et obtenir un conseil adapté.`,
  };
});
