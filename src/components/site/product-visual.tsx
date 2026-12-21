import type { Product } from "@/lib/catalog";
import { tintFor } from "@/lib/category-ui";
import { productPhoto } from "@/lib/images";
import { cn } from "@/lib/utils";
import { DeviceIllustration, subcategoryIllustration, categoryIllustration, type IllustrationKind } from "./illustrations";

export function illustrationFor(product: Pick<Product, "subcategorySlug" | "categorySlug">): IllustrationKind {
  return subcategoryIllustration[product.subcategorySlug] ?? categoryIllustration[product.categorySlug] ?? "laptop";
}

/**
 * Renders the product photo (src/assets/products/[slug].webp) when it exists, otherwise the
 * subcategory illustration on a category-tinted stage with soft glow and grid.
 */
export function ProductVisual({
  product,
  className,
  stage = "card",
  interactive = true,
}: {
  product: Product;
  className?: string | undefined;
  stage?: "card" | "hero" | "thumb";
  interactive?: boolean;
}) {
  const tint = tintFor(product.categorySlug);
  const src = productPhoto(product.slug) ?? product.image;

  if (src) {
    // Supplier photos mostly sit on white: a near-white stage with multiply blending gives
    // every photo the same soft backdrop.
    return (
      <div
        className={cn("relative isolate overflow-hidden", className)}
        style={{ background: `linear-gradient(165deg, #ffffff 0%, #ffffff 50%, ${tint.from} 100%)` }}
      >
        {stage !== "thumb" && (
          <div
            className="absolute inset-x-[14%] bottom-[4%] -z-10 h-[16%] rounded-[50%] opacity-60 blur-2xl"
            style={{ background: tint.glow }}
            aria-hidden
          />
        )}
        <img
          src={src}
          alt={product.name}
          loading="lazy"
          decoding="async"
          draggable={false}
          className={cn(
            "h-full w-full object-contain mix-blend-multiply",
            stage === "thumb" ? "p-1.5" : "p-[9%]",
            interactive && "transition-transform duration-700 ease-out group-hover:scale-[1.05]",
          )}
        />
      </div>
    );
  }

  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      style={{ background: `linear-gradient(150deg, ${tint.from} 0%, ${tint.to} 100%)` }}
    >
      <div
        className="absolute -inset-1/4 -z-10 opacity-80"
        style={{ background: `radial-gradient(45% 45% at 50% 55%, ${tint.glow}, transparent 70%)` }}
        aria-hidden
      />
      {stage !== "thumb" && <div className="absolute inset-0 -z-10 bg-dots-dark opacity-40 mask-radial" aria-hidden />}
      <div className="grid h-full w-full place-items-center">
        <DeviceIllustration
          kind={illustrationFor(product)}
          className={cn(
            "drop-shadow-[0_18px_24px_rgba(7,47,107,0.18)]",
            stage === "hero" && "w-[78%] max-w-[560px]",
            stage === "card" && "w-[76%]",
            stage === "thumb" && "w-[84%]",
            interactive && "transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.06]",
          )}
        />
        <span className="sr-only">{product.name}</span>
      </div>
    </div>
  );
}
