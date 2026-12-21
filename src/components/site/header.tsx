import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  FileText,
  Heart,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { navItems, site } from "@/config/site";
import { categories, getCategoryCount, getCategoryProducts, getSubcategoryCount, type Category } from "@/lib/catalog";
import { categoryIcons, subcategoryIcons, tintFor } from "@/lib/category-ui";
import { cn } from "@/lib/utils";
import { useCartCount, useFavorites, useHydrated, useQuote, useUi } from "@/stores";
import { Logo, PixelCluster } from "./brand";
import { categoryPhoto } from "@/lib/images";
import { DeviceIllustration, categoryIllustration } from "./illustrations";
import { ProductVisual } from "./product-visual";
import { AppLink, ArrowIcon, Price, WhatsAppIcon, btn } from "./ui";

export function TopBar() {
  const messages = [
    { icon: Truck, text: site.delivery },
    { icon: FileText, text: "Devis gratuit sous 24h pour les entreprises" },
    { icon: MapPin, text: "Showroom à Tanger · Jirari 3" },
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % messages.length), 4200);
    return () => clearInterval(t);
  }, [messages.length]);
  const current = messages[i] ?? messages[0]!;
  return (
    <div className="relative overflow-hidden bg-primary-deep text-white">
      <div className="absolute inset-0 bg-grid-light opacity-40" aria-hidden />
      <div className="container-site relative flex h-9 items-center justify-between gap-4 text-[12px] font-medium">
        <div className="relative h-5 min-w-0 flex-1 overflow-hidden md:flex-none md:w-[360px]">
          <AnimatePresence mode="wait">
            <motion.p
              key={i}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 flex items-center gap-2 truncate text-white/85"
            >
              <current.icon className="h-3.5 w-3.5 shrink-0 text-cta" />
              <span className="truncate">{current.text}</span>
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="hidden items-center gap-5 text-white/75 md:flex">
          <span className="hidden lg:inline">{site.hours}</span>
          <a href={`tel:${site.phoneHref}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
            <Phone className="h-3.5 w-3.5" /> {site.phone}
          </a>
          <a href={`mailto:${site.contactEmail}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
            <Mail className="h-3.5 w-3.5" /> {site.contactEmail}
          </a>
        </div>
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 text-white/85 hover:text-white md:hidden"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" /> {site.whatsappDisplay}
        </a>
      </div>
    </div>
  );
}

function CountBadge({ count, className }: { count: number; className?: string | undefined }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 20 }}
          className={cn(
            "absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-cta px-1 text-[10px] font-bold leading-none text-white ring-2 ring-white",
            className,
          )}
        >
          {count > 99 ? "99+" : count}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

