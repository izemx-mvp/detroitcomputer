import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { ProductVisual } from "@/components/site/product-visual";
import { AppLink, ArrowIcon, btn } from "@/components/site/ui";
import { getProduct, type Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { photo } from "@/lib/images";
import { cn } from "@/lib/utils";
import { heroScenes, type HeroPin } from "./hero-scenes";

const COLS = 24;
const ROWS = 15;
const DISSOLVE_MS = 1000;
const TILE_COLORS = ["#0b4fb8", "#e8752a", "#ffffff"];

const scenes = heroScenes.map((scene) => ({
  ...scene,
  items: scene.pins
    .map((pin) => ({ pin, product: getProduct(pin.slug) }))
    .filter((x): x is { pin: HeroPin; product: Product } => Boolean(x.product)),
}));

/**
 * Paints the outgoing photo on a canvas, then removes it square by square so the incoming photo
 * appears underneath. Some squares flash in the logo colours on the way out.
 */
function usePixelDissolve() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const dissolve = useCallback((from: HTMLImageElement | null | undefined) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !from?.complete || !from.naturalWidth) return;
    cancelAnimationFrame(frame.current);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = (canvas.width = Math.round(canvas.clientWidth * dpr));
    const h = (canvas.height = Math.round(canvas.clientHeight * dpr));
    ctx.drawImage(from, 0, 0, w, h);

    const tiles = Array.from({ length: COLS * ROWS }, (_, i) => {
      const col = i % COLS;
      const row = Math.floor(i / COLS);
      const x = Math.floor((col * w) / COLS);
      const y = Math.floor((row * h) / ROWS);
      return {
        x,
        y,
        w: Math.floor(((col + 1) * w) / COLS) - x,
        h: Math.floor(((row + 1) * h) / ROWS) - y,
        at: (col / COLS) * 0.5 + Math.random() * 0.35,
        color: Math.random() < 0.22 ? TILE_COLORS[Math.floor(Math.random() * TILE_COLORS.length)] : undefined,
        state: 0,
      };
    });
    const start = performance.now();
    const step = (now: number) => {
      const t = (now - start) / DISSOLVE_MS;
      for (const tile of tiles) {
        if (tile.state === 0 && t >= tile.at) {
          if (tile.color) {
            ctx.fillStyle = tile.color;
            ctx.fillRect(tile.x, tile.y, tile.w, tile.h);
          } else ctx.clearRect(tile.x, tile.y, tile.w, tile.h);
          tile.state = tile.color ? 1 : 2;
        } else if (tile.state === 1 && t >= tile.at + 0.13) {
          ctx.clearRect(tile.x, tile.y, tile.w, tile.h);
          tile.state = 2;
        }
      }
      if (t < 1) frame.current = requestAnimationFrame(step);
      else ctx.clearRect(0, 0, w, h);
    };
    frame.current = requestAnimationFrame(step);
  }, []);

  return { canvasRef, dissolve };
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState<string | null>(null);
  // The other photos load after hydration; autoplay starts only when motion is welcome.
  const [ready, setReady] = useState(false);
  const [canPlay, setCanPlay] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const { canvasRef, dissolve } = usePixelDissolve();
  const scene = scenes[index]!;
  const auto = canPlay && playing;

  useEffect(() => {
    setReady(true);
    setCanPlay(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(([entry]) => setOnScreen(entry?.isIntersecting ?? true), { threshold: 0.25 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const goTo = (next: number) => {
    if (next === index) return;
    if (canPlay) dissolve(images.current[index]);
    setActive(null);
    setIndex(next);
  };

  const holdProps = { onPointerEnter: () => setHeld(true), onPointerLeave: () => setHeld(false) };

  return (
    <section
      ref={sectionRef}
      aria-label="Équipez votre espace"
      onFocusCapture={(e) => setHeld(e.target.matches(":focus-visible"))}
      onBlurCapture={() => setHeld(false)}
      className="relative isolate overflow-hidden bg-primary-deep text-white"
    >
      <div className="pointer-events-none relative z-20 lg:flex lg:min-h-[clamp(620px,calc(100vh-112px),860px)] lg:flex-col">
        <div className="container-site flex flex-1 flex-col pt-10 md:pt-14 lg:pb-24 lg:pt-10">
          <div className="hero-rise pointer-events-auto max-w-[560px] lg:my-auto lg:max-w-[430px] xl:max-w-[540px]">
            <h1 className="display-xl">
              Tout pour <br />
              équiper votre{" "}
              <span className="relative block h-[1.12em] overflow-hidden">
                <AnimatePresence initial={false}>
                  <motion.span
                    key={scene.id}
                    className="text-gradient-cta absolute left-0 top-0 block pb-[0.14em] pr-2 pt-[0.06em]"
                    initial={{ y: "105%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-105%" }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {scene.word}.
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>
            <p className="mt-4 min-h-[5.2em] max-w-md text-base leading-relaxed text-white/85 md:text-lg lg:mt-5">{scene.text}</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:mt-6">
              <AppLink href="/catalogue" className={btn("cta", "lg")}>
                Explorer le catalogue <ArrowIcon />
              </AppLink>
              <AppLink href="/devis" className={btn("outline-light", "lg", "lg:hidden xl:inline-flex")}>
                Demander un devis
              </AppLink>
            </div>
          </div>

          <div className="pointer-events-auto mt-9 flex items-center gap-1 lg:mt-5 lg:h-[76px] lg:w-max">
            <div role="group" aria-label="Choisir un espace" className="flex flex-1 gap-1">
              {scenes.map((s, i) => {
                const selected = i === index;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setPlaying(false);
                      goTo(i);
                    }}
                    className={cn(
                      "relative h-12 flex-1 cursor-pointer px-1 text-[13px] font-bold transition-colors min-[400px]:text-sm lg:flex-none lg:px-3 xl:px-4",
                      selected ? "text-white" : "text-white/70 hover:text-white",
                    )}
                  >
                    {s.tab}
                    <span className="absolute inset-x-1 bottom-0 h-[3px] overflow-hidden rounded-full bg-white/25" aria-hidden>
                      {selected && (
                        <span
                          key={`${s.id}-${auto}`}
                          className={cn("block h-full origin-left bg-cta", auto && "hero-progress")}
                          style={auto ? { animationPlayState: held || !onScreen ? "paused" : "running" } : undefined}
                          onAnimationEnd={() => goTo((index + 1) % scenes.length)}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            {canPlay && (
              <button
                type="button"
                onClick={() => {
                  setPlaying((v) => !v);
                  setHeld(false);
                }}
                aria-label={playing ? "Arrêter le défilement" : "Relancer le défilement"}
                className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Photo stage: the inner frame always keeps the photo's 16:10 ratio so the pins line up. */}
      <div className="relative z-10 mt-4 aspect-[5/4] overflow-hidden sm:aspect-[16/10] lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto">
        <div className="absolute right-0 top-0 aspect-[16/10] h-full">
          {scenes.map((s, i) =>
            i === 0 || ready ? (
              <img
                key={s.id}
                ref={(el) => {
                  images.current[i] = el;
                }}
                src={photo(s.photo)}
                srcSet={`${photo(s.photo, "md")} 960w, ${photo(s.photo)} 1920w`}
                sizes="(min-width: 1024px) 1376px, (min-width: 640px) 100vw, 130vw"
                alt={i === index ? s.alt : ""}
                aria-hidden={i !== index}
                decoding="async"
                {...(i === 0 ? { fetchPriority: "high" as const } : { fetchPriority: "low" as const })}
                className={cn("absolute inset-0 h-full w-full object-cover", i === index ? "opacity-100" : "opacity-0")}
              />
            ) : null,
          )}
          <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
          <div
            className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,var(--primary-deep)_0%,oklch(0.32_0.113_259.29/0.94)_24%,oklch(0.32_0.113_259.29/0.6)_42%,transparent_62%)] lg:block"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[42%] bg-gradient-to-t from-primary-deep/85 to-transparent lg:block" aria-hidden />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-primary-deep to-transparent lg:hidden" aria-hidden />
      </div>

      {/* Pins sit above the text layer; the frame mirrors the photo frame. */}
      <div className="pointer-events-none absolute inset-0 z-30 hidden lg:block">
        <div className="absolute right-0 top-0 aspect-[16/10] h-full">
          {scene.items.map(({ pin, product }, i) => (
            <Pin
              key={`${scene.id}-${pin.slug}`}
              pin={pin}
              product={product}
              order={i}
              active={active === pin.slug}
              onActive={(on) => {
                setActive(on ? pin.slug : null);
                setHeld(on);
              }}
            />
          ))}
        </div>
      </div>

      {/* Products of the scene */}
      <div className="pointer-events-none relative z-30 -mt-10 pb-24 lg:absolute lg:inset-x-0 lg:bottom-24 lg:mt-0 lg:pb-0">
        <div className="container-site flex justify-end">
          <ul
            key={scene.id}
            {...holdProps}
            className="hero-dock pointer-events-auto w-full divide-y divide-border overflow-hidden rounded-2xl bg-white text-foreground shadow-[0_24px_50px_-20px_rgba(2,12,40,0.7)] lg:mr-14 lg:flex lg:w-auto min-[1440px]:lg:mr-0 lg:divide-x lg:divide-y-0"
          >
            {scene.items.map(({ product }) => (
              <li key={product.slug} className="lg:w-[164px] xl:w-[218px]">
                <AppLink
                  href={`/produit/${product.slug}`}
                  onPointerEnter={() => setActive(product.slug)}
                  onPointerLeave={() => setActive(null)}
                  onFocus={() => setActive(product.slug)}
                  onBlur={() => setActive(null)}
                  className={cn("group flex items-center gap-3 p-2.5 pr-3 transition-colors", active === product.slug && "bg-cta-tint")}
                >
                  <ProductVisual product={product} stage="thumb" className="h-14 w-14 shrink-0 rounded-xl lg:h-11 lg:w-11 xl:h-14 xl:w-14" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-bold">{product.name}</span>
                    <span className="price-tag mt-0.5 block text-lg leading-tight text-primary">{formatPrice(product.price, { decimals: false })}</span>
                  </span>
                  <ArrowIcon className="text-cta lg:hidden" />
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Square marker on an object in the photo, with its price. Links to the product. */
function Pin({ pin, product, order, active, onActive }: { pin: HeroPin; product: Product; order: number; active: boolean; onActive: (on: boolean) => void }) {
  return (
    <div className="absolute" style={{ left: `${pin.x}%`, top: `${pin.y}%` }}>
      <AppLink
        href={`/produit/${product.slug}`}
        aria-label={`${product.name}, ${formatPrice(product.price, { decimals: false })}`}
        onPointerEnter={() => onActive(true)}
        onPointerLeave={() => onActive(false)}
        onFocus={() => onActive(true)}
        onBlur={() => onActive(false)}
        className="hero-pin pointer-events-auto absolute -left-[22px] -top-[22px] grid h-11 w-11 place-items-center"
        style={{ animationDelay: `${650 + order * 120}ms` }}
      >
        <span className="absolute inset-2 animate-pulse-ring rounded-lg bg-cta" aria-hidden />
        <span
          className={cn(
            "relative grid h-7 w-7 place-items-center rounded-lg bg-white shadow-[0_6px_18px_-4px_rgba(2,12,40,0.7)] transition-transform duration-300",
            active && "scale-125",
          )}
        >
          <span className={cn("h-2.5 w-2.5 rounded-[3px] bg-cta transition-transform duration-300", active && "rotate-45 scale-125")} />
        </span>
        <span
          className={cn(
            "absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md px-2 py-1 text-xs font-bold leading-none shadow-md transition-colors",
            pin.labelAbove ? "bottom-full" : "top-full",
            active ? "bg-cta-hover text-white" : "bg-white text-foreground",
          )}
        >
          {formatPrice(product.price, { decimals: false })}
        </span>
      </AppLink>
    </div>
  );
}
