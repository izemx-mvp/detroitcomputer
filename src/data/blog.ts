import type { PhotoName } from "@/lib/images";
import type { CategorySlug } from "./categories";

export type BlogTopicSlug = "guides-achat" | "entreprises" | "entretien";

export const blogTopics: { slug: BlogTopicSlug; name: string }[] = [
  { slug: "guides-achat", name: "Guides d'achat" },
  { slug: "entreprises", name: "Entreprises & commerces" },
  { slug: "entretien", name: "Entretien & dépannage" },
];

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "callout"; title: string; text: string };

export type BlogSection = { id: string; title: string; blocks: BlogBlock[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  topic: BlogTopicSlug;
  /** ISO date, YYYY-MM-DD. */
  publishedAt: string;
  /** A photo from src/assets/images, always displayed in a 4:3 frame. */
  cover: { photo: PhotoName } | { category: CategorySlug };
  coverAlt: string;
  intro: string;
  sections: BlogSection[];
  /** Product slugs shown under the article. */
  products: string[];
  /** Catalogue category linked from the article sidebar. */
  category: CategorySlug;
};

/** To add an article, add an entry here: the list, the page and the links follow. */
export const blogPosts: BlogPost[] = [
  {
    slug: "choisir-ordinateur-professionnel",
    title: "PC portable, tour ou tout-en-un : lequel choisir pour travailler ?",
    excerpt: "Mobilité, évolutivité, encombrement : les questions à se poser avant d'équiper un poste, et la configuration à viser selon l'usage.",
    topic: "guides-achat",
    publishedAt: "2026-12-15",
    cover: { category: "ordinateurs" },
    coverAlt: "Ordinateur portable et tablette posés sur un fond clair",
    intro:
      "Le bon ordinateur n'est pas le plus puissant du rayon, c'est celui qui correspond à la façon dont vous travaillez. Avant de comparer des processeurs, commencez par le format : c'est le choix qu'on ne peut plus changer après l'achat.",
    sections: [
      {
        id: "format",
        title: "Commencer par le format",
        blocks: [
          {
            type: "table",
            head: ["Format", "Idéal pour", "À savoir"],
            rows: [
              ["PC portable", "Commerciaux, étudiants, télétravail", "Moins évolutif, mais prêt à partir partout"],
              ["Tour", "Comptabilité, création, postes fixes", "Se répare et s'agrandit facilement"],
              ["Tout-en-un", "Accueil, cabinet, petit bureau", "Peu de câbles, mais écran et PC sont liés"],
            ],
          },
          {
            type: "p",
            text: "Si le poste ne quitte jamais le bureau, une tour offre en général plus de puissance pour le même budget. Si l'ordinateur doit sortir ne serait-ce qu'une fois par semaine, le portable s'impose, avec un écran externe pour le confort au bureau.",
          },
        ],
      },
      {
        id: "configuration",
        title: "La configuration à viser",
        blocks: [
          {
            type: "list",
            items: [
              "Bureautique, e-mails et navigation : processeur d'entrée ou de milieu de gamme, 8 Go de mémoire au minimum, 16 Go pour être tranquille.",
              "Comptabilité, gestion et nombreux onglets ouverts : 16 Go de mémoire et un SSD de 512 Go.",
              "Montage, 3D ou jeu : carte graphique dédiée, 16 à 32 Go de mémoire et un bon refroidissement.",
            ],
          },
          {
            type: "callout",
            title: "Le composant à ne pas négliger",
            text: "Un SSD change plus la vie au quotidien qu'un processeur un cran au-dessus. Démarrage, ouverture des logiciels, mises à jour : tout devient plus rapide.",
          },
        ],
      },
      {
        id: "avant-achat",
        title: "Trois vérifications avant d'acheter",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Les ports : comptez vos écrans, clés USB et câbles réseau. Un hub USB-C peut compléter un portable léger.",
              "Le système : Windows Pro est utile pour rejoindre un domaine d'entreprise et chiffrer le disque avec BitLocker.",
              "Le clavier : vérifiez la disposition AZERTY, surtout sur les modèles importés.",
            ],
          },
        ],
      },
    ],
    products: ["hp-prostudio-4-g1i-aio-by7e5et", "hp-pro-290-g9-d1az9at", "hp-15-fd1109nk-d82kkea", "lenovo-v15-g4-abp-83cr005rfe"],
    category: "ordinateurs",
  },
  {
    slug: "imprimante-laser-ou-jet-encre",
    title: "Imprimante laser ou jet d'encre : comment trancher",
    excerpt: "Le prix d'achat compte moins que celui de la page imprimée. Voici comment comparer les deux technologies selon votre volume.",
    topic: "guides-achat",
    publishedAt: "2026-12-08",
    cover: { category: "imprimantes-scanners" },
    coverAlt: "Imprimante multifonction et scanner de documents",
    intro:
      "Une imprimante bon marché peut coûter cher si ses cartouches se vident en quelques semaines. Pour choisir, partez de deux chiffres : le nombre de pages imprimées par mois et la part de couleur.",
    sections: [
      {
        id: "comparatif",
        title: "Les deux technologies en bref",
        blocks: [
          {
            type: "table",
            head: ["Critère", "Laser", "Jet d'encre à réservoirs"],
            rows: [
              ["Point fort", "Texte net et rapide", "Couleur économique"],
              ["Usage irrégulier", "Le toner ne sèche pas", "Imprimer régulièrement pour éviter les buses bouchées"],
              ["Photos", "Correct pour un graphique", "Meilleur rendu sur papier adapté"],
              ["Idéal pour", "Factures, contrats, courriers", "Supports illustrés, école, maison"],
            ],
          },
        ],
      },
      {
        id: "cout-page",
        title: "Calculer le coût par page",
        blocks: [
          {
            type: "p",
            text: "Divisez le prix du consommable par son rendement annoncé en pages. Le rendement figure sur la fiche du toner ou de la cartouche. Il est mesuré avec une page peu remplie : si vos documents sont denses, attendez-vous à moins.",
          },
          {
            type: "callout",
            title: "Exemple",
            text: "Un toner à 600 DH donné pour 1 500 pages revient à 0,40 DH la page. Une cartouche à 150 DH donnée pour 120 pages revient à 1,25 DH, soit trois fois plus.",
          },
        ],
      },
      {
        id: "fonctions",
        title: "Les fonctions qui font gagner du temps",
        blocks: [
          {
            type: "list",
            items: [
              "Le recto verso automatique, pour économiser le papier.",
              "Le chargeur de documents, indispensable dès que vous numérisez des dossiers de plusieurs pages.",
              "Le réseau (Wi-Fi ou Ethernet), pour partager une seule imprimante entre plusieurs postes.",
            ],
          },
          { type: "p", text: "Avant de commander, vérifiez aussi la référence exacte du consommable : deux imprimantes d'apparence identique peuvent utiliser des toners différents." },
        ],
      },
    ],
    products: ["hp-laserjet-m111w-7md68a", "canon-mf3010", "hp-laserjet-pro-4303dw-5hh65a", "canon-pixma-g3410"],
    category: "imprimantes-scanners",
  },
  {
    slug: "bien-dimensionner-son-onduleur",
    title: "Bien dimensionner son onduleur en quatre étapes",
    excerpt: "VA, watts, autonomie : la méthode simple pour choisir un onduleur adapté à vos équipements, avec un exemple chiffré.",
    topic: "guides-achat",
    publishedAt: "2026-12-01",
    cover: { category: "onduleurs" },
    coverAlt: "Onduleur au format tour",
    intro:
      "Une coupure d'une seconde suffit pour perdre un document ou interrompre une vente. L'onduleur prend le relais, à condition d'être assez puissant pour tout ce qui y est branché.",
    sections: [
      {
        id: "va-watts",
        title: "VA et watts, la différence",
        blocks: [
          {
            type: "p",
            text: "Les volt-ampères (VA) donnent leur nom aux modèles, mais ce sont les watts (W) qui indiquent la puissance que vos appareils peuvent réellement consommer. Un modèle de 650 VA ne fournit pas 650 W : sa fiche technique indique la valeur en watts, toujours plus basse. C'est elle qu'il faut comparer.",
          },
        ],
      },
      {
        id: "methode",
        title: "La méthode",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Listez les appareils à garder allumés : PC, écran, box, caisse.",
              "Additionnez leur consommation en watts, indiquée sur l'étiquette ou le bloc d'alimentation.",
              "Ajoutez 25 à 30 % de marge.",
              "Choisissez un modèle dont la puissance en watts dépasse ce total.",
            ],
          },
          {
            type: "callout",
            title: "Exemple",
            text: "Un PC de bureau (200 W), un écran (30 W) et une box (15 W) font 245 W. Avec 30 % de marge, visez au moins 320 W.",
          },
        ],
      },
      {
        id: "a-eviter",
        title: "Ce qu'il ne faut pas brancher",
        blocks: [
          {
            type: "p",
            text: "Évitez les imprimantes laser, radiateurs, bouilloires et climatiseurs : leurs appels de courant peuvent mettre l'onduleur en surcharge. Branchez-les sur une prise murale, ou sur une prise parafoudre non secourue si le modèle en propose et que sa limite le permet.",
          },
          {
            type: "p",
            text: "Pensez enfin à la batterie. Elle s'use avec le temps et la chaleur : testez l'onduleur régulièrement et remplacez-la dès que l'autonomie chute.",
          },
        ],
      },
    ],
    products: ["apc-back-ups-650va", "eaton-3s-700va", "apc-easy-ups-1200va", "eaton-5e-1600va"],
    category: "onduleurs",
  },
  {
    slug: "ameliorer-wifi-bureau",
    title: "Wi-Fi lent au bureau : les solutions qui marchent vraiment",
    excerpt: "Emplacement, points d'accès, câblage : par où commencer pour retrouver une connexion stable dans toutes les pièces.",
    topic: "entreprises",
    publishedAt: "2026-11-24",
    cover: { category: "reseaux" },
    coverAlt: "Routeur, switch et point d'accès Wi-Fi",
    intro:
      "Quand la connexion ralentit, on accuse souvent l'opérateur. Pourtant, le problème vient fréquemment du réseau intérieur : un routeur mal placé, trop d'appareils ou une seule borne pour tout un étage.",
    sections: [
      {
        id: "diagnostic",
        title: "Trouver d'où vient le problème",
        blocks: [
          {
            type: "p",
            text: "Faites un test de débit avec un ordinateur branché en câble sur le routeur, puis le même test en Wi-Fi à votre bureau. Si le câble est rapide et le Wi-Fi lent, votre abonnement n'est pas en cause.",
          },
        ],
      },
      {
        id: "gestes-simples",
        title: "Les gestes gratuits à essayer d'abord",
        blocks: [
          {
            type: "list",
            items: [
              "Placer le routeur en hauteur et au centre, loin des armoires métalliques.",
              "Utiliser la bande 5 GHz près du routeur et la bande 2,4 GHz pour les pièces éloignées.",
              "Brancher en câble tout ce qui ne bouge pas : PC fixes, imprimantes, caméras.",
              "Mettre à jour le routeur depuis son interface d'administration.",
            ],
          },
        ],
      },
      {
        id: "equipement",
        title: "Choisir le bon équipement",
        blocks: [
          {
            type: "table",
            head: ["Situation", "Solution"],
            rows: [
              ["Petit bureau, une seule zone", "Un routeur Wi-Fi 6"],
              ["Appartement ou local sur deux niveaux", "Un système mesh"],
              ["Plusieurs salles et de nombreux utilisateurs", "Des points d'accès reliés en câble à un switch"],
            ],
          },
          {
            type: "callout",
            title: "Pensez aux visiteurs",
            text: "Créez un réseau invité séparé. Vos clients se connectent sans accéder à vos postes, à vos imprimantes ni à vos fichiers partagés.",
          },
        ],
      },
    ],
    products: ["tp-link-archer-ax23", "tp-link-deco-x20-2-pack", "ubiquiti-unifi-u6-plus", "tp-link-tl-sg108"],
    category: "reseaux",
  },
  {
    slug: "equiper-point-de-vente",
    title: "Ouvrir un commerce : le matériel d'encaissement à prévoir",
    excerpt: "Terminal, imprimante ticket, lecteur code-barres, onduleur : la liste utile pour démarrer sans oublier l'essentiel.",
    topic: "entreprises",
    publishedAt: "2026-11-17",
    cover: { photo: "b2b-retail" },
    coverAlt: "Comptoir de boutique avec caisse tactile, lecteur et imprimante ticket",
    intro:
      "Un comptoir bien équipé, c'est une file qui avance et un stock à jour. Voici les équipements à prévoir, du plus indispensable au plus confortable.",
    sections: [
      {
        id: "essentiel",
        title: "L'essentiel",
        blocks: [
          {
            type: "list",
            items: [
              "Un terminal de caisse : tactile et fixe au comptoir, ou portable pour encaisser en salle ou en livraison.",
              "Une imprimante ticket thermique : elle fonctionne sans encre, avec des rouleaux de papier thermique.",
              "Un lecteur code-barres : filaire pour un comptoir fixe, 2D si vous devez aussi lire des QR codes.",
            ],
          },
        ],
      },
      {
        id: "compatibilite",
        title: "Vérifier la compatibilité avant tout",
        blocks: [
          {
            type: "p",
            text: "Choisissez d'abord votre logiciel de caisse, puis le matériel. Demandez à l'éditeur quels systèmes (Windows ou Android) et quels modèles d'imprimantes il prend en charge. C'est la première cause de retour, et la plus simple à éviter.",
          },
        ],
      },
      {
        id: "continuite",
        title: "Continuer à vendre en cas de coupure",
        blocks: [
          {
            type: "p",
            text: "Un petit onduleur garde la caisse et la box allumées pendant une microcoupure, et laisse le temps de terminer la vente en cours. Prévoyez aussi un rouleau de tickets d'avance et une sauvegarde quotidienne de vos ventes.",
          },
          {
            type: "callout",
            title: "Obligations fiscales",
            text: "Les règles sur la facturation et les logiciels de caisse évoluent. Validez votre installation avec votre comptable avant l'ouverture.",
          },
        ],
      },
    ],
    products: ["sunmi-t2-mini-pos", "sunmi-v2s-pos", "epson-tm-t20iii", "zebra-ds2208-scanner"],
    category: "point-de-vente",
  },
  {
    slug: "entretenir-son-ordinateur",
    title: "Entretenir son ordinateur : la routine qui évite les pannes",
    excerpt: "Poussière, mises à jour, sauvegardes : quelques minutes par mois pour garder un PC rapide et vos fichiers à l'abri.",
    topic: "entretien",
    publishedAt: "2026-11-10",
    cover: { photo: "services-support" },
    coverAlt: "Ordinateur portable ouvert sur le plan de travail d'un atelier",
    intro:
      "Un ordinateur qui chauffe, ralentit ou s'éteint tout seul prévient souvent avant de tomber en panne. Une routine simple permet d'agir à temps.",
    sections: [
      {
        id: "chaque-mois",
        title: "Chaque mois",
        blocks: [
          {
            type: "list",
            items: [
              "Installer les mises à jour de Windows et du navigateur, puis redémarrer.",
              "Désinstaller les logiciels inutilisés et limiter ceux qui se lancent au démarrage.",
              "Garder une part du SSD libre, 15 à 20 % par exemple.",
              "Vérifier que la dernière sauvegarde s'ouvre correctement.",
            ],
          },
        ],
      },
      {
        id: "nettoyage",
        title: "Nettoyer sans abîmer",
        blocks: [
          {
            type: "p",
            text: "Éteignez l'appareil, débranchez-le, puis dépoussiérez les grilles d'aération avec de l'air sec par petites impulsions. Pour l'écran, utilisez un chiffon microfibre à peine humide, jamais un nettoyant ménager pulvérisé directement.",
          },
          {
            type: "callout",
            title: "Batterie gonflée : on arrête tout",
            text: "Si le châssis se déforme ou si le pavé tactile se soulève, éteignez l'ordinateur, ne le rechargez plus et n'essayez pas de retirer ou de percer la batterie. Confiez-le à un atelier.",
          },
        ],
      },
      {
        id: "sauvegarde",
        title: "Sauvegarder avec la règle 3-2-1",
        blocks: [
          {
            type: "p",
            text: "Gardez trois copies de vos fichiers importants, sur deux supports différents, dont une hors de vos locaux. Par exemple : le PC, un SSD externe et un espace en ligne. Débranchez le disque externe après la copie, pour le protéger d'un virus ou d'une surtension.",
          },
        ],
      },
      {
        id: "atelier",
        title: "Quand passer à l'atelier",
        blocks: [
          {
            type: "p",
            text: "Bruits anormaux, écrans bleus répétés, arrêts soudains ou fichiers qui disparaissent : sauvegardez ce qui peut l'être et faites faire un diagnostic avant de continuer à utiliser la machine.",
          },
        ],
      },
    ],
    products: ["samsung-t7-1tb", "kaspersky-standard-1-device", "kingston-datatraveler-128", "apc-back-ups-650va"],
    category: "peripheriques",
  },
  {
    slug: "choisir-ecran-interactif",
    title: "Écran interactif : bien choisir pour une classe ou une salle de réunion",
    excerpt: "Taille, connectique, support et logiciels : les points à vérifier avant de remplacer un tableau ou un vidéoprojecteur.",
    topic: "entreprises",
    publishedAt: "2026-11-03",
    cover: { photo: "b2b-school" },
    coverAlt: "Salle de classe équipée d'ordinateurs et d'un écran au tableau",
    intro:
      "L'écran interactif réunit le tableau blanc, le vidéoprojecteur et la visioconférence. Il reste lisible en pleine lumière et ne demande pas de lampe à remplacer, mais il faut le choisir selon la salle.",
    sections: [
      {
        id: "taille",
        title: "Choisir la taille selon la salle",
        blocks: [
          {
            type: "p",
            text: "Le bon repère est la place la plus éloignée : depuis le fond, chacun doit pouvoir lire un texte normal. Un 55 pouces convient à une petite salle de réunion, un 65 pouces à une équipe plus large. Pour une classe entière ou une salle profonde, étudiez une taille supérieure.",
          },
        ],
      },
      {
        id: "criteres",
        title: "Les critères qui comptent",
        blocks: [
          {
            type: "list",
            items: [
              "La connectique : HDMI pour tous les PC, USB-C pour brancher un portable avec un seul câble.",
              "Le partage sans fil, si plusieurs personnes présentent à tour de rôle.",
              "Le nombre de points tactiles, important quand plusieurs élèves écrivent en même temps.",
              "L'export des notes en PDF ou par e-mail en fin de séance.",
            ],
          },
        ],
      },
      {
        id: "installation",
        title: "Mural ou mobile ?",
        blocks: [
          {
            type: "p",
            text: "Le support mural libère l'espace et convient à une salle dédiée, à condition que le mur supporte le poids. Le support sur roulettes permet de partager un écran entre plusieurs salles. Dans les deux cas, vérifiez la compatibilité VESA et la charge maximale.",
          },
          {
            type: "callout",
            title: "Prévoir la prise en main",
            text: "Réservez une heure de démonstration avec les futurs utilisateurs. Un écran bien compris dès le premier jour est un écran qui sert.",
          },
        ],
      },
    ],
    products: ["samsung-flip-pro-55", "dahua-deep-hub-65", "support-mobile-ecran-interactif", "epson-eb-e20"],
    category: "ecrans-interactifs",
  },
];
