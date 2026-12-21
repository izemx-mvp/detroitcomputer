import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Battery,
  Building2,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Laptop,
  Mail,
  Network,
  Printer,
  ScanBarcode,
  ShieldCheck,
  Sparkles,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { z } from "zod";

import { PixelCluster } from "@/components/site/brand";
import { ProductVisual } from "@/components/site/product-visual";
import { AppLink, ArrowIcon, Eyebrow, PageHero, WhatsAppIcon, btn } from "@/components/site/ui";
import { site } from "@/config/site";
import { categories, getProduct, type Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { mailtoUrl, quoteRequestMessage, whatsappUrl, type QuoteRequest } from "@/lib/whatsapp";
import { useHydrated, useQuote } from "@/stores";

export const Route = createFileRoute("/devis")({
  head: () => ({ meta: [{ title: "Demander un devis · Detroit Computer" }] }),
  component: QuotePage,
});

const needs: { value: string; label: string; icon: LucideIcon; text: string }[] = [
  { value: "Postes de travail", label: "Postes de travail", icon: Laptop, text: "PC, portables, écrans" },
  { value: "Impression & numérisation", label: "Impression", icon: Printer, text: "Imprimantes, copieurs, consommables" },
  { value: "Réseau & sécurité", label: "Réseau & sécurité", icon: Network, text: "Wi-Fi, serveurs, caméras" },
  { value: "Point de vente", label: "Point de vente", icon: ScanBarcode, text: "Caisses, tickets, lecteurs" },
  { value: "Énergie & solaire", label: "Énergie", icon: Sun, text: "Onduleurs, solaire, batteries" },
  { value: "Projet complet", label: "Projet complet", icon: Building2, text: "Équiper un bureau, une école" },
];

const phoneRe = /^(?:\+212|00212|0)\s?[5-7](?:[\s.-]?\d{2}){4}$/;

const schema = z.object({
  needType: z.string().min(1, "Choisissez le type de besoin"),
  categories: z.array(z.string()),
  quantity: z.string(),
  budget: z.string(),
  deadline: z.string(),
  details: z.string().trim().min(15, "Décrivez votre besoin en quelques mots (15 caractères minimum)").max(1500, "1 500 caractères maximum"),
  includeList: z.boolean(),
  name: z.string().trim().min(2, "Indiquez votre nom"),
  company: z.string().trim(),
  phone: z.string().trim().regex(phoneRe, "Numéro marocain attendu, par exemple 06 12 34 56 78"),
  email: z.union([z.literal(""), z.string().trim().email("Adresse e-mail invalide")]),
  city: z.string().trim().min(2, "Indiquez votre ville"),
  channel: z.enum(["whatsapp", "email"]),
});

type FormValues = z.infer<typeof schema>;

const steps = [
  { id: 1, title: "Votre besoin", fields: ["needType", "categories", "quantity", "budget", "deadline"] as const },
  { id: 2, title: "Les détails", fields: ["details", "includeList"] as const },
  { id: 3, title: "Vos coordonnées", fields: ["name", "company", "phone", "email", "city", "channel"] as const },
];

function Field({ label, error, children, hint, htmlFor }: { label: string; error?: string | undefined; children: ReactNode; hint?: string; htmlFor?: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-bold text-foreground">
        {label} {hint && <span className="font-normal text-muted-foreground">{hint}</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 text-xs font-semibold text-destructive" role="alert">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputCls = (invalid?: boolean) =>
  cn(
    "h-12 w-full rounded-2xl border bg-background px-4 text-[15px] outline-none transition-all focus:bg-white focus:shadow-[0_0_0_4px_oklch(0.677_0.157_49.42/0.15)]",
    invalid ? "border-destructive/60" : "border-border focus:border-cta/60",
  );

function ChoiceChips({ options, value, onChange, multiple = false }: { options: string[]; value: string | string[]; onChange: (v: string | string[]) => void; multiple?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = multiple ? (value as string[]).includes(o) : value === o;
        return (
          <button
            key={o}
            type="button"
            aria-pressed={active}
            onClick={() => {
              if (multiple) {
                const arr = value as string[];
                onChange(active ? arr.filter((x) => x !== o) : [...arr, o]);
              } else onChange(active ? "" : o);
            }}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-semibold transition-all",
              active ? "border-primary bg-primary text-white shadow-[0_8px_20px_-10px_oklch(0.446_0.168_259.69)]" : "border-border bg-white text-foreground/80 hover:border-primary/40",
            )}
          >
            {active && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
            {o}
          </button>
        );
      })}
    </div>
  );
}

