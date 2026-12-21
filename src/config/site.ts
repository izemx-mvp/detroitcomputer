export const site = {
  name: "Detroit Computer",
  tagline: "Le matériel informatique, simplement.",
  description:
    "Matériel informatique et fournitures de bureau pour les entreprises et les particuliers, à Tanger et partout au Maroc.",
  phone: "05 39 95 73 18",
  phoneHref: "+212539957318",
  whatsapp: "212661253540",
  whatsappDisplay: "06 61 25 35 40",
  commercialEmail: "commercial@detroitcomputer.ma",
  contactEmail: "contact@detroitcomputer.ma",
  address: "Jirari 3, Rue 20, Résidence Sabri, Tanger 90000",
  hours: "Lun–Ven 9h–17h30 · Sam 9h–13h",
  delivery: "Livraison 24–72h partout au Maroc",
  facebook: "https://www.facebook.com/detroitcomputer",
  linkedin: "https://www.linkedin.com/company/detroitcomputer",
  maps: "https://maps.app.goo.gl/AQR3fMDoNssyi47aA",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3238.08933792458!2d-5.810137424209204!3d35.74860887256519!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0b80c4345cbdf9%3A0xef6ebda318ade028!2sDetroit%20Computer%20-%20Informatique%20Tanger!5e0!3m2!1sfr!2sma!4v1797845391834!5m2!1sfr!2sma",
} as const;

export const navItems = [
  { label: "Entreprises", to: "/entreprises" },
  { label: "Services", to: "/services" },
  { label: "Marques", to: "/marques" },
  { label: "Blog", to: "/blog" },
  { label: "À propos", to: "/a-propos" },
  { label: "Contact", to: "/contact" },
] as const;
