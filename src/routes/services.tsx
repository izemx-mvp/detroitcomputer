import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Cpu, Headset, MapPin, PackageCheck, ShieldCheck, Truck, Wrench } from "lucide-react";

import { PixelCluster } from "@/components/site/brand";

import { Marquee, Reveal, Tilt } from "@/components/site/motion";
import { AppLink, ArrowIcon, Eyebrow, Faq, Hl, IconTile, PageHero, PhotoFrame, SectionHeader, WhatsAppIcon, btn } from "@/components/site/ui";
import { categoryPhoto, photo } from "@/lib/images";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [{ title: "Services · Detroit Computer" }] }),
  component: ServicesPage,
});

type Service = {
  icon: typeof Wrench;
  eyebrow: string;
  title: string;
  text: string;
  points: string[];
  img: string;
  imgAlt: string;
  tone: "blue" | "orange" | "deep";
};

const services: Service[] = [
  {
    icon: Headset,
    eyebrow: "Avant l'achat",
    title: "Conseil & choix du matériel",
    text: "Bureautique, création, gaming, comptoir ou salle de classe : on part de votre usage pour recommander la bonne configuration, sans surdimensionner.",
    points: ["Comparatif de références et alternatives", "Compatibilité consommables et logiciels", "Dimensionnement onduleurs et solaire"],
    img: photo("about-store", "md"),
    imgAlt: "Showroom Detroit Computer avec ordinateurs en démonstration",
    tone: "blue",
  },
  {
    icon: Wrench,
    eyebrow: "Sur site",
    title: "Installation & mise en réseau",
    text: "Nos techniciens installent et configurent vos postes, imprimantes réseau, Wi-Fi, caméras, téléphonie IP et caisses, puis vérifient que tout fonctionne ensemble.",
    points: ["Câblage, baie et points d'accès Wi-Fi", "Partage d'imprimantes et scanners", "Vidéosurveillance et accès à distance"],
    img: photo("b2b-server-room", "md"),
    imgAlt: "Baie réseau câblée avec switchs et serveurs",
    tone: "deep",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Après l'achat",
    title: "Maintenance & SAV",
    text: "Diagnostic en atelier à Tanger, gestion des garanties constructeur et contrats de maintenance préventive pour les parcs professionnels.",
    points: ["Diagnostic et réparation en atelier", "Suivi des retours sous garantie", "Nettoyage, mises à jour et sauvegardes"],
    img: photo("services-support"),
    imgAlt: "Ordinateur portable ouvert sur le plan de travail de l'atelier",
    tone: "orange",
  },
  {
    icon: PackageCheck,
    eyebrow: "Petit budget",
    title: "Reconditionné contrôlé",
    text: "Des PC professionnels reconditionnés par notre atelier : testés, nettoyés, réinstallés et garantis 6 mois, pour équiper un bureau à moindre coût.",
    points: ["Tests matériels complets", "Système réinstallé et à jour", "Garantie atelier 6 mois"],
    img: categoryPhoto("ordinateurs") ?? photo("b2b-office", "md"),
    imgAlt: "Ordinateur portable et tablette sur fond clair",
    tone: "blue",
  },
];

const faq = [
  { q: "Quel est le délai d'intervention ?", a: "À Tanger, nous intervenons généralement sous 24 à 48h ouvrées. Les clients sous contrat de maintenance bénéficient d'une intervention prioritaire." },
  { q: "Réparez-vous du matériel acheté ailleurs ?", a: "Oui, notre atelier diagnostique tout ordinateur, imprimante ou onduleur. Un devis de réparation vous est remis avant toute intervention." },
  { q: "Les installations sont-elles facturées ?", a: "Elles font l'objet d'un devis selon le nombre de postes et la complexité. Pour un projet complet, l'installation est chiffrée avec le matériel." },
];