function QuotePage() {
  const hydrated = useHydrated();
  const quoteItems = useQuote((s) => s.items);
  const listLines = useMemo(
    () =>
      hydrated
        ? quoteItems.map((i) => ({ product: getProduct(i.slug), qty: i.qty })).filter((l): l is { product: Product; qty: number } => Boolean(l.product))
        : [],
    [quoteItems, hydrated],
  );
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [sent, setSent] = useState<{ request: QuoteRequest; channel: "whatsapp" | "email" } | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      needType: "",
      categories: [],
      quantity: "",
      budget: "",
      deadline: "",
      details: "",
      includeList: true,
      name: "",
      company: "",
      phone: "",
      email: "",
      city: "Tanger",
      channel: "whatsapp",
    },
  });
  const { register, watch, setValue, trigger, handleSubmit, formState } = form;
  const errors: FieldErrors<FormValues> = formState.errors;
  const values = watch();

  const next = async () => {
    const current = steps[step - 1];
    if (!current) return;
    const ok = await trigger([...current.fields]);
    if (!ok) return;
    setDirection(1);
    setStep((s) => Math.min(3, s + 1));
    window.scrollTo({ top: 220, behavior: "smooth" });
  };
  const prev = () => {
    setDirection(-1);
    setStep((s) => Math.max(1, s - 1));
  };

  const onSubmit = handleSubmit((v) => {
    const request: QuoteRequest = {
      needType: v.needType,
      categories: v.categories,
      quantity: v.quantity,
      budget: v.budget,
      deadline: v.deadline,
      details: v.details,
      company: v.company,
      name: v.name,
      phone: v.phone,
      email: v.email,
      city: v.city,
      ...(v.includeList && listLines.length ? { items: listLines } : {}),
    };
    setSent({ request, channel: v.channel });
    const text = quoteRequestMessage(request);
    if (v.channel === "whatsapp") window.open(whatsappUrl(text), "_blank", "noopener");
    else window.location.href = mailtoUrl(`Demande de devis · ${v.company || v.name}`, text);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const progress = (step / 3) * 100;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Demander un devis" }]}
        eyebrow="Devis gratuit · réponse sous 24h"
        title={
          <>
            Un devis <span className="text-gradient-cta">sur mesure</span>, en 3 étapes.
          </>
        }
        lead="Décrivez votre besoin : nous revenons vers vous avec une offre chiffrée, des alternatives selon votre budget et les délais de livraison."
        aside={
          <div className="hidden gap-3 lg:grid">
            {[
              { icon: Clock, t: "Réponse sous 24h ouvrées" },
              { icon: ShieldCheck, t: "Sans engagement, gratuit" },
              { icon: Sparkles, t: "Alternatives selon le budget" },
            ].map(({ icon: Icon, t }) => (
              <div key={t} className="glass-dark flex items-center gap-3 rounded-2xl px-5 py-4">
                <Icon className="h-5 w-5 text-cta" />
                <span className="font-semibold">{t}</span>
              </div>
            ))}
          </div>
        }
      />

      <section className="container-site relative -mt-10 pb-24">
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="card-premium overflow-hidden">
            {sent ? (
              <SuccessPanel sent={sent} onReset={() => { setSent(null); setStep(1); form.reset(); }} />
            ) : (
              <form onSubmit={onSubmit} noValidate>
                {/* Stepper */}
                <div className="border-b border-border bg-background/60 px-5 pt-6 md:px-8">
                  <ol className="flex items-center gap-2">
                    {steps.map((s) => {
                      const done = step > s.id;
                      const active = step === s.id;
                      return (
                        <li key={s.id} className="flex flex-1 items-center gap-2.5">
                          <span
                            className={cn(
                              "grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold transition-all duration-500",
                              done ? "bg-success text-white" : active ? "bg-cta text-white shadow-[0_0_0_5px_oklch(0.677_0.157_49.42/0.18)]" : "bg-white text-muted-foreground ring-1 ring-border",
                            )}
                          >
                            {done ? <Check className="h-4 w-4" strokeWidth={3} /> : s.id}
                          </span>
                          <span className={cn("hidden text-sm font-bold sm:block", active ? "text-foreground" : "text-muted-foreground")}>{s.title}</span>
                        </li>
                      );
                    })}
                  </ol>
                  <div className="mt-5 h-1 overflow-hidden rounded-full bg-border">
                    <motion.div className="h-full bg-gradient-to-r from-primary to-cta" animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
                  </div>
                </div>

                <div className="relative overflow-hidden px-5 py-8 md:px-8 md:py-10">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={step}
                      custom={direction}
                      initial={{ opacity: 0, x: direction * 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -40 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-7"
                    >
                      {step === 1 && (
                        <>
                          <div>
                            <p className="eyebrow text-cta">Étape 1 sur 3</p>
                            <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Quel est votre besoin ?</h2>
                          </div>
                          <Field label="Type de projet" error={errors.needType?.message}>
                            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                              {needs.map(({ value, label, icon: Icon, text }) => {
                                const active = values.needType === value;
                                return (
                                  <button
                                    key={value}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setValue("needType", value, { shouldValidate: true })}
                                    className={cn(
                                      "group relative cursor-pointer rounded-2xl border p-4 text-left transition-all duration-300",
                                      active ? "border-primary bg-primary-tint shadow-[0_12px_30px_-16px_oklch(0.446_0.168_259.69)]" : "border-border bg-white hover:-translate-y-0.5 hover:border-primary/40",
                                    )}
                                  >
                                    <span className={cn("grid h-10 w-10 place-items-center rounded-xl transition-colors", active ? "bg-primary text-white" : "bg-background text-primary")}>
                                      <Icon className="h-5 w-5" />
                                    </span>
                                    <span className="mt-3 block font-bold">{label}</span>
                                    <span className="mt-0.5 block text-xs text-muted-foreground">{text}</span>
                                    {active && (
                                      <motion.span layoutId="need-check" className="absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-cta text-white">
                                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                      </motion.span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </Field>
                          <Field label="Univers concernés" hint="(facultatif)">
                            <ChoiceChips multiple options={categories.map((c) => c.name)} value={values.categories} onChange={(v) => setValue("categories", v as string[])} />
                          </Field>
                          <div className="grid gap-6 md:grid-cols-3">
                            <Field label="Quantité" hint="(estimation)">
                              <ChoiceChips options={["1 à 5", "6 à 20", "21 à 50", "Plus de 50"]} value={values.quantity} onChange={(v) => setValue("quantity", v as string)} />
                            </Field>
                            <Field label="Budget">
                              <ChoiceChips options={["< 10 000 DH", "10 – 50 000 DH", "50 – 150 000 DH", "> 150 000 DH"]} value={values.budget} onChange={(v) => setValue("budget", v as string)} />
                            </Field>
                            <Field label="Délai">
                              <ChoiceChips options={["Urgent", "Sous 2 semaines", "Ce mois-ci", "Flexible"]} value={values.deadline} onChange={(v) => setValue("deadline", v as string)} />
                            </Field>
                          </div>
                        </>
                      )}

                      {step === 2 && (
                        <>
                          <div>
                            <p className="eyebrow text-cta">Étape 2 sur 3</p>
                            <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Dites-nous en plus</h2>
                          </div>
                          <Field label="Description du besoin" error={errors.details?.message} htmlFor="details">
                            <textarea
                              id="details"
                              rows={6}
                              {...register("details")}
                              placeholder="Ex. : équiper 8 postes de bureautique avec écran 24 pouces, une imprimante réseau couleur et un onduleur pour le serveur."
                              className={cn(inputCls(Boolean(errors.details)), "h-auto py-3 leading-relaxed")}
                            />
                            <p className="mt-1.5 text-right text-xs text-muted-foreground">{values.details.length} / 1 500</p>
                          </Field>
                          {listLines.length > 0 ? (
                            <div className="rounded-2xl border border-border bg-background p-4">
                              <label className="flex cursor-pointer items-center justify-between gap-3">
                                <span className="inline-flex items-center gap-2 text-sm font-bold">
                                  <ClipboardList className="h-4 w-4 text-cta" /> Joindre ma liste de devis ({listLines.length} référence{listLines.length > 1 ? "s" : ""})
                                </span>
                                <input type="checkbox" {...register("includeList")} className="h-5 w-5 accent-[var(--cta)]" />
                              </label>
                              {values.includeList && (
                                <ul className="mt-3 space-y-2">
                                  {listLines.map(({ product, qty }) => (
                                    <li key={product.slug} className="flex items-center gap-3 rounded-xl bg-white p-2">
                                      <ProductVisual product={product} stage="thumb" interactive={false} className="h-10 w-12 shrink-0 rounded-lg" />
                                      <span className="flex-1 truncate text-sm font-semibold">{product.name}</span>
                                      <span className="text-xs font-bold text-muted-foreground">× {qty}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ) : (
                            <p className="rounded-2xl bg-primary-tint px-4 py-3 text-sm text-primary-deep">
                              Astuce : ajoutez des produits à votre{" "}
                              <AppLink href="/liste-devis" className="font-bold underline underline-offset-4">
                                liste de devis
                              </AppLink>{" "}
                              depuis le catalogue pour qu'ils soient joints automatiquement.
                            </p>
                          )}
                        </>
                      )}

                      {step === 3 && (
                        <>
                          <div>
                            <p className="eyebrow text-cta">Étape 3 sur 3</p>
                            <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Où vous répondre ?</h2>
                          </div>
                          <div className="grid gap-5 md:grid-cols-2">
                            <Field label="Nom complet" error={errors.name?.message} htmlFor="name">
                              <input id="name" autoComplete="name" {...register("name")} className={inputCls(Boolean(errors.name))} />
                            </Field>
                            <Field label="Société" hint="(facultatif)" htmlFor="company">
                              <input id="company" autoComplete="organization" {...register("company")} className={inputCls()} />
                            </Field>
                            <Field label="Téléphone" error={errors.phone?.message} htmlFor="phone">
                              <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="06 12 34 56 78" {...register("phone")} className={inputCls(Boolean(errors.phone))} />
                            </Field>
                            <Field label="E-mail" hint="(facultatif)" error={errors.email?.message} htmlFor="email">
                              <input id="email" type="email" autoComplete="email" {...register("email")} className={inputCls(Boolean(errors.email))} />
                            </Field>
                            <Field label="Ville" error={errors.city?.message} htmlFor="city">
                              <input id="city" autoComplete="address-level2" {...register("city")} className={inputCls(Boolean(errors.city))} />
                            </Field>
                            <Field label="Recevoir la demande via">
                              <div className="grid grid-cols-2 gap-2">
                                {(
                                  [
                                    { v: "whatsapp", label: "WhatsApp", icon: <WhatsAppIcon className="h-4 w-4" /> },
                                    { v: "email", label: "E-mail", icon: <Mail className="h-4 w-4" /> },
                                  ] as const
                                ).map((c) => (
                                  <button
                                    key={c.v}
                                    type="button"
                                    aria-pressed={values.channel === c.v}
                                    onClick={() => setValue("channel", c.v)}
                                    className={cn(
                                      "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl border text-sm font-bold transition-all",
                                      values.channel === c.v ? "border-primary bg-primary text-white" : "border-border bg-white hover:border-primary/40",
                                    )}
                                  >
                                    {c.icon} {c.label}
                                  </button>
                                ))}
                              </div>
                            </Field>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Aucune donnée n'est enregistrée sur ce site : votre demande est simplement préparée dans WhatsApp ou votre messagerie, et vous l'envoyez vous-même.
                          </p>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-border bg-background/60 px-5 py-4 md:px-8">
                  {step > 1 ? (
                    <button type="button" onClick={prev} className={btn("ghost", "md")}>
                      <ArrowLeft className="h-4 w-4" /> Retour
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-muted-foreground">Environ 2 minutes</span>
                  )}
                  {step < 3 ? (
                    <button type="button" onClick={next} className={btn("cta", "lg")}>
                      Continuer <ArrowIcon />
                    </button>
                  ) : (
                    <button type="submit" className={btn(values.channel === "whatsapp" ? "whatsapp" : "cta", "lg")}>
                      {values.channel === "whatsapp" ? <WhatsAppIcon className="h-5 w-5" /> : <Mail className="h-5 w-5" />}
                      Envoyer ma demande
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-[28px] bg-deep p-6 text-white">
              <div className="absolute inset-0 bg-grid-light opacity-40" aria-hidden />
              <div className="relative">
                <Eyebrow light>Récapitulatif</Eyebrow>
                <dl className="mt-5 space-y-3 text-sm">
                  {[
                    ["Projet", values.needType],
                    ["Univers", values.categories.join(", ")],
                    ["Quantité", values.quantity],
                    ["Budget", values.budget],
                    ["Délai", values.deadline],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                      <dt className="text-white/55">{k}</dt>
                      <dd className="text-right font-semibold">{v || <span className="text-white/30">—</span>}</dd>
                    </div>
                  ))}
                  {listLines.length > 0 && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-white/55">Liste de devis</dt>
                      <dd className="font-semibold">{formatPrice(listLines.reduce((s, l) => s + l.product.price * l.qty, 0))}</dd>
                    </div>
                  )}
                </dl>
                <PixelCluster size={6} tone="light" className="mt-6 opacity-70" />
              </div>
            </div>
            <div className="rounded-[28px] bg-white p-6 shadow-soft">
              <p className="font-bold">Vous préférez en parler ?</p>
              <p className="mt-1 text-sm text-muted-foreground">{site.hours}</p>
              <div className="mt-4 grid gap-2">
                <a href={`tel:${site.phoneHref}`} className={btn("outline", "md")}>
                  Appeler le {site.phone}
                </a>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className={btn("whatsapp", "md")}>
                  <WhatsAppIcon className="h-4 w-4" /> {site.whatsappDisplay}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <div className="h-12" />
    </>
  );
}

function SuccessPanel({ sent, onReset }: { sent: { request: QuoteRequest; channel: "whatsapp" | "email" }; onReset: () => void }) {
  const text = quoteRequestMessage(sent.request);
  return (
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="relative overflow-hidden px-6 py-12 text-center md:px-12 md:py-16">
      <div className="absolute inset-0 bg-dots-dark opacity-40 mask-radial" aria-hidden />
      <motion.div
        initial={{ scale: 0, rotate: -40 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
        className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-success text-white shadow-[0_20px_40px_-12px_oklch(0.6_0.13_155)]"
      >
        <CheckCircle2 className="h-10 w-10" />
      </motion.div>
      <h2 className="relative mt-6 text-4xl font-extrabold">Votre demande est prête</h2>
      <p className="relative mx-auto mt-3 max-w-md text-muted-foreground">
        {sent.channel === "whatsapp"
          ? "WhatsApp s'est ouvert avec votre demande rédigée : il ne reste qu'à l'envoyer. Si rien ne s'est ouvert, utilisez le bouton ci-dessous."
          : "Votre messagerie s'est ouverte avec la demande rédigée. Si rien ne s'est ouvert, utilisez un des boutons ci-dessous."}
      </p>
      <div className="relative mt-8 flex flex-wrap justify-center gap-3">
        <a href={whatsappUrl(text)} target="_blank" rel="noreferrer" className={btn("whatsapp", "lg")}>
          <WhatsAppIcon className="h-5 w-5" /> Ouvrir WhatsApp
        </a>
        <a href={mailtoUrl(`Demande de devis · ${sent.request.company || sent.request.name}`, text)} className={btn("primary", "lg")}>
          <Mail className="h-5 w-5" /> Envoyer par e-mail
        </a>
      </div>
      <details className="relative mx-auto mt-8 max-w-lg rounded-2xl bg-background p-4 text-left text-sm">
        <summary className="cursor-pointer font-bold text-primary">Voir le message</summary>
        <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-muted-foreground">{text}</pre>
      </details>
      <button type="button" onClick={onReset} className="relative mt-6 cursor-pointer text-sm font-bold text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
        Faire une nouvelle demande
      </button>
    </motion.div>
  );
}
