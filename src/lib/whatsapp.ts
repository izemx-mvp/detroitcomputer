import { site } from "@/config/site";
import type { Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";

export type LineItem = { product: Product; qty: number };

export function whatsappUrl(text: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function mailtoUrl(subject: string, body: string, to: string = site.commercialEmail): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function lineTotal(items: LineItem[]): number {
  return items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
}

function itemLines(items: LineItem[], withPrices: boolean): string[] {
  return items.map((item, index) => {
    const head = `${index + 1}. ${item.product.name}`;
    const ref = `   Réf. ${item.product.reference} · Qté ${item.qty}`;
    if (!withPrices) return `${head}\n${ref}`;
    const price = `   ${formatPrice(item.product.price)} × ${item.qty} = ${formatPrice(item.product.price * item.qty)}`;
    return `${head}\n${ref}\n${price}`;
  });
}

export function orderMessage(items: LineItem[]): string {
  const total = lineTotal(items);
  return [
    "Bonjour Detroit Computer,",
    "",
    "Je souhaite commander les articles suivants :",
    "",
    ...itemLines(items, true),
    "",
    `Total : ${formatPrice(total)} TTC`,
    "",
    "Pouvez-vous m'indiquer le délai de livraison ?",
  ].join("\n");
}

export function quoteListMessage(items: LineItem[], note?: string): string {
  return [
    "Bonjour Detroit Computer,",
    "",
    "Je souhaite recevoir un devis pour :",
    "",
    ...itemLines(items, true),
    "",
    `Total indicatif : ${formatPrice(lineTotal(items))} TTC`,
    ...(note ? ["", `Remarque : ${note}`] : []),
    "",
    "Merci d'avance.",
  ].join("\n");
}

export function productMessage(product: Product, qty = 1): string {
  return [
    "Bonjour Detroit Computer,",
    "",
    `Je suis intéressé(e) par : ${product.name}`,
    `Réf. ${product.reference} · Qté ${qty}`,
    `Prix affiché : ${formatPrice(product.price)}`,
    "",
    "Est-il disponible ?",
  ].join("\n");
}

export type QuoteRequest = {
  needType: string;
  categories: string[];
  quantity: string;
  budget: string;
  deadline: string;
  details: string;
  company: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  items?: LineItem[];
};

export function quoteRequestMessage(q: QuoteRequest): string {
  const lines = [
    "Bonjour Detroit Computer,",
    "",
    "Nouvelle demande de devis :",
    "",
    `• Type de besoin : ${q.needType}`,
  ];
  if (q.categories.length) lines.push(`• Catégories : ${q.categories.join(", ")}`);
  if (q.quantity) lines.push(`• Quantité estimée : ${q.quantity}`);
  if (q.budget) lines.push(`• Budget : ${q.budget}`);
  if (q.deadline) lines.push(`• Délai souhaité : ${q.deadline}`);
  if (q.details) lines.push("", "Détails :", q.details);
  if (q.items && q.items.length) lines.push("", "Articles sélectionnés :", ...itemLines(q.items, true));
  lines.push("", "Coordonnées :", `• Nom : ${q.name}`);
  if (q.company) lines.push(`• Société : ${q.company}`);
  lines.push(`• Téléphone : ${q.phone}`);
  if (q.email) lines.push(`• E-mail : ${q.email}`);
  if (q.city) lines.push(`• Ville : ${q.city}`);
  lines.push("", "Merci.");
  return lines.join("\n");
}

export const genericWhatsappText = "Bonjour Detroit Computer, j'ai une question concernant vos produits.";
