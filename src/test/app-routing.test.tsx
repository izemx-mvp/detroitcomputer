import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { getPosts, postCover } from "@/lib/blog";
import { getAllProducts, getProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { orderMessage, whatsappUrl } from "@/lib/whatsapp";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  const paths: [string, string][] = [
    ["/", "/"],
    ["/catalogue", "/catalogue"],
    ["/categorie/ordinateurs", "/categorie/$slug"],
    ["/categorie/ordinateurs/pc-portables", "/categorie/$slug_/$sub"],
    ["/produit/hp-laserjet-m111w-7md68a", "/produit/$slug"],
    ["/panier", "/panier"],
    ["/favoris", "/favoris"],
    ["/liste-devis", "/liste-devis"],
    ["/devis", "/devis"],
    ["/entreprises", "/entreprises"],
    ["/services", "/services"],
    ["/marques", "/marques"],
    ["/a-propos", "/a-propos"],
    ["/livraison", "/livraison"],
    ["/contact", "/contact"],
    ["/cgv", "/cgv"],
    ["/blog", "/blog/"],
    ["/blog/bien-dimensionner-son-onduleur", "/blog/$slug"],
  ];

  it.each(paths)("matches %s", (path, routeId) => {
    const matches = router.matchRoutes(path);
    const last = matches.at(-1);
    expect(last?.routeId).not.toBe(rootRouteId);
    expect(last?.routeId).toBe(routeId);
  });
});

describe("Catalogue data", () => {
  it("has 81 products with no placeholder text", () => {
    const products = getAllProducts();
    expect(products).toHaveLength(81);
    const text = JSON.stringify(products).toLowerCase();
    expect(text).not.toMatch(/confirmer|vérifier|lorem|placeholder/);
  });
});

describe("Blog data", () => {
  it("links every article to an existing cover and existing products", () => {
    const posts = getPosts();
    expect(new Set(posts.map((p) => p.slug)).size).toBe(posts.length);
    for (const post of posts) {
      expect(postCover(post), post.slug).not.toBe("");
      for (const slug of post.products) expect(getProduct(slug), slug).toBeDefined();
    }
  });
});

describe("Order messages", () => {
  it("formats prices the Moroccan way", () => {
    expect(formatPrice(12720)).toBe("12 720,00 DH");
    expect(formatPrice(59)).toBe("59,00 DH");
  });

  it("builds a readable WhatsApp order", () => {
    const [a, b] = getAllProducts();
    const msg = orderMessage([
      { product: a!, qty: 2 },
      { product: b!, qty: 1 },
    ]);
    expect(msg).toContain(`Réf. ${a!.reference} · Qté 2`);
    expect(msg).toContain(`Total : ${formatPrice(a!.price * 2 + b!.price)} TTC`);
    expect(whatsappUrl(msg)).toMatch(/^https:\/\/wa\.me\/212661253540\?text=/);
  });
});
