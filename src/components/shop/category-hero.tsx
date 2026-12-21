import { motion, useReducedMotion } from "framer-motion";

import {
  getBrands,
  getCategoryCount,
  getPriceBounds,
  getProducts,
  getSubcategoryCount,
  type Category,
  type Subcategory,
} from "@/lib/catalog";
import { categoryIcons, tintFor } from "@/lib/category-ui";
import { formatPrice } from "@/lib/format";
import { categoryPhoto } from "@/lib/images";
import { PixelCluster, PixelField } from "@/components/site/brand";
import {
  DeviceIllustration,
  categoryIllustration,
  subcategoryIllustration,
} from "@/components/site/illustrations";
import { Breadcrumbs, Eyebrow } from "@/components/site/ui";
import { Reveal } from "@/components/site/motion";
import { SubcategoryChips } from "./listing";

export function CategoryHero({ category, sub }: { category: Category; sub?: Subcategory }) {
  const reduce = useReducedMotion();
  const tint = tintFor(category.slug);
  const Icon = categoryIcons[category.slug];
  const count = sub
    ? getSubcategoryCount(category.slug, sub.slug)
    : getCategoryCount(category.slug);
  const list = getProducts({ category: category.slug, sub: sub?.slug });
  const bounds = getPriceBounds(list);
  const brands = getBrands({ category: category.slug, sub: sub?.slug });
  const kind =
    (sub && subcategoryIllustration[sub.slug]) || categoryIllustration[category.slug] || "laptop";
  const src = categoryPhoto(category.slug, "lg");

  return (
    <section className="relative isolate overflow-hidden bg-deep pb-10 pt-10 text-white noise md:pb-14 md:pt-14">
      <div className="absolute inset-0 -z-10 bg-grid-light mask-radial" aria-hidden />
      <div
        className="absolute -right-32 top-0 -z-10 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{ background: tint.glow }}
        aria-hidden
      />
      <PixelField light />
      <div className="container-site relative">
        <Breadcrumbs
          light
          className="mb-8"
          items={
            sub
              ? [
                  { label: "Catalogue", href: "/catalogue" },
                  { label: category.name, href: `/categorie/${category.slug}` },
                  { label: sub.name },
                ]
              : [{ label: "Catalogue", href: "/catalogue" }, { label: category.name }]
          }
        />
        <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <Eyebrow light>
              {Icon && <Icon className="h-3.5 w-3.5 text-cta" />}
              {sub ? category.name : "Univers"}
            </Eyebrow>
            <h1 className="display-xl mt-4 text-balance">{sub ? sub.name : category.name}</h1>
            <p className="mt-4 max-w-xl text-white/70 md:text-lg">
              {sub
                ? `Notre sélection ${sub.name.toLowerCase()} : ${count} référence${count > 1 ? "s" : ""} de ${brands.length} marque${brands.length > 1 ? "s" : ""}, avec prix affichés et conseil avant achat.`
                : category.description}
            </p>
            <dl className="mt-7 flex flex-wrap gap-3">
              {[
                { k: "Références", v: String(count) },
                { k: "Marques", v: String(brands.length) },
                { k: "Dès", v: formatPrice(bounds.min, { decimals: false }) },
              ].map((s) => (
                <div key={s.k} className="glass-dark rounded-2xl px-4 py-2.5">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                    {s.k}
                  </dt>
                  <dd className="font-display text-2xl font-bold">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          {src ? (
            <motion.div
              className="relative mx-auto w-full max-w-xl"
              initial={reduce ? false : { opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_80px_-30px_rgba(0,8,30,0.8)] ring-1 ring-white/20 lg:aspect-[4/3]">
                <img
                  src={src}
                  alt={`Univers ${category.name}`}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[oklch(0.24_0.09_262/0.35)] to-transparent"
                  aria-hidden
                />
              </div>
              <PixelCluster
                size={8}
                tone="light"
                assemble
                className="absolute -bottom-4 -left-4 hidden sm:block"
              />
            </motion.div>
          ) : (
            <div className="relative mx-auto hidden h-64 w-full max-w-md md:block lg:h-72">
              <div
                className="absolute inset-6 rounded-[40px] border border-white/10"
                style={{ background: `linear-gradient(150deg, ${tint.from}22, ${tint.to}11)` }}
              />
              <motion.div
                className="absolute inset-0 grid place-items-center"
                initial={reduce ? false : { opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div
                  animate={reduce ? {} : { y: [0, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="w-[80%]"
                >
                  <DeviceIllustration
                    kind={kind}
                    className="w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]"
                  />
                </motion.div>
              </motion.div>
              <PixelCluster size={8} tone="light" assemble className="absolute -left-2 bottom-2" />
            </div>
          )}
        </div>
        <div className="mt-10">
          <SubcategoryChips category={category} active={sub?.slug} light />
        </div>
      </div>
    </section>
  );
}
