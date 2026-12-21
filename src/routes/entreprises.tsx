import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  Building2,
  CheckCircle2,
  ClipboardList,
  FileSignature,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  PackageCheck,
  Receipt,
  Scale,
  Store,
  Truck,
  Wrench,
} from "lucide-react";

import { LogoWatermark, PixelCluster, PixelField } from "@/components/site/brand";

import { Counter, Reveal, Stagger, Tilt } from "@/components/site/motion";
import { AppLink, ArrowIcon, Eyebrow, Faq, Hl, IconTile, PageHero, PhotoFrame, SectionHeader, TrustChips, WhatsAppIcon, btn } from "@/components/site/ui";
import { photo, type PhotoName } from "@/lib/images";
import { site } from "@/config/site";
import { getBrands } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/entreprises")({
  head: () => ({ meta: [{ title: "Entreprises · Detroit Computer" }] }),
  component: BusinessPage,
});

const sectors: { icon: typeof Building2; title: string; text: string; img?: PhotoName }[] = [
  { icon: Building2, title: "PME & bureaux", text: "Postes, impression, réseau et sauvegarde pour toute l'équipe.", img: "b2b-office" },
  { icon: Scale, title: "Cabinets", text: "Comptables, avocats, notaires : fiabilité et confidentialité." },
  { icon: GraduationCap, title: "Écoles & centres", text: "Salles informatiques, écrans interactifs, Wi-Fi étendu.", img: "b2b-school" },
  { icon: HeartPulse, title: "Santé", text: "Cabinets médicaux et cliniques : postes, imprimantes, onduleurs." },
  { icon: Store, title: "Commerces", text: "Caisses tactiles, imprimantes ticket, lecteurs code-barres.", img: "b2b-retail" },
  { icon: Hotel, title: "Hôtellerie", text: "Réception, Wi-Fi clients, vidéosurveillance, téléphonie IP." },
  { icon: Landmark, title: "Administrations", text: "Devis conformes, bons de commande et facturation.", img: "b2b-server-room" },
  { icon: Truck, title: "Logistique", text: "Terminaux, étiquettes, réseau d'entrepôt.", img: "warehouse" },
];

const steps = [
  { icon: ClipboardList, title: "Vous décrivez le besoin", text: "Par le formulaire de devis, WhatsApp ou un rendez-vous sur site." },
  { icon: FileSignature, title: "Offre sous 24h", text: "Un devis détaillé avec références, alternatives et délais." },
  { icon: PackageCheck, title: "Livraison & installation", text: "Livraison, déballage, configuration et mise en réseau." },
  { icon: Wrench, title: "Suivi du parc", text: "SAV, garanties, consommables et maintenance préventive." },
];

const offers = [
  {
    name: "Équiper",
    tag: "Achat de matériel",
    points: ["Devis détaillé et alternatives", "Tarifs dégressifs selon volumes", "Facture conforme avec ICE", "Livraison partout au Maroc"],
    tone: "light" as const,
  },
  {
    name: "Installer",
    tag: "Le plus demandé",
    points: ["Tout ce qui est inclus dans « Équiper »", "Installation et configuration sur site", "Mise en réseau et partage d'imprimantes", "Transfert des données et formation rapide"],
    tone: "featured" as const,
  },
  {
    name: "Maintenir",
    tag: "Contrat annuel",
    points: ["Interventions prioritaires", "Maintenance préventive planifiée", "Suivi des consommables", "Inventaire et conseil de renouvellement"],
    tone: "light" as const,
  },
];

const faq = [
  { q: "Proposez-vous le paiement sur facture ?", a: "Oui, pour les entreprises et administrations, après validation du devis ou réception d'un bon de commande. Les factures mentionnent votre ICE." },
  { q: "Pouvez-vous fournir des références hors catalogue ?", a: "Oui. Le site présente une sélection ; nous travaillons avec les principaux distributeurs marocains et pouvons chiffrer la plupart des références sur demande." },
  { q: "Intervenez-vous hors de Tanger ?", a: "Nous livrons partout au Maroc. Les installations sur site se font à Tanger et dans la région ; ailleurs, nous organisons l'intervention selon le projet." },
  { q: "Combien de temps pour recevoir un devis ?", a: "Sous 24h ouvrées dans la grande majorité des cas, souvent dans la journée pour les demandes simples." },
];

function BusinessPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Entreprises" }]}
        eyebrow="Offre professionnelle"
        title={
          <>
            Votre parc informatique, <span className="text-gradient-cta">entre de bonnes mains.</span>
          </>
        }
        lead="Detroit Computer accompagne les entreprises, écoles et administrations de la région de Tanger : conseil, fourniture, installation et maintenance."
        aside={
          <div className="relative mx-auto h-[340px] w-full max-w-lg sm:h-[400px]">
            <Tilt max={5} className="absolute inset-0">
              <PhotoFrame
                src={photo("b2b-office", "md")}
                alt="Open space équipé de postes de travail"
                priority
                className="absolute left-0 top-6 h-[74%] w-[86%] ring-white/20"
              >
                <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-primary-deep shadow-sm backdrop-blur">
                  Postes de travail
                </span>
              </PhotoFrame>
              <PhotoFrame
                src={photo("b2b-server-room", "md")}
                alt="Baie de brassage et serveurs"
                className="absolute bottom-0 right-0 h-[46%] w-[52%] border-4 border-white/90"
              >
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-primary-deep shadow-sm backdrop-blur">
                  Serveurs & réseau
                </span>
              </PhotoFrame>
              <div className="absolute right-0 top-0 z-10 rounded-2xl bg-white px-4 py-3 text-foreground shadow-xl">
                <p className="price-tag text-3xl text-primary">
                  <Counter to={24} />h
                </p>
                <p className="text-xs font-semibold text-muted-foreground">pour recevoir votre devis</p>
              </div>
            </Tilt>
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <AppLink href="/devis" className={btn("cta", "lg")}>
            Demander un devis <ArrowIcon />
          </AppLink>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className={btn("outline-light", "lg")}>
            <WhatsAppIcon className="h-5 w-5" /> Parler à un conseiller
          </a>
        </div>
      </PageHero>

      {/* Advantages strip */}
      <section className="relative z-10 -mt-10">
        <div className="container-site">
          <Stagger className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { icon: Receipt, t: "Facture avec ICE", s: "Paiement sur facture" },
              { icon: BadgeCheck, t: "Garantie constructeur", s: "Suivi SAV en atelier" },
              { icon: Truck, t: "Livraison 24–72h", s: "Partout au Maroc" },
              { icon: Wrench, t: "Installation sur site", s: "Tanger et région" },
            ].map(({ icon, t, s }) => (
              <div key={t} className="group h-full rounded-3xl bg-white p-5 shadow-lift ring-1 ring-black/[0.03]">
                <IconTile icon={icon} tone="orange" />
                <p className="mt-4 font-bold">{t}</p>
                <p className="text-sm text-muted-foreground">{s}</p>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Sectors */}
      <section className="section-y relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-grid-dark mask-fade-y" aria-hidden />
        <div className="container-site">
          <SectionHeader
            eyebrow="Secteurs"
            title={
              <>
                Une solution pour <Hl>chaque métier</Hl>.
              </>
            }
            lead="Chaque activité a ses contraintes. Nous adaptons le matériel, la configuration et le niveau de service."
          />
          <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.05}>
            {sectors.map((s, i) => (
              <div
                key={s.title}
                className={cn(
                  "group relative isolate h-full min-h-[200px] overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift",
                  s.img ? "bg-primary-deep text-white" : "card-premium",
                )}
              >
                {s.img && (
                  <>
                    <img
                      src={photo(s.img, "md")}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[oklch(0.18_0.08_262/0.95)] via-[oklch(0.22_0.09_262/0.7)] to-[oklch(0.22_0.09_262/0.3)]" aria-hidden />
                  </>
                )}
                <div className="relative">
                  <IconTile icon={s.icon} tone={s.img ? "light" : i % 2 ? "orange" : "blue"} />
                  <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
                  <p className={cn("mt-2 text-sm", s.img ? "text-white/80" : "text-muted-foreground")}>{s.text}</p>
                </div>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Process */}
      <section className="relative isolate overflow-hidden bg-deep py-20 text-white noise md:py-28">
        <div className="absolute inset-0 -z-10 bg-dots-light opacity-40 mask-radial" aria-hidden />
        <PixelField light />
        <div className="container-site">
          <SectionHeader
            light
            align="center"
            eyebrow="Méthode"
            title={
              <>
                De la demande à la mise en service, <span className="text-gradient-cta">en 4 étapes.</span>
              </>
            }
          />
          <div className="relative grid gap-6 md:grid-cols-4">
            <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-white/30 to-transparent md:block" aria-hidden />
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12} className="relative text-center">
                <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white text-primary shadow-[0_0_0_8px_oklch(1_0_0/0.06)]">
                  <s.icon className="h-7 w-7" />
                  <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-cta text-xs font-bold text-white">{i + 1}</span>
                </div>
                <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-[16rem] text-sm text-white/70">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Offers */}
      <section className="section-y relative overflow-hidden bg-mesh-blue">
        <div className="container-site">
          <SectionHeader
            align="center"
            eyebrow="Formules"
            title={
              <>
                Choisissez le niveau <Hl>d'accompagnement</Hl>.
              </>
            }
            lead="Chaque formule fait l'objet d'un devis personnalisé selon votre parc et vos sites."
          />
          <div className="grid gap-5 lg:grid-cols-3 lg:items-center">
            {offers.map((o, i) => (
              <Reveal key={o.name} delay={i * 0.1}>
                <div
                  className={cn(
                    "relative overflow-hidden rounded-[32px] p-7 md:p-8",
                    o.tone === "featured" ? "bg-primary-deep text-white shadow-[0_40px_80px_-30px_oklch(0.32_0.113_259.29/0.8)] lg:py-12" : "card-premium",
                  )}
                >
                  {o.tone === "featured" && (
                    <>
                      <div className="absolute inset-0 bg-grid-light opacity-40" aria-hidden />
                      <LogoWatermark light className="-bottom-16 -right-16 w-80" />
                    </>
                  )}
                  <div className="relative">
                    <span className={cn("shimmer inline-block rounded-full px-3 py-1 text-xs font-bold", o.tone === "featured" ? "bg-cta text-white" : "bg-primary-tint text-primary")}>{o.tag}</span>
                    <h3 className="mt-5 text-5xl font-extrabold">{o.name}</h3>
                    <ul className="mt-6 space-y-3">
                      {o.points.map((p) => (
                        <li key={p} className="flex items-start gap-3 text-sm">
                          <CheckCircle2 className={cn("mt-0.5 h-5 w-5 shrink-0", o.tone === "featured" ? "text-cta" : "text-primary")} />
                          <span className={o.tone === "featured" ? "text-white/85" : "text-foreground/80"}>{p}</span>
                        </li>
                      ))}
                    </ul>
                    <AppLink href="/devis" className={btn(o.tone === "featured" ? "cta" : "outline", "md", "mt-8 w-full")}>
                      Demander cette formule <ArrowIcon />
                    </AppLink>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Brands + FAQ */}
      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Eyebrow>Partenaires</Eyebrow>
            <h2 className="display-lg mt-4">
              {getBrands().length} marques <Hl>professionnelles</Hl>
            </h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {getBrands()
                .slice(0, 18)
                .map((b) => (
                  <AppLink
                    key={b.slug}
                    href={`/catalogue?marque=${encodeURIComponent(b.name)}`}
                    className="rounded-xl border border-border bg-white px-4 py-2 font-display text-lg font-bold uppercase text-foreground/60 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:text-primary"
                  >
                    {b.name}
                  </AppLink>
                ))}
            </div>
            <TrustChips className="mt-8" />
            <PixelCluster size={9} assemble className="mt-10 hidden lg:block" />
          </div>
          <div>
            <Eyebrow>Questions des entreprises</Eyebrow>
            <Faq items={faq} className="mt-6" />
          </div>
        </div>
      </section>
      <div className="h-16" />
    </>
  );
}
