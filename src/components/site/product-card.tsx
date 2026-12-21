import { motion } from "framer-motion";
import { FileText, Heart, ShoppingBag } from "lucide-react";

import type { Product } from "@/lib/catalog";
import { discountPercent } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useProductActions } from "./product-actions";
import { ProductVisual } from "./product-visual";
import { AppLink, Price, StockBadge } from "./ui";

export function ProductBadges({ product, className }: { product: Product; className?: string | undefined }) {
  const pct = discountPercent(product.price, product.oldPrice);
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {pct && <span className="shimmer whitespace-nowrap rounded-full bg-cta px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">-{pct}%</span>}
      {product.isNew && <span className="whitespace-nowrap rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">Nouveau</span>}
      {product.isBestSeller && (
        <span className="shimmer whitespace-nowrap rounded-full bg-primary-deep px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">Meilleure vente</span>
      )}
      {product.condition === "Reconditionné" && (
        <span className="whitespace-nowrap rounded-full bg-success px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">Reconditionné</span>
      )}
    </div>
  );
}

export function ProductCard({ product, className, size = "md" }: { product: Product; className?: string | undefined; size?: "md" | "sm" }) {
  const { isFav, toggleFavorite, addToCart, addToQuote } = useProductActions(product);
  const href = `/produit/${product.slug}`;
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={cn(
        "group card-premium relative flex h-full flex-col overflow-hidden transition-shadow duration-500 hover:shadow-lift",
        className,
      )}
    >
      <div className="relative">
        <AppLink href={href} className="block" aria-label={product.name}>
          <ProductVisual product={product} className={cn("rounded-t-[var(--radius)]", size === "sm" ? "aspect-[4/3]" : "aspect-[5/4]")} />
        </AppLink>
        <ProductBadges product={product} className="pointer-events-none absolute left-3 right-14 top-3 flex-wrap" />
        <button
          type="button"
          onClick={() => addToCart(1, false)}
          aria-label={`Ajouter ${product.name} au panier`}
          className="absolute bottom-3 right-3 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-cta text-white shadow-[0_8px_20px_-8px_oklch(0.677_0.157_49.42)] sm:hidden"
        >
          <ShoppingBag className="h-[17px] w-[17px]" />
        </button>
        <button
          type="button"
          onClick={toggleFavorite}
          aria-label={isFav ? "Retirer des favoris" : "Ajouter aux favoris"}
          aria-pressed={isFav}
          className={cn(
            "absolute right-3 top-3 grid h-9 w-9 cursor-pointer place-items-center rounded-full border backdrop-blur transition-all duration-300 hover:scale-110",
            isFav ? "border-cta bg-cta text-white" : "border-white/60 bg-white/70 text-foreground hover:text-cta",
          )}
        >
          <Heart className={cn("h-4 w-4", isFav && "fill-current")} />
        </button>
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-3 gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:flex">
          <button
            type="button"
            onClick={() => addToQuote()}
            className="flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-white/90 text-xs font-semibold text-primary-deep shadow-soft backdrop-blur transition-colors hover:bg-white"
          >
            <FileText className="h-3.5 w-3.5" /> Ajouter au devis
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4 md:p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          <span className="text-primary">{product.brand}</span>
          <span className="hidden truncate min-[400px]:inline">Réf. {product.reference}</span>
        </div>
        <h3 className="mt-2 line-clamp-2 font-sans text-[15px] font-bold leading-snug tracking-normal text-foreground">
          <AppLink href={href} className="link-underline">
            {product.name}
          </AppLink>
        </h3>
        {size === "md" && product.highlights.length > 0 && (
          <ul className="mt-2 hidden space-y-0.5 text-xs text-muted-foreground sm:block">
            {product.highlights.slice(0, 2).map((h) => (
              <li key={h} className="flex items-center gap-1.5 truncate">
                <span className="h-1 w-1 shrink-0 rounded-full bg-cta" />
                <span className="truncate">{h}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="min-w-0">
            <Price value={product.price} oldPrice={product.oldPrice} size="sm" className="gap-x-1.5" />
            <StockBadge stock={product.stock} className="mt-1.5" />
          </div>
          <button
            type="button"
            onClick={() => addToCart(1, false)}
            aria-label={`Ajouter ${product.name} au panier`}
            className="hidden h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full bg-cta text-white sm:grid shadow-[0_8px_20px_-8px_oklch(0.677_0.157_49.42)] transition-all duration-300 hover:scale-110 hover:bg-cta-hover"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

/** Horizontal snap carousel on mobile, grid on desktop. */
export function ProductRail({ products, className }: { products: Product[]; className?: string | undefined }) {
  return (
    <div className={cn("-mx-5 md:mx-0", className)}>
      <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-4">
        {products.map((p) => (
          <div key={p.slug} className="w-[72vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
