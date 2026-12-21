import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { site } from "@/config/site";
import { searchProducts, type Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { genericWhatsappText, whatsappUrl } from "@/lib/whatsapp";
import { useUi } from "@/stores";
import { ProductVisual } from "./product-visual";
import { AppLink, WhatsAppIcon } from "./ui";

/* ------------------------------------------------------------------ */
/* Knowledge base (static, no network)                                 */
/* ------------------------------------------------------------------ */

type Intent = { id: string; label: string; keywords: string[]; answer: string; link?: { href: string; label: string } };

const intents: Intent[] = [
  {
    id: "livraison",
    label: "Livraison",
    keywords: ["livraison", "livrer", "délai", "delai", "expédition", "expedition", "envoi", "recevoir", "transport"],
    answer:
      "Nous livrons partout au Maroc en 24 à 72h ouvrées. À Tanger, la livraison est souvent possible le jour même pour les produits en stock, et elle est offerte dès 3 000 DH d'achat. Vous pouvez aussi retirer votre commande à notre showroom de Jirari.",
    link: { href: "/livraison", label: "Livraison & retours" },
  },
  {
    id: "paiement",
    label: "Paiement",
    keywords: ["paiement", "payer", "carte", "virement", "chèque", "cheque", "espèces", "especes", "facture", "crédit", "credit"],
    answer:
      "Vous pouvez régler par virement bancaire, chèque, espèces à la livraison ou au showroom. Les entreprises et administrations peuvent payer sur facture après validation du devis, avec facture conforme (ICE, IF, RC).",
  },
  {
    id: "garantie",
    label: "Garantie & SAV",
    keywords: ["garantie", "sav", "panne", "réparation", "reparation", "retour", "échange", "echange", "défaut", "defaut"],
    answer:
      "Tous nos produits neufs sont garantis constructeur (1 an minimum, 2 ans sur certaines marques). Les produits reconditionnés sont garantis 6 mois. Notre atelier à Tanger prend en charge le diagnostic et le suivi SAV.",
    link: { href: "/services", label: "Nos services" },
  },
  {
    id: "devis",
    label: "Devis entreprise",
    keywords: ["devis", "entreprise", "société", "societe", "professionnel", "pro", "quantité", "quantite", "école", "ecole", "administration", "marché", "marche"],
    answer:
      "Pour un équipement de plusieurs postes ou un projet complet, remplissez notre formulaire de devis en 3 étapes : vous recevez une offre chiffrée sous 24h ouvrées, avec des alternatives selon votre budget.",
    link: { href: "/devis", label: "Demander un devis" },
  },
  {
    id: "horaires",
    label: "Horaires & adresse",
    keywords: ["horaire", "heure", "ouvert", "adresse", "showroom", "magasin", "boutique", "où", "ou se trouve", "localisation", "tanger"],
    answer: `Notre showroom est au ${site.address}. Horaires : ${site.hours}. Téléphone : ${site.phone}.`,
    link: { href: "/contact", label: "Plan & contact" },
  },
  {
    id: "reconditionne",
    label: "Reconditionné",
    keywords: ["reconditionné", "reconditionne", "occasion", "pas cher", "petit budget"],
    answer:
      "Nos PC reconditionnés sont testés, nettoyés et réinstallés par notre atelier, avec une garantie de 6 mois. Une solution idéale pour équiper un bureau à petit budget.",
    link: { href: "/catalogue?etat=Reconditionn%C3%A9", label: "Voir les reconditionnés" },
  },
  {
    id: "installation",
    label: "Installation",
    keywords: ["installation", "installer", "configurer", "configuration", "réseau", "reseau", "maintenance", "câblage", "cablage", "caméra", "camera"],
    answer:
      "Notre équipe technique installe et configure vos postes, imprimantes, réseaux Wi-Fi, caméras et onduleurs, à Tanger et dans la région. Des contrats de maintenance sont disponibles pour les entreprises.",
    link: { href: "/services", label: "Découvrir nos services" },
  },
];

const quickReplies = [
  { id: "search", label: "Trouver un produit" },
  ...intents.slice(0, 5).map((i) => ({ id: i.id, label: i.label })),
  { id: "human", label: "Parler à un conseiller" },
];

function normalize(text: string) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function matchIntent(text: string): Intent | undefined {
  const t = normalize(text);
  let best: { intent: Intent; score: number } | undefined;
  for (const intent of intents) {
    const score = intent.keywords.reduce((s, k) => (t.includes(normalize(k)) ? s + k.length : s), 0);
    if (score > 0 && (!best || score > best.score)) best = { intent, score };
  }
  return best?.intent;
}

/* ------------------------------------------------------------------ */
/* Messages                                                            */
/* ------------------------------------------------------------------ */

type Msg =
  | { id: number; from: "bot"; text: string; link?: { href: string; label: string } | undefined; products?: Product[]; query?: string; whatsapp?: string }
  | { id: number; from: "user"; text: string };

let msgId = 0;
const nextId = () => ++msgId;

function botReply(text: string): Omit<Extract<Msg, { from: "bot" }>, "id"> {
  const intent = matchIntent(text);
  const products = searchProducts(text, 3);
  if (intent) {
    return products.length > 0
      ? { from: "bot", text: intent.answer, link: intent.link, products, query: text }
      : { from: "bot", text: intent.answer, link: intent.link };
  }
  if (products.length > 0) {
    return {
      from: "bot",
      text: `Voici ce que j'ai trouvé pour « ${text} » :`,
      products,
      query: text,
    };
  }
  return {
    from: "bot",
    text: "Je n'ai pas trouvé de réponse précise. Un conseiller peut vous répondre directement sur WhatsApp, avec votre question déjà rédigée.",
    whatsapp: `Bonjour Detroit Computer, ${text}`,
  };
}

/* ------------------------------------------------------------------ */
/* UI                                                                  */
/* ------------------------------------------------------------------ */

function Bubble({ from, children }: { from: "bot" | "user"; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25 }}
      className={cn("flex gap-2", from === "user" ? "justify-end" : "justify-start")}
    >
      {from === "bot" && (
        <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-white">
          <Bot className="h-3.5 w-3.5" />
        </span>
      )}
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
          from === "user" ? "rounded-br-md bg-primary text-white" : "rounded-tl-md bg-white text-foreground shadow-soft",
        )}
      >
        {children}
      </div>
    </motion.div>
  );
}