function ServicesPage() {
  return (
    <>
      <PageHero
        variant="mesh"
        crumbs={[{ label: "Services" }]}
        eyebrow="Atelier & intervention"
        title={
          <>
            Le matériel, <span className="text-gradient-cta">et tout ce qui va avec.</span>
          </>
        }
        lead="Conseil, installation, maintenance, reconditionnement : notre équipe technique basée à Tanger vous accompagne bien au-delà de la vente."
        aside={
          <Tilt max={5} className="relative mx-auto w-full max-w-lg">
            <PhotoFrame src={photo("services-support")} alt="Poste de réparation de l'atelier : ordinateur ouvert et outillage" priority className="aspect-[4/3]" />
            <span className="absolute -bottom-4 left-6 rounded-2xl bg-cta px-4 py-2 text-sm font-bold text-white shadow-lg">Intervention 24–48h</span>
            <PixelCluster size={7} assemble className="absolute -right-3 -top-3 hidden sm:block" />
          </Tilt>
        }
      >
        <div className="flex flex-wrap gap-3">
          <AppLink href="/devis" className={btn("cta", "lg")}>
            Planifier une intervention <ArrowIcon />
          </AppLink>
          <a href={`tel:${site.phoneHref}`} className={btn("outline", "lg")}>
            {site.phone}
          </a>
        </div>
      </PageHero>

      <div className="border-y border-border bg-white py-5">
        <Marquee duration={35}>
          {["Installation", "Configuration", "Réseau Wi-Fi", "Vidéosurveillance", "Maintenance", "Diagnostic", "Reconditionnement", "Sauvegarde", "Onduleurs", "Point de vente"].map((t) => (
            <span key={t} className="mx-6 inline-flex items-center gap-6 font-display text-3xl font-extrabold uppercase text-foreground/15">
              {t} <span className="h-3 w-3 rounded-[3px] bg-cta" />
            </span>
          ))}
        </Marquee>
      </div>

      <section className="section-y">
        <div className="container-site space-y-6 md:space-y-10">
          {services.map((s, i) => {
            const dark = s.tone === "deep";
            return (
              <Reveal key={s.title}>
                <article
                  className={cn(
                    "group relative grid items-center gap-8 overflow-hidden rounded-[36px] p-6 md:p-12 lg:grid-cols-2",
                    dark ? "bg-deep text-white noise" : s.tone === "orange" ? "bg-mesh-orange" : "bg-mesh-blue",
                  )}
                >
                  <div className={cn("absolute inset-0", dark ? "bg-grid-light opacity-40" : "bg-grid-dark opacity-60 mask-radial")} aria-hidden />
                  <div className={cn("relative", i % 2 === 1 && "lg:order-2")}>
                    <div className="flex items-center gap-3">
                      <IconTile icon={s.icon} tone={dark ? "light" : s.tone === "orange" ? "orange" : "blue"} />
                      <Eyebrow light={dark}>{s.eyebrow}</Eyebrow>
                    </div>
                    <h2 className="display-lg mt-6">{s.title}</h2>
                    <p className={cn("mt-4 max-w-lg md:text-lg", dark ? "text-white/75" : "text-muted-foreground")}>{s.text}</p>
                    <ul className="mt-6 space-y-2.5">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-center gap-3">
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-cta" />
                          <span className={dark ? "text-white/85" : "text-foreground/85"}>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={cn("relative", i % 2 === 1 && "lg:order-1")}>
                    <PhotoFrame
                      src={s.img}
                      alt={s.imgAlt}
                      className={cn("aspect-[4/3]", dark && "ring-white/15")}
                      imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-16 md:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeader
              className="!mb-8"
              eyebrow="Zone d'intervention"
              title={
                <>
                  Basés à <Hl>Tanger</Hl>, livrés partout.
                </>
              }
              lead="Installations et dépannages sur site à Tanger et dans sa région. Livraison du matériel dans tout le Maroc."
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: MapPin, t: "Sur site", s: "Tanger, Tétouan, Larache et région" },
                { icon: Truck, t: "Livraison", s: "Tout le Maroc en 24–72h" },
                { icon: Cpu, t: "Atelier", s: "Diagnostic au showroom de Jirari" },
                { icon: Headset, t: "À distance", s: "Assistance logicielle par téléphone" },
              ].map(({ icon, t, s }) => (
                <div key={t} className="group flex items-start gap-3 rounded-2xl border border-border p-4">
                  <IconTile icon={icon} className="h-10 w-10" />
                  <div>
                    <p className="font-bold">{t}</p>
                    <p className="text-sm text-muted-foreground">{s}</p>
                  </div>
                </div>
              ))}
            </div>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className={btn("whatsapp", "md", "mt-8")}>
              <WhatsAppIcon className="h-4 w-4" /> Décrire une panne
            </a>
            <PixelCluster size={8} assemble className="mt-10 hidden lg:block" />
          </div>
          <div>
            <Eyebrow>Questions fréquentes</Eyebrow>
            <Faq items={faq} className="mt-6" />
          </div>
        </div>
      </section>
      <div className="h-16" />
    </>
  );
}
