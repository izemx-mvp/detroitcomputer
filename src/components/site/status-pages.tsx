import { motion, useReducedMotion } from "framer-motion";
import { LayoutGrid, RefreshCw, Search } from "lucide-react";

import { categories } from "@/lib/catalog";
import { categoryIcons } from "@/lib/category-ui";
import { useUi } from "@/stores";
import { PixelCluster, PixelField } from "./brand";
import { AppLink, ArrowIcon, Eyebrow, WhatsAppIcon, btn } from "./ui";
import { whatsappUrl } from "@/lib/whatsapp";

export function NotFoundPage() {
  const reduce = useReducedMotion();
  const setSearchOpen = useUi((s) => s.setSearchOpen);
  return (
    <section className="relative isolate overflow-hidden bg-mesh-blue pb-32 pt-14 md:pt-20">
      <div className="absolute inset-0 -z-10 bg-grid-dark mask-radial" aria-hidden />
      <PixelField />
      <div className="container-site relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Eyebrow>Erreur 404</Eyebrow>
            <h1 className="display-xl mt-5 text-balance">
              Cette page a quitté <span className="text-gradient-cta">le réseau.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Le lien est peut-être ancien ou le produit a changé de référence. Lancez une recherche ou repartez d'une catégorie.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={() => setSearchOpen(true)} className={btn("cta", "lg")}>
                <Search className="h-5 w-5" /> Rechercher un produit
              </button>
              <AppLink href="/" className={btn("outline", "lg")}>
                Retour à l'accueil <ArrowIcon />
              </AppLink>
            </div>
          </div>
          <div className="relative mx-auto grid aspect-square w-full max-w-[420px] place-items-center">
            <motion.div
              className="absolute inset-6 rounded-full border-2 border-dashed border-primary/25"
              animate={reduce ? {} : { rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-16 rounded-full bg-[radial-gradient(circle,oklch(0.8_0.1_258/0.6),transparent_70%)]" />
            <div className="relative flex items-end gap-2 font-display text-[9rem] font-extrabold leading-none md:text-[11rem]">
              {["4", "0", "4"].map((d, i) => (
                <motion.span
                  key={i}
                  className={i === 1 ? "text-cta" : "text-primary"}
                  initial={reduce ? false : { y: 40, opacity: 0, rotate: i === 1 ? -20 : 0 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{ delay: 0.15 * i, type: "spring", stiffness: 160, damping: 14 }}
                >
                  {d}
                </motion.span>
              ))}
            </div>
            <PixelCluster size={10} assemble delay={0.5} className="absolute bottom-6 left-4" />
          </div>
        </div>

        <div className="mt-16">
          <p className="eyebrow text-muted-foreground">
            <LayoutGrid className="h-3.5 w-3.5 text-cta" /> Reprendre par une catégorie
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((c) => {
              const Icon = categoryIcons[c.slug] ?? LayoutGrid;
              return (
                <AppLink
                  key={c.slug}
                  href={`/categorie/${c.slug}`}
                  className="group flex items-center gap-3 rounded-2xl bg-white/80 p-3 shadow-soft backdrop-blur transition-all hover:-translate-y-1 hover:bg-white"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-tint text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="text-[13px] font-bold leading-tight">{c.name}</span>
                </AppLink>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ErrorPage({ onRetry }: { onRetry: () => void }) {
  return (
    <section className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-deep px-5 py-24 text-white noise">
      <div className="absolute inset-0 -z-10 bg-grid-light mask-radial" aria-hidden />
      <PixelField light />
      <div className="relative max-w-xl text-center">
        <PixelCluster size={10} tone="light" assemble className="mx-auto" />
        <h1 className="display-lg mt-8">Cette page n'a pas pu se charger</h1>
        <p className="mt-4 text-white/70">
          Un incident technique est survenu de notre côté. Réessayez dans un instant ; si le problème persiste, notre équipe reste joignable sur WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={onRetry} className={btn("cta", "lg")}>
            <RefreshCw className="h-5 w-5" /> Réessayer
          </button>
          <a href="/" className={btn("outline-light", "lg")}>
            Retour à l'accueil
          </a>
          <a
            href={whatsappUrl("Bonjour Detroit Computer, une page du site ne se charge pas.")}
            target="_blank"
            rel="noreferrer"
            className={btn("whatsapp", "lg")}
          >
            <WhatsAppIcon className="h-5 w-5" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
