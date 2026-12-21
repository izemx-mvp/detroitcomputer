import type { PhotoName } from "@/lib/images";

/** x and y are percentages of the full 16:10 photo, so pins stay on their object at any size. */
export type HeroPin = { slug: string; x: number; y: number; labelAbove?: boolean };

export type HeroScene = {
  id: string;
  tab: string;
  /** Completes "Tout pour équiper votre …" */
  word: string;
  text: string;
  photo: PhotoName;
  alt: string;
  pins: [HeroPin, HeroPin, HeroPin];
};

/** The first scene is the one rendered on load. */
export const heroScenes: HeroScene[] = [
  {
    id: "commerce",
    tab: "Commerce",
    word: "commerce",
    text: "Caisse tactile, lecteur code-barres, imprimante ticket : un comptoir prêt à encaisser, livré partout au Maroc.",
    photo: "b2b-retail",
    alt: "Comptoir de boutique avec caisse tactile, lecteur code-barres et imprimante ticket",
    pins: [
      { slug: "sunmi-t2-mini-pos", x: 55, y: 50 },
      { slug: "zebra-ds2208-scanner", x: 65.5, y: 61 },
      { slug: "epson-tm-t20iii", x: 76, y: 66 },
    ],
  },
  {
    id: "bureau",
    tab: "Bureau",
    word: "bureau",
    text: "Ordinateurs, écrans, impression : des postes complets, choisis avec vous et installés par notre équipe à Tanger.",
    photo: "b2b-office",
    alt: "Bureau en open space avec ordinateurs portables, écrans et imprimante",
    pins: [
      { slug: "lenovo-v15-g4-abp-83cr005rfe", x: 50, y: 65 },
      { slug: "dell-p2425h", x: 68, y: 54 },
      { slug: "hp-laserjet-pro-4303dw-5hh65a", x: 95, y: 62 },
    ],
  },
  {
    id: "ecole",
    tab: "École",
    word: "école",
    text: "Écrans interactifs et ordinateurs pour des classes connectées, avec un seul interlocuteur du devis à l'installation.",
    photo: "b2b-school",
    alt: "Salle de classe avec écran interactif et ordinateurs portables",
    pins: [
      { slug: "samsung-flip-pro-55", x: 69.5, y: 46 },
      { slug: "hp-15-fd1109nk-d82kkea", x: 56, y: 72 },
      { slug: "hp-15-fd2003nk-d3zu6ea", x: 92.5, y: 68 },
    ],
  },
  {
    id: "reseau",
    tab: "Réseau",
    word: "réseau",
    text: "Switchs, vidéosurveillance, onduleurs : une installation propre et protégée, qui tient même pendant les coupures.",
    photo: "b2b-server-room",
    alt: "Baie réseau avec switch, enregistreur et alimentation",
    pins: [
      { slug: "tp-link-tl-sg108", x: 60, y: 49.5 },
      { slug: "hikvision-4ch-nvr", x: 53, y: 62 },
      { slug: "eaton-5e-1600va", x: 61, y: 74, labelAbove: true },
    ],
  },
];
