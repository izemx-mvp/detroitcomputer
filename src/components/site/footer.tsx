import { ArrowUp, Clock, Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react";

import { navItems, site } from "@/config/site";
import { categories } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { Logo, LogoWatermark, PixelCluster, PixelField } from "./brand";
import { Magnetic, Reveal } from "./motion";
import { AppLink, ArrowIcon, Hl, WhatsAppIcon, btn } from "./ui";

/** Big closing call-to-action shown above the footer on every page. */
export function CtaBand({
  title,
  text,
  className,
}: {
  title?: React.ReactNode;
  text?: string;
  className?: string | undefined;
}) {
  return (
    <section className={cn("relative z-10", className)}>
      <Reveal className="container-site">
        <div className="relative isolate overflow-hidden rounded-[32px] bg-cta px-6 py-12 text-white shadow-[0_40px_80px_-30px_oklch(0.607_0.153_47.87/0.8)] md:px-14 md:py-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_120%_at_100%_0%,oklch(0.78_0.15_65),transparent_60%),radial-gradient(60%_100%_at_0%_100%,oklch(0.55_0.16_40),transparent_60%)]" />
          <div className="absolute inset-0 -z-10 bg-dots-light opacity-50 mask-radial" />
          <PixelCluster size={14} tone="light" className="absolute -right-6 -top-4 hidden opacity-40 md:block" />
          <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="eyebrow text-white/85">
                <span className="inline-block h-2 w-2 rounded-[2px] bg-white" /> Un projet d'équipement ?
              </p>
              <h2 className="display-lg mt-4 text-balance">
                {title ?? (
                  <>
                    Un devis clair, <span className="text-primary-deep">sous 24h.</span>
                  </>
                )}
              </h2>
              <p className="mt-4 max-w-xl text-white/85 md:text-lg">
                {text ?? "Parc informatique, impression, réseau ou point de vente : décrivez votre besoin, on vous répond avec une offre chiffrée et des alternatives."}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <Magnetic>
                <AppLink href="/devis" className={btn("light", "lg", "w-full sm:w-auto")}>
                  Demander un devis <ArrowIcon />
                </AppLink>
              </Magnetic>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className={btn("outline-light", "lg", "w-full border-white/40 sm:w-auto")}
              >
                <WhatsAppIcon className="h-5 w-5" /> {site.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative isolate -mt-24 overflow-hidden bg-deep pt-36 text-white noise">
      <div className="absolute inset-0 -z-10 bg-grid-light opacity-60 mask-fade-y" aria-hidden />
      <PixelField light />
      <LogoWatermark light className="-bottom-24 -right-24 w-[720px] max-w-none" />

      <div className="container-site relative">
        <div className="grid gap-12 pb-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <div className="inline-flex rounded-2xl bg-white p-3 shadow-xl">
              <Logo className="h-14" />
            </div>
            <p className="mt-6 max-w-sm text-white/70">{site.description}</p>
            <div className="mt-6 space-y-3 text-sm">
              <a href={site.maps} target="_blank" rel="noreferrer" className="flex items-start gap-3 text-white/80 hover:text-white">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cta" /> {site.address}
              </a>
              <a href={`tel:${site.phoneHref}`} className="flex items-center gap-3 text-white/80 hover:text-white">
                <Phone className="h-4 w-4 text-cta" /> {site.phone}
              </a>
              <a href={`mailto:${site.contactEmail}`} className="flex items-center gap-3 text-white/80 hover:text-white">
                <Mail className="h-4 w-4 text-cta" /> {site.contactEmail}
              </a>
              <p className="flex items-center gap-3 text-white/80">
                <Clock className="h-4 w-4 text-cta" /> {site.hours}
              </p>
            </div>
            <div className="mt-6 flex gap-2">
              {[
                { href: site.facebook, icon: Facebook, label: "Facebook" },
                { href: site.linkedin, icon: Linkedin, label: "LinkedIn" },
                { href: `https://wa.me/${site.whatsapp}`, icon: null, label: "WhatsApp" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 transition-all hover:-translate-y-1 hover:bg-cta"
                >
                  {s.icon ? <s.icon className="h-[18px] w-[18px]" /> : <WhatsAppIcon className="h-[18px] w-[18px]" />}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-cta">Catalogue</h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm sm:grid-cols-1">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <AppLink href={`/categorie/${c.slug}`} className="link-underline text-white/75 hover:text-white">
                      {c.name}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-cta">Detroit Computer</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[...navItems, { label: "Demander un devis", to: "/devis" }].map((n) => (
                  <li key={n.to}>
                    <AppLink href={n.to} className="link-underline text-white/75 hover:text-white">
                      {n.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-cta">Aide</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: "Livraison & retours", to: "/livraison" },
                  { label: "Conditions générales", to: "/cgv" },
                  { label: "Mon panier", to: "/panier" },
                  { label: "Mes favoris", to: "/favoris" },
                  { label: "Ma liste de devis", to: "/liste-devis" },
                ].map((n) => (
                  <li key={n.to}>
                    <AppLink href={n.to} className="link-underline text-white/75 hover:text-white">
                      {n.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden border-t border-white/10 py-10">
          <p className="font-display text-[15vw] font-extrabold leading-[0.8] tracking-tight text-white/[0.06] lg:text-[11.5rem]" aria-hidden>
            DETROIT COMPUTER
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} Detroit Computer · Tanger, Maroc. Tous droits réservés.</p>
          <div className="flex items-center gap-5">
            <AppLink href="/cgv" className="hover:text-white">CGV</AppLink>
            <AppLink href="/livraison" className="hover:text-white">Livraison</AppLink>
            <a href="#top" className="inline-flex items-center gap-1.5 hover:text-white">
              Haut de page <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { Hl, ArrowIcon };
