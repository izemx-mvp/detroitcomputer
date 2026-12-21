import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, Facebook, Linkedin, Mail, MapPin, Navigation, Phone, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { PixelField } from "@/components/site/brand";
import { Reveal, Stagger } from "@/components/site/motion";
import { Eyebrow, PageHero, WhatsAppIcon, btn } from "@/components/site/ui";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { mailtoUrl, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact · Detroit Computer" }] }),
  component: ContactPage,
});

const subjects = ["Question produit", "Commande en cours", "Devis entreprise", "SAV & garantie", "Autre"] as const;

const schema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom"),
  phone: z.string().trim().regex(/^(?:\+212|00212|0)\s?[5-7](?:[\s.-]?\d{2}){4}$/, "Numéro marocain attendu, par exemple 06 12 34 56 78"),
  email: z.union([z.literal(""), z.string().trim().email("Adresse e-mail invalide")]),
  subject: z.enum(subjects),
  message: z.string().trim().min(10, "Votre message est un peu court (10 caractères minimum)"),
});
type Values = z.infer<typeof schema>;

function ContactPage() {
  const [sent, setSent] = useState<"whatsapp" | "email" | null>(null);
  const { register, handleSubmit, watch, setValue, formState } = useForm<Values>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", email: "", subject: "Question produit", message: "" },
  });
  const subject = watch("subject");
  const errors = formState.errors;

  const build = (v: Values) =>
    [`Bonjour Detroit Computer,`, ``, `Objet : ${v.subject}`, ``, v.message, ``, `${v.name}`, `Tél. : ${v.phone}`, ...(v.email ? [`E-mail : ${v.email}`] : [])].join("\n");

  const submit = (channel: "whatsapp" | "email") =>
    handleSubmit((v) => {
      const text = build(v);
      if (channel === "whatsapp") window.open(whatsappUrl(text), "_blank", "noopener");
      else window.location.href = mailtoUrl(`${v.subject} · ${v.name}`, text, site.contactEmail);
      setSent(channel);
    });

  const input = (invalid?: boolean) =>
    cn(
      "h-12 w-full rounded-2xl border bg-background px-4 text-[15px] outline-none transition-all focus:bg-white focus:shadow-[0_0_0_4px_oklch(0.677_0.157_49.42/0.15)]",
      invalid ? "border-destructive/60" : "border-border focus:border-cta/60",
    );

  const channels = [
    { icon: Phone, label: "Téléphone", value: site.phone, href: `tel:${site.phoneHref}`, tone: "bg-primary text-white", sub: site.hours },
    { icon: null, label: "WhatsApp", value: site.whatsappDisplay, href: whatsappUrl("Bonjour Detroit Computer,"), tone: "bg-[#1FAF55] text-white", sub: "Réponse rapide" },
    { icon: Mail, label: "Commercial", value: site.commercialEmail, href: `mailto:${site.commercialEmail}`, tone: "bg-cta text-white", sub: "Devis & commandes" },
    { icon: Mail, label: "Contact", value: site.contactEmail, href: `mailto:${site.contactEmail}`, tone: "bg-primary-deep text-white", sub: "Questions générales" },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="On vous répond"
        title={
          <>
            Parlons de votre <span className="text-gradient-cta">projet.</span>
          </>
        }
        lead="Par téléphone, WhatsApp, e-mail ou directement au showroom : choisissez le canal qui vous arrange."
      />

      <section className="relative z-10 -mt-12">
        <div className="container-site">
          <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex h-full items-center gap-4 rounded-3xl bg-white p-5 shadow-lift ring-1 ring-black/[0.03] transition-all hover:-translate-y-1"
              >
                <span className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-transform group-hover:scale-110 group-hover:-rotate-6", c.tone)}>
                  {c.icon ? <c.icon className="h-5 w-5" /> : <WhatsAppIcon className="h-5 w-5" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">{c.label}</span>
                  <span className="block truncate font-bold">{c.value}</span>
                  <span className="block text-xs text-muted-foreground">{c.sub}</span>
                </span>
              </a>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="card-premium p-6 md:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-success text-white">
                    <CheckCircle2 className="h-10 w-10" />
                  </span>
                  <h2 className="mt-6 text-4xl font-extrabold">Message prêt à partir</h2>
                  <p className="mx-auto mt-3 max-w-md text-muted-foreground">
                    {sent === "whatsapp" ? "WhatsApp s'est ouvert avec votre message : il ne reste qu'à l'envoyer." : "Votre messagerie s'est ouverte avec votre message rédigé."}
                  </p>
                  <button type="button" onClick={() => setSent(null)} className={btn("outline", "md", "mt-8")}>
                    Écrire un autre message
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={submit("whatsapp")} className="space-y-5" exit={{ opacity: 0 }}>
                  <div>
                    <Eyebrow>Formulaire</Eyebrow>
                    <h2 className="display-md mt-3">Écrivez-nous</h2>
                  </div>
                  <div>
                    <p className="mb-2 text-sm font-bold">Objet</p>
                    <div className="flex flex-wrap gap-2">
                      {subjects.map((s) => (
                        <button
                          key={s}
                          type="button"
                          aria-pressed={subject === s}
                          onClick={() => setValue("subject", s)}
                          className={cn(
                            "cursor-pointer rounded-full border px-3.5 py-2 text-sm font-semibold transition-all",
                            subject === s ? "border-primary bg-primary text-white" : "border-border bg-white hover:border-primary/40",
                          )}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="mb-2 block text-sm font-bold">Nom</label>
                      <input id="c-name" autoComplete="name" {...register("name")} className={input(Boolean(errors.name))} />
                      {errors.name && <p className="mt-1.5 text-xs font-semibold text-destructive">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="mb-2 block text-sm font-bold">Téléphone</label>
                      <input id="c-phone" type="tel" autoComplete="tel" placeholder="06 12 34 56 78" {...register("phone")} className={input(Boolean(errors.phone))} />
                      {errors.phone && <p className="mt-1.5 text-xs font-semibold text-destructive">{errors.phone.message}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-2 block text-sm font-bold">
                      E-mail <span className="font-normal text-muted-foreground">(facultatif)</span>
                    </label>
                    <input id="c-email" type="email" autoComplete="email" {...register("email")} className={input(Boolean(errors.email))} />
                    {errors.email && <p className="mt-1.5 text-xs font-semibold text-destructive">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-msg" className="mb-2 block text-sm font-bold">Message</label>
                    <textarea id="c-msg" rows={5} {...register("message")} className={cn(input(Boolean(errors.message)), "h-auto py-3")} />
                    {errors.message && <p className="mt-1.5 text-xs font-semibold text-destructive">{errors.message.message}</p>}
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button type="submit" className={btn("whatsapp", "lg", "flex-1")}>
                      <WhatsAppIcon className="h-5 w-5" /> Envoyer sur WhatsApp
                    </button>
                    <button type="button" onClick={submit("email")} className={btn("primary", "lg", "flex-1")}>
                      <Send className="h-4 w-4" /> Envoyer par e-mail
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col overflow-hidden rounded-[32px] bg-deep text-white">
            <div className="relative p-7 md:p-9">
              <PixelField light />
              <Eyebrow light>Showroom & atelier</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-bold">Detroit Computer Tanger</h2>
              <ul className="mt-6 space-y-3 text-white/85">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cta" /> {site.address}
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-cta" /> {site.hours}
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                <a href={site.maps} target="_blank" rel="noreferrer" className={btn("cta", "md")}>
                  <Navigation className="h-4 w-4" /> Itinéraire
                </a>
                <a href={site.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className={btn("outline-light", "md", "w-11 px-0")}>
                  <Facebook className="h-4 w-4" />
                </a>
                <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={btn("outline-light", "md", "w-11 px-0")}>
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
            <div className="relative min-h-[300px] flex-1">
              <iframe title="Plan d'accès Detroit Computer" src={site.mapEmbed} loading="lazy" className="absolute inset-0 h-full w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Reveal>
        </div>
      </section>
      <div className="h-16" />
    </>
  );
}