function IconAction({
  href,
  label,
  count,
  children,
  onClick,
  className,
}: {
  href?: string;
  label: string;
  count?: number;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string | undefined;
}) {
  const cls = cn(
    "relative grid h-10 w-10 cursor-pointer place-items-center rounded-full text-foreground transition-colors hover:bg-primary-tint hover:text-primary",
    className,
  );
  const inner = (
    <>
      {children}
      {typeof count === "number" && <CountBadge count={count} />}
    </>
  );
  if (href)
    return (
      <AppLink href={href} aria-label={label} className={cls}>
        {inner}
      </AppLink>
    );
  return (
    <button type="button" aria-label={label} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

export function Header() {
  const hydrated = useHydrated();
  const cartCount = useCartCount();
  const favCount = useFavorites((s) => s.slugs.length);
  const quoteCount = useQuote((s) => s.items.length);
  const { setCartOpen, setSearchOpen, setMobileMenuOpen } = useUi();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
  }, [pathname]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        scrolled ? "bg-white/85 shadow-[0_8px_30px_-12px_oklch(0.32_0.113_259.29/0.2)] backdrop-blur-xl" : "bg-white",
      )}
      onMouseLeave={scheduleClose}
    >
      <div className="container-site flex h-[68px] items-center gap-3 md:h-[76px] md:gap-5">
        <button
          type="button"
          className="-ml-2 grid h-10 w-10 cursor-pointer place-items-center rounded-full hover:bg-primary-tint lg:hidden"
          aria-label="Ouvrir le menu"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>
        <Logo className="h-9 md:h-11" />

        <button
          type="button"
          onMouseEnter={openMega}
          onClick={() => setMegaOpen((v) => !v)}
          aria-expanded={megaOpen}
          className={cn(
            "ml-2 hidden h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-bold transition-all lg:inline-flex",
            megaOpen ? "bg-primary text-white shadow-[0_10px_24px_-10px_oklch(0.446_0.168_259.69)]" : "bg-primary-tint text-primary hover:bg-primary hover:text-white",
          )}
        >
          <LayoutGrid className="h-4 w-4" />
          Catalogue
          <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", megaOpen && "rotate-180")} />
        </button>

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="group hidden h-11 min-w-0 flex-1 cursor-text items-center gap-3 rounded-full border border-border bg-background px-4 text-left text-sm text-muted-foreground transition-all hover:border-primary/30 hover:bg-white hover:shadow-soft md:flex lg:max-w-[420px]"
        >
          <Search className="h-4 w-4 text-primary" />
          <span className="flex-1 truncate">Rechercher un produit, une marque, une référence…</span>
          <kbd className="hidden rounded-md border border-border bg-white px-1.5 py-0.5 font-sans text-[10px] font-semibold text-muted-foreground xl:inline">
            Ctrl K
          </kbd>
        </button>

        <nav className="hidden items-center gap-1 xl:flex" onMouseEnter={scheduleClose}>
          {navItems.slice(0, 5).map((item, i) => (
            <AppLink
              key={item.to}
              href={item.to}
              className={cn(
                "relative rounded-full px-3 py-2 text-sm font-semibold transition-colors hover:text-primary",
                i === 4 && "hidden min-[1400px]:block",
                pathname.startsWith(item.to) ? "text-primary" : "text-foreground/80",
              )}
            >
              {item.label}
              {pathname.startsWith(item.to) && (
                <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-cta" />
              )}
            </AppLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-0.5 md:gap-1">
          <IconAction label="Rechercher" onClick={() => setSearchOpen(true)} className="md:hidden">
            <Search className="h-5 w-5" />
          </IconAction>
          <IconAction href="/favoris" label="Favoris" count={hydrated ? favCount : 0} className="hidden sm:grid">
            <Heart className="h-5 w-5" />
          </IconAction>
          <IconAction href="/liste-devis" label="Liste de devis" count={hydrated ? quoteCount : 0} className="hidden sm:grid">
            <FileText className="h-5 w-5" />
          </IconAction>
          <IconAction label="Panier" count={hydrated ? cartCount : 0} onClick={() => setCartOpen(true)}>
            <ShoppingBag className="h-5 w-5" />
          </IconAction>
          <AppLink href="/devis" className={btn("cta", "md", "ml-2 hidden lg:inline-flex")}>
            Demander un devis <ArrowIcon />
          </AppLink>
        </div>
      </div>

      <AnimatePresence>{megaOpen && <MegaMenu onEnter={openMega} onLeave={scheduleClose} onClose={() => setMegaOpen(false)} />}</AnimatePresence>
      <MobileMenu />
    </header>
  );
}

function MegaMenu({ onEnter, onLeave, onClose }: { onEnter: () => void; onLeave: () => void; onClose: () => void }) {
  const [active, setActive] = useState<Category>(categories[0]!);
  const featured = getCategoryProducts(active.slug, 1)[0];
  const tint = tintFor(active.slug);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -12, clipPath: "inset(0 0 100% 0)" }}
      animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
      exit={{ opacity: 0, y: -8, clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="absolute inset-x-0 top-full hidden border-t border-border bg-white shadow-[0_40px_80px_-30px_oklch(0.32_0.113_259.29/0.35)] lg:block"
    >
      <div className="container-site grid grid-cols-[240px_1fr_240px] gap-0 py-6 xl:grid-cols-[280px_1fr_320px]">
        <ul className="space-y-0.5 border-r border-border pr-4">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.slug] ?? LayoutGrid;
            const isActive = cat.slug === active.slug;
            return (
              <li key={cat.slug}>
                <AppLink
                  href={`/categorie/${cat.slug}`}
                  onMouseEnter={() => setActive(cat)}
                  onFocus={() => setActive(cat)}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-all",
                    isActive ? "bg-primary-tint text-primary" : "text-foreground/85 hover:bg-background",
                  )}
                >
                  <span
                    className={cn(
                      "grid h-8 w-8 place-items-center rounded-lg transition-colors",
                      isActive ? "bg-primary text-white" : "bg-background text-primary",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="flex-1 truncate">{cat.name}</span>
                  <ChevronRight className={cn("h-4 w-4 transition-all", isActive ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0")} />
                </AppLink>
              </li>
            );
          })}
        </ul>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.22 }}
            className="relative overflow-hidden px-6 xl:px-8"
          >
            <div className="flex items-start justify-between gap-6">
              <div className="min-w-0 flex-1">
                <p className="eyebrow text-cta">{getCategoryCount(active.slug)} produits</p>
                <h3 className="mt-2 text-4xl font-extrabold text-foreground">{active.name}</h3>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">{active.description}</p>
              </div>
              {categoryPhoto(active.slug) ? (
                <AppLink
                  href={`/categorie/${active.slug}`}
                  className="group block aspect-[4/3] w-[180px] shrink-0 overflow-hidden rounded-2xl bg-primary-tint ring-1 ring-black/5 xl:w-[260px]"
                >
                  <img
                    src={categoryPhoto(active.slug)}
                    alt={`Univers ${active.name}`}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </AppLink>
              ) : (
                <DeviceIllustration kind={categoryIllustration[active.slug] ?? "laptop"} className="-mt-2 h-24 w-32 shrink-0 opacity-90" />
              )}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2">
              {active.subcategories.map((sub) => {
                const Icon = subcategoryIcons[sub.slug] ?? LayoutGrid;
                const count = getSubcategoryCount(active.slug, sub.slug);
                return (
                  <AppLink
                    key={sub.slug}
                    href={`/categorie/${active.slug}/${sub.slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-border/70 bg-white p-3 transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-soft"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-background text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-foreground">{sub.name}</span>
                      <span className="text-xs text-muted-foreground">{count} {count > 1 ? "références" : "référence"}</span>
                    </span>
                  </AppLink>
                );
              })}
            </div>
            <AppLink href={`/categorie/${active.slug}`} className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">
              Voir tout l'univers {active.name.toLowerCase()} <ArrowIcon />
            </AppLink>
          </motion.div>
        </AnimatePresence>

        <div className="relative overflow-hidden rounded-2xl p-5" style={{ background: `linear-gradient(160deg, ${tint.from}, ${tint.to})` }}>
          <PixelCluster size={6} className="absolute right-4 top-4 opacity-70" />
          <p className="eyebrow text-primary-deep">À la une</p>
          {featured && (
            <AppLink href={`/produit/${featured.slug}`} className="group mt-3 block">
              <ProductVisual product={featured} className="aspect-[4/3] rounded-xl bg-transparent" />
              <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-primary">{featured.brand}</p>
              <p className="line-clamp-2 text-sm font-bold text-foreground">{featured.name}</p>
              <div className="mt-2 flex items-center justify-between">
                <Price value={featured.price} oldPrice={featured.oldPrice} size="sm" />
                <span className="grid h-9 w-9 place-items-center rounded-full bg-cta text-white transition-transform group-hover:scale-110">
                  <ArrowIcon />
                </span>
              </div>
            </AppLink>
          )}
        </div>
      </div>
      <div className="border-t border-border bg-background">
        <div className="container-site flex items-center justify-between py-3 text-xs font-semibold text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <Truck className="h-4 w-4 text-cta" /> {site.delivery}
          </span>
          <div className="flex items-center gap-5">
            <AppLink href="/catalogue" className="link-underline text-primary">Tout le catalogue</AppLink>
            <AppLink href="/marques" className="link-underline">Marques</AppLink>
            <AppLink href="/entreprises" className="link-underline">Offre entreprises</AppLink>
            <AppLink href="/blog" className="link-underline">Conseils & guides</AppLink>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MobileMenu() {
  const { mobileMenuOpen, setMobileMenuOpen } = useUi();
  const [openCat, setOpenCat] = useState<string | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname, setMobileMenuOpen]);
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <AnimatePresence>
      {mobileMenuOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-primary-deep/50 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-label="Menu"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed inset-y-0 left-0 z-50 flex w-[88vw] max-w-[400px] flex-col bg-white shadow-2xl lg:hidden"
          >
            <div className="relative flex items-center justify-between overflow-hidden bg-deep px-5 py-4">
              <Logo className="h-10" light />
              <button
                type="button"
                aria-label="Fermer le menu"
                onClick={() => setMobileMenuOpen(false)}
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white/10 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-3 py-4">
              <p className="eyebrow px-2 text-muted-foreground">Catégories</p>
              <ul className="mt-2">
                {categories.map((cat) => {
                  const Icon = categoryIcons[cat.slug] ?? LayoutGrid;
                  const open = openCat === cat.slug;
                  return (
                    <li key={cat.slug} className="border-b border-border/60 last:border-0">
                      <button
                        type="button"
                        onClick={() => setOpenCat(open ? null : cat.slug)}
                        className="flex w-full cursor-pointer items-center gap-3 px-2 py-3 text-left"
                        aria-expanded={open}
                      >
                        <span className={cn("grid h-9 w-9 place-items-center rounded-xl", open ? "bg-primary text-white" : "bg-primary-tint text-primary")}>
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="flex-1 text-[15px] font-semibold">{cat.name}</span>
                        <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", open && "rotate-180")} />
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                            <div className="grid grid-cols-2 gap-2 px-2 pb-3">
                              <AppLink href={`/categorie/${cat.slug}`} className="col-span-2 rounded-xl bg-cta-tint px-3 py-2.5 text-sm font-bold text-cta-hover">
                                Tout voir · {getCategoryCount(cat.slug)} produits
                              </AppLink>
                              {cat.subcategories.map((sub) => (
                                <AppLink
                                  key={sub.slug}
                                  href={`/categorie/${cat.slug}/${sub.slug}`}
                                  className="rounded-xl bg-background px-3 py-2.5 text-[13px] font-semibold text-foreground"
                                >
                                  {sub.name}
                                </AppLink>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
              <p className="eyebrow mt-6 px-2 text-muted-foreground">Detroit Computer</p>
              <div className="mt-2 grid grid-cols-2 gap-2 px-2">
                {[...navItems, { label: "Catalogue", to: "/catalogue" }, { label: "Livraison", to: "/livraison" }, { label: "Favoris", to: "/favoris" }, { label: "Liste de devis", to: "/liste-devis" }].map((item) => (
                  <AppLink key={item.to} href={item.to} className="rounded-xl border border-border px-3 py-2.5 text-sm font-semibold">
                    {item.label}
                  </AppLink>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 border-t border-border p-4">
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className={btn("whatsapp", "md")}>
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
              <AppLink href="/devis" className={btn("cta", "md")}>
                Devis
              </AppLink>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
