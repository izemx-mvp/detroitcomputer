import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FileText, Mail, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { PageHero } from "@/components/site/ui";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/cgv")({
  head: () => ({ meta: [{ title: "Conditions générales de vente · Detroit Computer" }] }),
  component: TermsPage,
});

const articles: { id: string; title: string; body: string[] }[] = [
  {
    id: "objet",
    title: "Objet",
    body: [
      `Les présentes conditions générales de vente régissent les ventes de matériel informatique, de logiciels, de consommables et de prestations associées réalisées par ${site.name}, dont le showroom est situé ${site.address}.`,
      "Toute commande implique l'acceptation sans réserve des présentes conditions, qui prévalent sur tout autre document, sauf accord écrit contraire.",
    ],
  },
  {
    id: "commande",
    title: "Commande",
    body: [
      "Le site présente le catalogue et permet de préparer une commande ou une demande de devis. La commande est transmise par WhatsApp, par e-mail, par téléphone ou au showroom.",
      "La vente n'est conclue qu'après confirmation par notre équipe de la disponibilité, du délai, des frais de livraison éventuels et du mode de paiement.",
    ],
  },
  {
    id: "prix",
    title: "Prix",
    body: [
      "Les prix sont indiqués en dirhams marocains toutes taxes comprises (TTC). Ils peuvent évoluer, notamment en fonction des tarifs des fournisseurs ; le prix applicable est celui confirmé lors de la validation de la commande.",
      "Les frais de livraison, lorsqu'ils s'appliquent, sont communiqués avant la validation.",
    ],
  },
  {
    id: "paiement",
    title: "Paiement",
    body: [
      "Le paiement s'effectue en espèces, par virement, par chèque ou, pour les clients professionnels, sur facture après validation du devis. Aucun paiement n'est effectué sur le site.",
      "Pour les produits sur commande, un acompte peut être demandé.",
    ],
  },
  {
    id: "livraison",
    title: "Livraison",
    body: [
      "Les produits sont livrés à l'adresse indiquée par le client, partout au Maroc, dans un délai indicatif de 24 à 72 heures ouvrées pour les produits en stock. Le retrait au showroom est possible.",
      "Le client vérifie l'état du colis à la réception et signale toute anomalie au livreur ainsi qu'à notre équipe dans les 48 heures.",
    ],
  },
  {
    id: "retours",
    title: "Retours",
    body: [
      "Un produit non ouvert, dans son emballage d'origine, peut être retourné dans les 7 jours suivant sa réception. Le remboursement ou l'avoir intervient après contrôle du produit.",
      "Ne peuvent être repris : les logiciels et licences activés, les consommables ouverts et les produits commandés spécifiquement pour le client.",
    ],
  },
  {
    id: "garantie",
    title: "Garantie",
    body: [
      "Les produits neufs bénéficient de la garantie du constructeur, dont la durée est indiquée sur chaque fiche produit. Les produits reconditionnés bénéficient d'une garantie atelier de 6 mois.",
      "La garantie ne couvre pas les dommages résultant d'une mauvaise utilisation, d'une chute, d'une surtension non protégée ou d'une intervention non autorisée.",
    ],
  },
  {
    id: "donnees",
    title: "Données personnelles",
    body: [
      "Le site ne collecte ni ne stocke de données personnelles sur un serveur. Le panier, les favoris et la liste de devis sont enregistrés uniquement dans le navigateur de l'utilisateur.",
      "Les informations transmises par WhatsApp ou par e-mail sont utilisées exclusivement pour traiter la demande, conformément à la loi 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel.",
    ],
  },
  {
    id: "litiges",
    title: "Litiges",
    body: [
      "Les présentes conditions sont soumises au droit marocain. En cas de différend, une solution amiable sera recherchée en priorité ; à défaut, les tribunaux compétents de Tanger seront saisis.",
    ],
  },
];

function TermsPage() {
  const [active, setActive] = useState(articles[0]!.id);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    articles.forEach((a) => {
      const el = document.getElementById(a.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <PageHero
        variant="mesh"
        crumbs={[{ label: "Conditions générales de vente" }]}
        eyebrow="Informations légales"
        title={
          <>
            Conditions générales <span className="text-gradient-cta">de vente</span>
          </>
        }
        lead="Les règles qui encadrent vos commandes, livraisons, retours et garanties, écrites le plus simplement possible."
      />
      <section className="container-site relative -mt-8 pb-24">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <nav aria-label="Sommaire" className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:block lg:space-y-1 lg:overflow-visible lg:rounded-3xl lg:bg-white lg:p-4 lg:shadow-soft">
              {articles.map((a, i) => (
                <a
                  key={a.id}
                  href={`#${a.id}`}
                  className={cn(
                    "relative flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                    active === a.id ? "text-primary" : "bg-white text-foreground/70 hover:text-primary lg:bg-transparent",
                  )}
                >
                  {active === a.id && <motion.span layoutId="toc" className="absolute inset-0 rounded-xl bg-primary-tint" />}
                  <span className="relative font-display text-base font-bold text-cta">{String(i + 1).padStart(2, "0")}</span>
                  <span className="relative">{a.title}</span>
                </a>
              ))}
            </div>
          </nav>
          <div className="card-premium min-w-0 p-5 md:p-12">
            <div className="mb-10 flex items-center gap-3 rounded-2xl bg-background p-4 text-sm text-muted-foreground">
              <FileText className="h-5 w-5 shrink-0 text-primary" />
              Applicables à toute commande passée auprès de {site.name}.
            </div>
            <div className="space-y-12">
              {articles.map((a, i) => (
                <article key={a.id} id={a.id} className="scroll-mt-32">
                  <h2 className="flex items-baseline gap-4 text-3xl font-extrabold md:text-4xl">
                    <span className="font-display text-xl text-cta">Art. {i + 1}</span>
                    {a.title}
                  </h2>
                  <div className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
                    {a.body.map((p) => (
                      <p key={p.slice(0, 32)}>{p}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-14 grid gap-3 rounded-3xl bg-deep p-4 text-white sm:grid-cols-2 sm:p-6">
              <a href={`tel:${site.phoneHref}`} className="flex min-w-0 items-center gap-3 break-all rounded-2xl bg-white/10 p-4 text-sm hover:bg-white/15 sm:text-base">
                <Phone className="h-5 w-5 text-cta" /> {site.phone}
              </a>
              <a href={`mailto:${site.contactEmail}`} className="flex min-w-0 items-center gap-3 break-all rounded-2xl bg-white/10 p-4 text-sm hover:bg-white/15 sm:text-base">
                <Mail className="h-5 w-5 text-cta" /> {site.contactEmail}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
