import { createFileRoute } from "@tanstack/react-router";
import {
  Banknote,
  Building,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  MapPin,
  Package,
  PackageOpen,
  RotateCcw,
  Store,
  Truck,
  Zap,
} from "lucide-react";

import { PixelCluster } from "@/components/site/brand";
import { Reveal, Stagger } from "@/components/site/motion";
import {
  AppLink,
  ArrowIcon,
  Eyebrow,
  Faq,
  Hl,
  IconTile,
  PageHero,
  PhotoFrame,
  SectionHeader,
  btn,
} from "@/components/site/ui";
import { photo } from "@/lib/images";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/livraison")({
  head: () => ({ meta: [{ title: "Livraison & retours · Detroit Computer" }] }),
  component: DeliveryPage,
});

const zones = [
  {
    icon: Zap,
    zone: "Tanger",
    delay: "Le jour même ou J+1",
    price: "Offerte dès 3 000 DH",
    note: "Commande validée avant 14h, produit en stock",
    highlight: true,
  },
  {
    icon: MapPin,
    zone: "Région Tanger-Tétouan-Al Hoceïma",
    delay: "24 à 48h",
    price: "Selon la ville",
    note: "Tétouan, Larache, Asilah, M'diq, Fnideq…",
    highlight: false,
  },
  {
    icon: Truck,
    zone: "Reste du Maroc",
    delay: "48 à 72h",
    price: "Selon le poids et la ville",
    note: "Envoi par transporteur avec suivi",
    highlight: false,
  },
  {
    icon: Store,
    zone: "Retrait au showroom",
    delay: "Dès confirmation",
    price: "Gratuit",
    note: "Jirari 3, Rue 20, Résidence Sabri",
    highlight: false,
  },
];

const timeline = [
  { icon: FileCheck2, t: "Commande", s: "Vous envoyez votre panier sur WhatsApp ou par e-mail." },
  {
    icon: CheckCircle2,
    t: "Validation",
    s: "Nous confirmons stock, délai, frais et mode de paiement.",
  },
  { icon: Package, t: "Préparation", s: "Le matériel est contrôlé et emballé avec soin." },
  { icon: Truck, t: "Livraison", s: "Remise en main propre, avec facture." },
];

const payments = [
  { icon: Banknote, t: "Espèces", s: "À la livraison ou au showroom" },
  { icon: Building, t: "Virement", s: "Avant expédition, sur facture pro forma" },
  { icon: CreditCard, t: "Chèque", s: "Entreprises et administrations" },
  { icon: FileCheck2, t: "Sur facture", s: "Clients professionnels, après validation" },
];

const faq = [
  {
    q: "Comment suivre ma livraison ?",
    a: "Dès l'expédition, nous vous transmettons sur WhatsApp le nom du transporteur et le numéro de suivi. À Tanger, notre livreur vous appelle avant de passer.",
  },
  {
    q: "Puis-je retourner un produit ?",
    a: "Oui, sous 7 jours après réception pour un produit non ouvert, dans son emballage d'origine. Les logiciels activés et les consommables ouverts ne sont pas repris.",
  },
  {
    q: "Que faire si le colis arrive endommagé ?",
    a: "Signalez-le au livreur et prenez une photo, puis contactez-nous dans les 48h : nous organisons l'échange.",
  },
  {
    q: "Livrez-vous les gros équipements ?",
    a: "Oui : serveurs, écrans interactifs, batteries solaires et onduleurs sont livrés et peuvent être installés par notre équipe sur devis.",
  },
];

