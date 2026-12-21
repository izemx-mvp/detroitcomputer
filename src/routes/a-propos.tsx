import { createFileRoute } from "@tanstack/react-router";
import { Clock, Eye, Handshake, MapPin, Phone, ShieldCheck, Sparkles, Target } from "lucide-react";

import { Logo, LogoWatermark, PixelCluster, PixelField } from "@/components/site/brand";
import { Counter, Reveal, Stagger } from "@/components/site/motion";
import { AppLink, ArrowIcon, Eyebrow, Hl, IconTile, PageHero, PhotoFrame, SectionHeader, btn } from "@/components/site/ui";
import { photo } from "@/lib/images";
import { site } from "@/config/site";
import { categories, getAllProducts, getBrands } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/a-propos")({
  head: () => ({ meta: [{ title: "À propos · Detroit Computer" }] }),
  component: AboutPage,
});

const values = [
  { icon: Eye, title: "Transparence", text: "Des prix affichés, des fiches claires, des conseils honnêtes : on vous recommande ce dont vous avez besoin, pas plus." },
  { icon: ShieldCheck, title: "Fiabilité", text: "Des marques éprouvées, garanties constructeur, et un atelier local pour le suivi." },
  { icon: Handshake, title: "Proximité", text: "Une équipe joignable, à Tanger, qui connaît ses clients et leurs installations." },
  { icon: Sparkles, title: "Exigence", text: "Chaque installation est testée avant d'être livrée, chaque reconditionné est contrôlé." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "À propos" }]}
        eyebrow="Notre histoire"
        title={
          <>
            L'informatique de proximité, <span className="text-gradient-cta">à Tanger.</span>
          </>
        }
        lead={`${site.name} équipe les entreprises, écoles, commerces et particuliers en matériel informatique et bureautique, avec un showroom et un atelier au cœur de Tanger.`}
        aside={
          <div className="relative mx-auto w-full max-w-lg pb-10">
            <PhotoFrame src={photo("about-store")} alt="Le showroom Detroit Computer à Tanger" priority className="aspect-[4/3] ring-white/20" />
            <div className="absolute -bottom-0 right-4 grid h-24 w-40 place-items-center rounded-3xl bg-white px-4 shadow-2xl sm:right-[-1rem] sm:h-28 sm:w-48">
              <Logo className="h-14 sm:h-16" />
            </div>
            <PixelCluster size={8} assemble className="absolute -left-6 -top-6" />
          </div>
        }
      />

      {/* Story */}
      <section className="section-y relative overflow-hidden">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Eyebrow>Qui sommes-nous</Eyebrow>
            <h2 className="display-lg mt-4">
              Un magasin, un atelier, <Hl>une équipe</Hl>.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              Installés à Jirari, Detroit Computer réunit sous le même toit un showroom, un stock de matériel et un atelier technique. Cette organisation nous
              permet de conseiller, livrer rapidement et assurer le suivi de chaque équipement vendu.
            </p>
            <p>
              Nos clients sont des PME, des cabinets, des écoles, des commerces et des particuliers. Qu'il s'agisse d'un simple toner, d'un poste de travail ou de
              l'équipement complet d'un bureau, nous appliquons la même règle : le bon matériel, au juste prix, bien installé.
            </p>
          </Reveal>
        </div>

        <div className="container-site mt-14">
          <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { src: photo("about-store", "md"), label: "Le showroom", alt: "Showroom avec ordinateurs et périphériques en démonstration" },
              { src: photo("warehouse", "md"), label: "Le stock", alt: "Rayonnages de stockage remplis de cartons" },
              { src: photo("services-support", "md"), label: "L'atelier", alt: "Ordinateur portable ouvert sur le plan de travail de l'atelier" },
            ].map((x) => (
              <PhotoFrame key={x.label} src={x.src} alt={x.alt} className="group aspect-[4/3] shadow-soft" imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-105">
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[oklch(0.2_0.09_262/0.85)] to-transparent p-5 pt-12">
                  <p className="font-display text-2xl font-bold text-white">{x.label}</p>
                </div>
              </PhotoFrame>
            ))}
          </Stagger>
        </div>

        <div className="container-site mt-6">
          <div className="relative overflow-hidden rounded-[36px] bg-deep p-8 text-white noise md:p-12">
            <div className="absolute inset-0 bg-grid-light opacity-50" aria-hidden />
            <LogoWatermark light className="-right-20 -top-10 w-[560px]" />
            <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
              {[
                { to: categories.length, s: "", l: "Univers produits" },
                { to: getAllProducts().length, s: "", l: "Références en ligne" },
                { to: getBrands().length, s: "", l: "Marques partenaires" },
                { to: 24, s: "h", l: "Pour un devis détaillé" },
              ].map((x) => (
                <div key={x.l}>
                  <p className="price-tag text-6xl md:text-7xl">
                    <Counter to={x.to} suffix={x.s} />
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white/65">{x.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="relative overflow-hidden bg-mesh-orange py-20 md:py-28">
        <PixelField />
        <div className="container-site relative grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <IconTile icon={Target} tone="orange" className="h-14 w-14" />
            <h2 className="display-lg mt-6">
              Notre mission : rendre l'informatique <Hl>simple</Hl>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <blockquote className="relative rounded-[32px] bg-white p-8 text-xl font-medium leading-relaxed shadow-lift md:p-10 md:text-2xl">
              <span className="absolute -top-6 left-8 font-display text-8xl leading-none text-cta">“</span>
              Choisir, acheter et faire fonctionner son matériel ne devrait jamais être compliqué. Notre travail, c'est de prendre cette complexité à notre charge.
              <footer className="mt-6 text-sm font-bold uppercase tracking-wider text-primary">L'équipe Detroit Computer</footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-y">
        <div className="container-site">
          <SectionHeader
            align="center"
            eyebrow="Nos valeurs"
            title={
              <>
                Ce qui guide <Hl>chaque vente</Hl>.
              </>
            }
          />
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div key={v.title} className={cn("group card-premium h-full p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-lift", i % 2 === 1 && "lg:mt-10")}>
                <IconTile icon={v.icon} tone={i % 2 ? "orange" : "blue"} />
                <h3 className="mt-6 text-3xl font-bold">{v.title}</h3>
                <p className="mt-2 text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Showroom */}
      <section className="pb-20 md:pb-28">
        <div className="container-site">
          <div className="grid overflow-hidden rounded-[36px] bg-white shadow-lift lg:grid-cols-[1fr_1.2fr]">
            <div className="relative p-8 md:p-12">
              <Eyebrow>Le showroom</Eyebrow>
              <h2 className="display-md mt-4">Venez tester avant d'acheter</h2>
              <ul className="mt-6 space-y-4">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cta" /> {site.address}
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-cta" /> {site.hours}
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-cta" /> {site.phone}
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={site.maps} target="_blank" rel="noreferrer" className={btn("cta", "md")}>
                  Itinéraire <ArrowIcon />
                </a>
                <AppLink href="/contact" className={btn("outline", "md")}>
                  Nous contacter
                </AppLink>
              </div>
            </div>
            <div className="relative min-h-[320px] bg-primary-tint">
              <iframe title="Plan d'accès Detroit Computer" src={site.mapEmbed} loading="lazy" className="absolute inset-0 h-full w-full border-0 grayscale-[30%]" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </section>
      <div className="h-8" />
    </>
  );
}