export function FloatingActions() {
  const { assistantOpen, setAssistantOpen } = useUi();
  const reduce = useReducedMotion();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setShowHint(true), 6000);
    const t2 = setTimeout(() => setShowHint(false), 16000);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    if (assistantOpen && messages.length === 0) {
      setMessages([
        {
          id: nextId(),
          from: "bot",
          text: "Bonjour 👋 Je suis l'assistant Detroit Computer. Je peux vous aider à trouver un produit ou répondre à vos questions sur la livraison, le paiement ou la garantie.",
        },
      ]);
    }
    if (assistantOpen) setShowHint(false);
  }, [assistantOpen, messages.length]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const respond = (reply: Omit<Extract<Msg, { from: "bot" }>, "id">) => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { ...reply, id: nextId() }]);
    }, 550);
  };

  const ask = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages((m) => [...m, { id: nextId(), from: "user", text: clean }]);
    setInput("");
    respond(botReply(clean));
  };

  const quick = (id: string, label: string) => {
    setMessages((m) => [...m, { id: nextId(), from: "user", text: label }]);
    if (id === "search") {
      respond({ from: "bot", text: "Avec plaisir ! Tapez le nom d'un produit, une marque ou une référence (par exemple « imprimante HP », « onduleur 1200VA » ou « 7MD68A »)." });
      return;
    }
    if (id === "human") {
      respond({
        from: "bot",
        text: `Nos conseillers répondent sur WhatsApp (${site.whatsappDisplay}) et par téléphone au ${site.phone}, ${site.hours}.`,
        whatsapp: genericWhatsappText,
      });
      return;
    }
    const intent = intents.find((i) => i.id === id);
    if (intent) respond({ from: "bot", text: intent.answer, link: intent.link });
  };

  return (
    <>
      <div className="fixed bottom-[calc(1rem+var(--sticky-cta,0px))] right-4 z-[45] flex flex-col items-end gap-3 transition-[bottom] duration-300 md:bottom-6 md:right-6">
        <AnimatePresence>
          {showHint && !assistantOpen && (
            <motion.button
              type="button"
              onClick={() => setAssistantOpen(true)}
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              className="mr-1 max-w-[230px] cursor-pointer rounded-2xl rounded-br-md bg-white px-4 py-3 text-left text-sm font-medium text-foreground shadow-lift"
            >
              Besoin d'aide pour choisir ? <span className="font-bold text-primary">Demandez-moi</span>
            </motion.button>
          )}
        </AnimatePresence>
        <motion.button
          type="button"
          onClick={() => setAssistantOpen(!assistantOpen)}
          aria-label={assistantOpen ? "Fermer l'assistant" : "Ouvrir l'assistant"}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="relative grid h-14 w-14 cursor-pointer place-items-center rounded-full bg-gradient-to-br from-primary to-primary-deep text-white shadow-[0_16px_40px_-10px_oklch(0.446_0.168_259.69/0.9)]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={assistantOpen ? "x" : "c"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              {assistantOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
            </motion.span>
          </AnimatePresence>
          {!assistantOpen && <Sparkles className="absolute -right-0.5 -top-0.5 h-5 w-5 rounded-full bg-cta p-1 text-white" />}
        </motion.button>
        <motion.a
          href={whatsappUrl(genericWhatsappText)}
          target="_blank"
          rel="noreferrer"
          aria-label="Nous écrire sur WhatsApp"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="relative grid h-14 w-14 place-items-center rounded-full bg-[#1FAF55] text-white shadow-[0_16px_40px_-10px_#1FAF55]"
        >
          {!reduce && <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#1FAF55]" />}
          <WhatsAppIcon className="relative h-7 w-7" />
        </motion.a>
      </div>

      <AnimatePresence>
        {assistantOpen && (
          <motion.div
            role="dialog"
            aria-label="Assistant Detroit Computer"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed inset-x-3 bottom-[calc(5.5rem+var(--sticky-cta,0px))] z-[46] flex max-h-[min(640px,calc(100dvh-8rem))] flex-col overflow-hidden rounded-3xl bg-background shadow-[0_40px_100px_-20px_oklch(0.2_0.1_259/0.55)] ring-1 ring-black/5 sm:inset-x-auto sm:right-6 sm:w-[390px] md:bottom-24"
          >
            <div className="relative overflow-hidden bg-deep px-5 py-4 text-white">
              <div className="absolute inset-0 bg-grid-light opacity-50" aria-hidden />
              <div className="relative flex items-center gap-3">
                <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20">
                  <Bot className="h-5 w-5" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-success ring-2 ring-primary-deep" />
                </span>
                <div className="flex-1">
                  <p className="font-display text-xl font-bold leading-none">Assistant Detroit</p>
                  <p className="mt-1 text-xs text-white/65">Réponses instantanées · Conseiller sur WhatsApp</p>
                </div>
                <button
                  type="button"
                  onClick={() => setAssistantOpen(false)}
                  aria-label="Fermer l'assistant"
                  className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m) =>
                m.from === "user" ? (
                  <Bubble key={m.id} from="user">
                    {m.text}
                  </Bubble>
                ) : (
                  <Bubble key={m.id} from="bot">
                    <p>{m.text}</p>
                    {m.products && (
                      <div className="mt-3 space-y-2">
                        {m.products.map((p) => (
                          <AppLink
                            key={p.slug}
                            href={`/produit/${p.slug}`}
                            onClick={() => setAssistantOpen(false)}
                            className="flex items-center gap-3 rounded-xl border border-border p-2 transition-colors hover:border-primary/30 hover:bg-primary-tint"
                          >
                            <ProductVisual product={p} stage="thumb" interactive={false} className="h-12 w-14 shrink-0 rounded-lg" />
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[13px] font-bold">{p.name}</span>
                              <span className="text-xs font-semibold text-primary">{formatPrice(p.price)}</span>
                            </span>
                          </AppLink>
                        ))}
                        {m.query && (
                          <AppLink
                            href={`/catalogue?q=${encodeURIComponent(m.query)}`}
                            onClick={() => setAssistantOpen(false)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-primary"
                          >
                            Voir tous les résultats <ArrowRight className="h-3 w-3" />
                          </AppLink>
                        )}
                      </div>
                    )}
                    {m.link && (
                      <AppLink
                        href={m.link.href}
                        onClick={() => setAssistantOpen(false)}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-primary"
                      >
                        {m.link.label} <ArrowRight className="h-3 w-3" />
                      </AppLink>
                    )}
                    {m.whatsapp && (
                      <a
                        href={whatsappUrl(m.whatsapp)}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#1FAF55] px-3.5 py-2 text-xs font-bold text-white"
                      >
                        <WhatsAppIcon className="h-4 w-4" /> Continuer sur WhatsApp
                      </a>
                    )}
                  </Bubble>
                ),
              )}
              {typing && (
                <div className="flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-white">
                    <Bot className="h-3.5 w-3.5" />
                  </span>
                  <div className="flex gap-1 rounded-2xl bg-white px-4 py-3 shadow-soft">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-primary/60"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-border bg-white px-4 py-3">
              {quickReplies.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => quick(q.id, q.label)}
                  className="shrink-0 cursor-pointer rounded-full border border-primary/15 bg-primary-tint px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                >
                  {q.label}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex items-center gap-2 bg-white px-3 pb-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Posez votre question…"
                aria-label="Votre question"
                className="h-11 flex-1 rounded-full border border-border bg-background px-4 text-sm outline-none transition-colors focus:border-primary/40 focus:bg-white"
              />
              <button
                type="submit"
                aria-label="Envoyer"
                disabled={!input.trim()}
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-cta text-white transition-colors hover:bg-cta-hover disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