function DeliveryPage() {
  return (
    <>
      <PageHero
        variant="mesh"
        crumbs={[{ label: "Livraison & retours" }]}
        eyebrow="Logistique"
        title={
          <>
            Livré vite, <span className="text-gradient-cta">partout au Maroc.</span>
          </>
        }
        lead="Le jour même à Tanger, 24 à 72h dans le reste du pays. Paiement à la livraison possible, sans paiement en ligne."
        aside={
          <div className="relative mx-auto w-full max-w-lg pb-24 sm:pb-16">
            <PhotoFrame
              src={photo("delivery-boxes", "md")}
              alt="Colis Detroit Computer prêts à être expédiés"
              priority
              className="aspect-[4/3]"
            />
            <div className="absolute bottom-0 left-0 w-[78%] max-w-[300px] rounded-[28px] bg-white p-5 shadow-lift ring-1 ring-black/[0.04] sm:-left-6">
              <p className="eyebrow text-primary">Suivi de commande</p>
              <ol className="mt-4 space-y-3">
                {timeline.map((s, i) => (
                  <li key={s.t} className="flex items-center gap-3">
                    <span
                      className={cn(
                        "grid h-8 w-8 place-items-center rounded-full",
                        i < 3 ? "bg-success text-white" : "bg-cta text-white shimmer",
                      )}
                    >
                      <s.icon className="h-4 w-4" />
                    </span>
                    <span className="flex-1 text-sm font-semibold">{s.t}</span>
                    <span className="text-xs font-bold text-muted-foreground">
                      {i < 3 ? "OK" : "En route"}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <PixelCluster size={6} className="absolute -right-4 -top-4" />
          </div>
        }
      />

      <section className="section-y">
        <div className="container-site">
          <SectionHeader
            eyebrow="Zones & délais"
            title={
              <>
                Où que vous soyez, <Hl>on livre</Hl>.
              </>
            }
          />
          <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {zones.map((z) => (
              <div
                key={z.zone}
                className={cn(
                  "group relative h-full overflow-hidden rounded-[28px] p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift",
                  z.highlight ? "bg-primary text-white" : "card-premium",
                )}
              >
                {z.highlight && (
                  <div className="absolute inset-0 bg-grid-light opacity-40" aria-hidden />
                )}
                <div className="relative">
                  <IconTile icon={z.icon} tone={z.highlight ? "light" : "blue"} />
                  <h3 className="mt-6 text-2xl font-bold leading-tight">{z.zone}</h3>
                  <p
                    className={cn(
                      "mt-4 font-display text-3xl font-extrabold",
                      z.highlight ? "text-cta" : "text-primary",
                    )}
                  >
                    {z.delay}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-sm font-bold",
                      z.highlight ? "text-white" : "text-foreground",
                    )}
                  >
                    {z.price}
                  </p>
                  <p
                    className={cn(
                      "mt-3 text-sm",
                      z.highlight ? "text-white/70" : "text-muted-foreground",
                    )}
                  >
                    {z.note}
                  </p>
                </div>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-deep py-20 text-white noise md:py-28">
        <img
          src={photo("warehouse")}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25 mix-blend-luminosity"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[oklch(0.24_0.09_262)] via-[oklch(0.26_0.1_262/0.85)] to-[oklch(0.28_0.1_262/0.6)]"
          aria-hidden
        />
        <div className="absolute inset-0 bg-grid-light opacity-30 mask-radial" aria-hidden />
        <div className="container-site relative grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader
              light
              className="!mb-8"
              eyebrow="Paiement"
              title={
                <>
                  Vous payez <span className="text-gradient-cta">à la validation.</span>
                </>
              }
              lead="Aucun paiement en ligne sur le site : vous réglez une fois la commande confirmée par notre équipe."
            />
            <div className="grid grid-cols-2 gap-3">
              {payments.map((p) => (
                <div key={p.t} className="glass-dark group rounded-2xl p-5">
                  <IconTile icon={p.icon} tone="light" className="h-10 w-10" />
                  <p className="mt-4 font-bold">{p.t}</p>
                  <p className="text-sm text-white/65">{p.s}</p>
                </div>
              ))}
            </div>
          </div>
          <Reveal className="rounded-[32px] bg-white p-7 text-foreground md:p-9">
            <IconTile icon={RotateCcw} tone="orange" />
            <h2 className="mt-6 text-4xl font-extrabold">Retours sous 7 jours</h2>
            <p className="mt-3 text-muted-foreground">
              Un produit ne convient pas ? Il peut être retourné dans les conditions suivantes :
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Produit non ouvert, dans son emballage d'origine",
                "Retour dans les 7 jours suivant la réception",
                "Remboursement ou avoir sous 7 jours après contrôle",
                "Produits défectueux : prise en charge sous garantie",
              ].map((x) => (
                <li key={x} className="flex items-start gap-3">
                  <PackageOpen className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  {x}
                </li>
              ))}
            </ul>
            <AppLink href="/cgv" className={btn("outline", "md", "mt-8")}>
              Lire les conditions générales <ArrowIcon />
            </AppLink>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>Questions fréquentes</Eyebrow>
            <h2 className="display-lg mt-4">
              Livraison, <Hl>sans surprise</Hl>.
            </h2>
          </div>
          <Faq items={faq} />
        </div>
      </section>
      <div className="h-16" />
    </>
  );
}
