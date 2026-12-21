import { useId, type ReactNode } from "react";

/*
 * Device illustrations, one per subcategory, drawn on a 200×160 canvas.
 * Shared gradients: body (light metal), dark (graphite), screen (blue glass), accent (orange).
 */

export type IllustrationKind =
  | "laptop"
  | "desktop"
  | "tablet"
  | "printer"
  | "scanner"
  | "fax"
  | "tv"
  | "projector"
  | "headset"
  | "speaker"
  | "camera"
  | "storage"
  | "monitor"
  | "mouse"
  | "keyboard"
  | "toner"
  | "cartridge"
  | "ribbon"
  | "ups"
  | "server"
  | "cctv"
  | "phone"
  | "router"
  | "shield"
  | "office"
  | "management"
  | "pos"
  | "receipt"
  | "barcode"
  | "inverter"
  | "battery"
  | "board"
  | "stand"
  | "hub"
  | "shredder"
  | "paper"
  | "webcam";

export const subcategoryIllustration: Record<string, IllustrationKind> = {
  "pc-de-bureau": "desktop",
  "pc-portables": "laptop",
  "tablettes-ipad": "tablet",
  imprimantes: "printer",
  scanners: "scanner",
  fax: "fax",
  tv: "tv",
  videoprojecteurs: "projector",
  "casques-ecouteurs": "headset",
  enceintes: "speaker",
  "appareils-photo": "camera",
  stockage: "storage",
  "ecrans-pc": "monitor",
  souris: "mouse",
  claviers: "keyboard",
  toners: "toner",
  cartouches: "cartridge",
  rubans: "ribbon",
  onduleurs: "ups",
  serveurs: "server",
  "videosurveillance-domotique": "cctv",
  telephonie: "phone",
  "reseaux-wifi": "router",
  "antivirus-securite": "shield",
  "bureautique-utilitaires": "office",
  "logiciels-de-gestion": "management",
  terminaux: "pos",
  "imprimantes-ticket": "receipt",
  "lecteurs-accessoires": "barcode",
  "onduleurs-solaires": "inverter",
  batteries: "battery",
  "ecrans-interactifs": "board",
  "supports-accessoires": "stand",
  "cables-connectique": "hub",
  "mobilier-classement": "shredder",
  papeterie: "paper",
  accessoires: "webcam",
};

export const categoryIllustration: Record<string, IllustrationKind> = {
  ordinateurs: "laptop",
  "imprimantes-scanners": "printer",
  "image-son": "tv",
  peripheriques: "monitor",
  consommables: "toner",
  onduleurs: "ups",
  reseaux: "router",
  logiciels: "shield",
  "point-de-vente": "pos",
  solaire: "inverter",
  "ecrans-interactifs": "board",
  "accessoires-bureautique": "hub",
};

type Ids = { body: string; dark: string; screen: string; accent: string; shine: string };

function Defs({ ids }: { ids: Ids }) {
  return (
    <defs>
      <linearGradient id={ids.body} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#D9E2EF" />
      </linearGradient>
      <linearGradient id={ids.dark} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3A4A63" />
        <stop offset="1" stopColor="#151E2E" />
      </linearGradient>
      <linearGradient id={ids.screen} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2F7BE8" />
        <stop offset="0.55" stopColor="#0B4DAF" />
        <stop offset="1" stopColor="#072F6B" />
      </linearGradient>
      <linearGradient id={ids.accent} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F29A5C" />
        <stop offset="1" stopColor="#C9601D" />
      </linearGradient>
      <linearGradient id={ids.shine} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.45" />
        <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
    </defs>
  );
}

function Shadow({ cx = 100, cy = 146, rx = 70 }: { cx?: number; cy?: number; rx?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={7} fill="#0B1F45" opacity="0.13" />;
}

/** Stylised UI on a screen: windows and bars */
function ScreenUi({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g opacity="0.9">
      <rect x={x + w * 0.08} y={y + h * 0.14} width={w * 0.38} height={h * 0.5} rx={2} fill="#FFFFFF" opacity="0.16" />
      <rect x={x + w * 0.52} y={y + h * 0.14} width={w * 0.4} height={h * 0.08} rx={1.5} fill="#FFFFFF" opacity="0.35" />
      <rect x={x + w * 0.52} y={y + h * 0.3} width={w * 0.3} height={h * 0.06} rx={1.5} fill="#FFFFFF" opacity="0.2" />
      <rect x={x + w * 0.52} y={y + h * 0.44} width={w * 0.16} height={h * 0.12} rx={2} fill="#E2752F" />
      <rect x={x + w * 0.08} y={y + h * 0.74} width={w * 0.84} height={h * 0.06} rx={1.5} fill="#FFFFFF" opacity="0.14" />
    </g>
  );
}

function draw(kind: IllustrationKind, ids: Ids): ReactNode {
  const body = `url(#${ids.body})`;
  const dark = `url(#${ids.dark})`;
  const screen = `url(#${ids.screen})`;
  const accent = `url(#${ids.accent})`;
  const shine = `url(#${ids.shine})`;

  switch (kind) {
    case "laptop":
      return (
        <g>
          <Shadow rx={78} />
          <rect x="38" y="22" width="124" height="86" rx="7" fill={dark} />
          <rect x="44" y="28" width="112" height="72" rx="3" fill={screen} />
          <ScreenUi x={44} y={28} w={112} h={72} />
          <path d="M44 28h60l-30 72H44z" fill={shine} />
          <circle cx="100" cy="25" r="1.3" fill="#7D8BA3" />
          <path d="M22 110h156l-8 16H30z" fill={body} stroke="#B7C3D6" strokeWidth="0.8" />
          <rect x="84" y="111" width="32" height="4" rx="2" fill="#AEBBD0" />
          <path d="M30 126h140" stroke="#97A6BE" strokeWidth="1.2" />
        </g>
      );
    case "desktop":
      return (
        <g>
          <Shadow rx={74} />
          <rect x="28" y="18" width="144" height="96" rx="8" fill={dark} />
          <rect x="34" y="24" width="132" height="78" rx="3" fill={screen} />
          <ScreenUi x={34} y={24} w={132} h={78} />
          <path d="M34 24h70l-36 78H34z" fill={shine} />
          <rect x="34" y="102" width="132" height="8" fill="#26334A" />
          <circle cx="100" cy="106" r="1.6" fill="#E2752F" />
          <path d="M88 114h24l6 24H82z" fill={body} stroke="#B7C3D6" strokeWidth="0.8" />
          <rect x="66" y="136" width="68" height="6" rx="3" fill={body} stroke="#B7C3D6" strokeWidth="0.8" />
        </g>
      );
    case "tablet":
      return (
        <g>
          <Shadow rx={52} />
          <g transform="rotate(-8 100 80)">
            <rect x="52" y="16" width="96" height="128" rx="10" fill={dark} />
            <rect x="58" y="22" width="84" height="116" rx="5" fill={screen} />
            <rect x="66" y="34" width="30" height="30" rx="6" fill="#FFFFFF" opacity="0.18" />
            <rect x="104" y="34" width="30" height="30" rx="6" fill="#E2752F" opacity="0.9" />
            <rect x="66" y="72" width="30" height="30" rx="6" fill="#FFFFFF" opacity="0.28" />
            <rect x="104" y="72" width="30" height="30" rx="6" fill="#FFFFFF" opacity="0.12" />
            <rect x="80" y="122" width="40" height="4" rx="2" fill="#FFFFFF" opacity="0.4" />
            <path d="M58 22h40l-30 116H58z" fill={shine} />
          </g>
        </g>
      );
    case "printer":
      return (
        <g>
          <Shadow rx={76} />
          <path d="M60 22h80l4 26H56z" fill="#F4F7FB" stroke="#B7C3D6" strokeWidth="0.8" />
          <rect x="66" y="16" width="68" height="16" rx="1.5" fill="#FFFFFF" stroke="#D0D9E6" />
          <rect x="30" y="46" width="140" height="62" rx="10" fill={body} stroke="#B7C3D6" strokeWidth="0.8" />
          <rect x="30" y="46" width="140" height="14" rx="7" fill="#EEF2F8" />
          <rect x="128" y="64" width="32" height="14" rx="3" fill={dark} />
          <rect x="131" y="67" width="18" height="8" rx="1.5" fill={screen} />
          <circle cx="155" cy="71" r="2.2" fill="#E2752F" />
          <rect x="30" y="94" width="140" height="22" rx="6" fill="#C8D3E3" />
          <rect x="52" y="100" width="96" height="6" rx="3" fill="#7E8EA8" />
          <path d="M58 106h84l6 26H52z" fill="#FFFFFF" stroke="#D0D9E6" />
          <rect x="66" y="114" width="52" height="3" rx="1.5" fill="#0B4DAF" opacity="0.5" />
          <rect x="66" y="121" width="34" height="3" rx="1.5" fill="#E2752F" opacity="0.7" />
        </g>
      );
    case "scanner":
      return (
        <g>
          <Shadow rx={70} />
          <path d="M72 20h56l10 42H62z" fill="#FFFFFF" stroke="#D0D9E6" />
          <rect x="80" y="30" width="34" height="3" rx="1.5" fill="#A9B6CA" />
          <rect x="80" y="38" width="26" height="3" rx="1.5" fill="#A9B6CA" />
          <path d="M44 60h112l12 40a8 8 0 0 1-8 10H40a8 8 0 0 1-8-10z" fill={dark} />
          <rect x="50" y="66" width="100" height="5" rx="2.5" fill="#0B4DAF" />
          <rect x="50" y="66" width="100" height="5" rx="2.5" fill="#5EA2FF" opacity="0.6" />
          <rect x="132" y="84" width="22" height="8" rx="2" fill="#26334A" />
          <circle cx="140" cy="88" r="2" fill="#E2752F" />
          <path d="M56 110h88l-6 18H62z" fill="#F4F7FB" stroke="#D0D9E6" />
        </g>
      );
    case "fax":
      return (
        <g>
          <Shadow rx={72} />
          <rect x="30" y="54" width="140" height="64" rx="10" fill={body} stroke="#B7C3D6" strokeWidth="0.8" />
          <path d="M40 50c0-10 8-18 18-18h22c10 0 18 8 18 18v6H40z" fill={dark} />
          <rect x="44" y="64" width="54" height="44" rx="6" fill="#26334A" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect key={`${r}${c}`} x={50 + c * 16} y={70 + r * 12} width="12" height="8" rx="2" fill={r === 2 && c === 2 ? "#E2752F" : "#5B6B85"} />
            )),
          )}
          <rect x="110" y="64" width="50" height="16" rx="3" fill={dark} />
          <rect x="113" y="67" width="34" height="10" rx="1.5" fill={screen} />
          <path d="M108 30h52l2 30h-56z" fill="#FFFFFF" stroke="#D0D9E6" />
          <rect x="116" y="38" width="30" height="3" rx="1.5" fill="#A9B6CA" />
          <rect x="116" y="45" width="20" height="3" rx="1.5" fill="#A9B6CA" />
          <rect x="110" y="88" width="50" height="6" rx="3" fill="#C8D3E3" />
        </g>
      );
    case "tv":
      return (
        <g>
          <Shadow rx={70} />
          <rect x="16" y="18" width="168" height="100" rx="5" fill="#0E1726" />
          <rect x="20" y="22" width="160" height="92" rx="2" fill={screen} />
          <path d="M20 90c30-18 50-8 76-22s46-30 84-26v72H20z" fill="#072F6B" opacity="0.8" />
          <path d="M20 100c34-12 60-2 90-14s46-16 70-12v40H20z" fill="#E2752F" opacity="0.55" />
          <circle cx="146" cy="44" r="10" fill="#FFD29C" opacity="0.85" />
          <path d="M20 22h80l-40 92H20z" fill={shine} />
          <path d="M70 118l-10 20M130 118l10 20" stroke="#26334A" strokeWidth="5" strokeLinecap="round" />
          <rect x="94" y="116" width="12" height="3" rx="1.5" fill="#E2752F" />
        </g>
      );
    case "projector":
      return (
        <g>
          <Shadow rx={70} />
          <path d="M150 70L196 40v76L150 92z" fill="#5EA2FF" opacity="0.14" />
          <rect x="28" y="60" width="132" height="56" rx="14" fill={body} stroke="#B7C3D6" strokeWidth="0.8" />
          <rect x="28" y="60" width="132" height="16" rx="8" fill="#EEF2F8" />
          <circle cx="124" cy="90" r="20" fill={dark} />
          <circle cx="124" cy="90" r="14" fill={screen} />
          <circle cx="124" cy="90" r="6" fill="#5EA2FF" />
          <circle cx="119" cy="85" r="3" fill="#FFFFFF" opacity="0.6" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={44 + i * 9} y="84" width="4" height="22" rx="2" fill="#B7C3D6" />
          ))}
          <circle cx="92" cy="70" r="3" fill="#E2752F" />
          <rect x="40" y="116" width="10" height="8" rx="2" fill="#7E8EA8" />
          <rect x="138" y="116" width="10" height="8" rx="2" fill="#7E8EA8" />
        </g>
      );
    case "headset":
      return (
        <g>
          <Shadow rx={56} />
          <path d="M52 96V78a48 48 0 0 1 96 0v18" fill="none" stroke={dark} strokeWidth="10" strokeLinecap="round" />
          <path d="M60 78a40 40 0 0 1 80 0" fill="none" stroke="#5B6B85" strokeWidth="2" />
          <rect x="36" y="86" width="32" height="46" rx="14" fill={dark} />
          <rect x="132" y="86" width="32" height="46" rx="14" fill={dark} />
          <rect x="42" y="92" width="20" height="34" rx="10" fill="#E2752F" />
          <rect x="138" y="92" width="20" height="34" rx="10" fill="#0B4DAF" />
          <path d="M52 128c4 14 22 16 40 12" fill="none" stroke="#26334A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="96" cy="139" r="5" fill="#26334A" />
        </g>
      );
    case "speaker":
      return (
        <g>
          <Shadow rx={60} />
          <rect x="44" y="40" width="112" height="84" rx="34" fill={screen} />
          <path d="M44 74a34 34 0 0 1 34-34h44a34 34 0 0 1 34 34" fill="none" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="2" />
          {Array.from({ length: 7 }).map((_, r) =>
            Array.from({ length: 11 }).map((__, c) => (
              <circle key={`${r}-${c}`} cx={58 + c * 8.4} cy={56 + r * 8.4} r="1.5" fill="#072F6B" opacity="0.7" />
            )),
          )}
          <rect x="84" y="112" width="32" height="7" rx="3.5" fill="#E2752F" />
          <path d="M150 52l20-12" stroke="#26334A" strokeWidth="4" strokeLinecap="round" />
          <rect x="60" y="34" width="14" height="10" rx="4" fill="#26334A" />
        </g>
      );
    case "camera":
      return (
        <g>
          <Shadow rx={70} />
          <path d="M70 40l8-12h40l8 12z" fill="#26334A" />
          <rect x="30" y="40" width="140" height="86" rx="12" fill={dark} />
          <rect x="30" y="40" width="34" height="86" rx="12" fill="#26334A" />
          <rect x="140" y="30" width="18" height="10" rx="3" fill="#3A4A63" />
          <circle cx="108" cy="84" r="34" fill="#0E1726" stroke="#5B6B85" strokeWidth="3" />
          <circle cx="108" cy="84" r="24" fill={screen} />
          <circle cx="108" cy="84" r="12" fill="#072F6B" />
          <circle cx="100" cy="76" r="5" fill="#FFFFFF" opacity="0.55" />
          <circle cx="150" cy="54" r="4" fill="#E2752F" />
          <rect x="38" y="52" width="16" height="6" rx="3" fill="#E2752F" />
        </g>
      );
    case "storage":
      return (
        <g>
          <Shadow rx={56} />
          <g transform="rotate(-10 100 80)">
            <rect x="54" y="30" width="92" height="104" rx="12" fill={screen} />
            <rect x="60" y="36" width="80" height="92" rx="8" fill="none" stroke="#FFFFFF" strokeOpacity="0.2" />
            <path d="M54 42a12 12 0 0 1 12-12h40L54 110z" fill={shine} />
            <text x="100" y="92" textAnchor="middle" fontFamily="Saira Condensed, sans-serif" fontWeight="800" fontSize="28" fill="#FFFFFF">SSD</text>
            <rect x="86" y="128" width="28" height="8" rx="2" fill="#26334A" />
          </g>
          <g transform="rotate(12 150 110)">
            <rect x="140" y="80" width="26" height="52" rx="6" fill="#E2752F" />
            <rect x="145" y="70" width="16" height="12" rx="2" fill="#B7C3D6" />
          </g>
        </g>
      );
    case "monitor":
      return (
        <g>
          <Shadow rx={62} />
          <rect x="22" y="16" width="156" height="98" rx="6" fill="#0E1726" />
          <rect x="25" y="19" width="150" height="88" rx="2" fill={screen} />
          <ScreenUi x={25} y={19} w={150} h={88} />
          <path d="M25 19h76l-40 88H25z" fill={shine} />
          <rect x="22" y="107" width="156" height="7" fill="#26334A" />
          <rect x="94" y="114" width="12" height="20" fill={dark} />
          <path d="M70 134h60l4 6H66z" fill={dark} />
        </g>
      );
    case "mouse":
      return (
        <g>
          <Shadow rx={44} />
          <path d="M100 20c-28 0-42 24-42 56 0 36 16 62 42 62s42-26 42-62c0-32-14-56-42-56z" fill={dark} />
          <path d="M100 20c-28 0-42 24-42 56h42z" fill="#3A4A63" />
          <path d="M100 20v56" stroke="#0E1726" strokeWidth="2" />
          <rect x="96" y="38" width="8" height="18" rx="4" fill="#E2752F" />
          <path d="M66 60c4-22 16-34 30-36" fill="none" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
          <path d="M140 84c6 2 8 10 4 14" stroke="#0B4DAF" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case "keyboard":
      return (
        <g>
          <Shadow rx={84} />
          <path d="M14 72h172l-8 52H22z" fill={dark} />
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 12 }).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={26 + c * 12.6 + r * 1.2}
                y={80 + r * 10}
                width="10"
                height="8"
                rx="1.8"
                fill={r === 0 && c === 0 ? "#E2752F" : "#4A5A75"}
              />
            )),
          )}
          <rect x="62" y="118" width="76" height="0" />
          <rect x="64" y="113" width="72" height="0" />
        </g>
      );
    case "toner":
      return (
        <g>
          <Shadow rx={78} />
          <path d="M22 70l14-20h128l14 20v42a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8z" fill={dark} />
          <path d="M36 50h128l14 20H22z" fill="#3A4A63" />
          <rect x="22" y="94" width="156" height="12" fill="#0B4DAF" />
          <rect x="30" y="76" width="60" height="10" rx="5" fill="#E2752F" />
          <rect x="140" y="78" width="28" height="6" rx="3" fill="#7E8EA8" />
          <path d="M36 50h50L54 120H30a8 8 0 0 1-8-8V70z" fill={shine} />
        </g>
      );
    case "cartridge":
      return (
        <g>
          <Shadow rx={50} />
          <path d="M62 30h76v88a10 10 0 0 1-10 10H72a10 10 0 0 1-10-10z" fill={dark} />
          <rect x="62" y="30" width="76" height="16" rx="3" fill="#3A4A63" />
          <rect x="70" y="58" width="60" height="38" rx="4" fill="#FFFFFF" />
          <rect x="76" y="64" width="30" height="6" rx="3" fill="#0B4DAF" />
          <rect x="76" y="76" width="48" height="4" rx="2" fill="#B7C3D6" />
          <rect x="76" y="84" width="38" height="4" rx="2" fill="#B7C3D6" />
          <rect x="84" y="112" width="32" height="10" rx="2" fill="#E2752F" />
          <path d="M62 30h34l-34 70z" fill={shine} />
        </g>
      );
    case "ribbon":
      return (
        <g>
          <Shadow rx={70} />
          <rect x="30" y="50" width="140" height="60" rx="12" fill={dark} />
          <circle cx="70" cy="80" r="22" fill="#26334A" stroke="#5B6B85" strokeWidth="2" />
          <circle cx="130" cy="80" r="22" fill="#26334A" stroke="#5B6B85" strokeWidth="2" />
          <circle cx="70" cy="80" r="8" fill="#E2752F" />
          <circle cx="130" cy="80" r="8" fill="#0B4DAF" />
          <path d="M70 102h60" stroke="#0E1726" strokeWidth="5" />
          <path d="M48 110h104v8H48z" fill="#3A4A63" />
        </g>
      );
    case "ups":
      return (
        <g>
          <Shadow rx={46} />
          <rect x="60" y="18" width="80" height="120" rx="10" fill={dark} />
          <rect x="60" y="18" width="80" height="20" rx="10" fill="#3A4A63" />
          <rect x="72" y="48" width="56" height="26" rx="4" fill={screen} />
          <path d="M98 52l-8 12h8l-4 8 12-14h-8l4-6z" fill="#FFFFFF" />
          <circle cx="100" cy="94" r="10" fill="#0E1726" stroke="#E2752F" strokeWidth="3" />
          <path d="M100 88v6" stroke="#E2752F" strokeWidth="3" strokeLinecap="round" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x="72" y={112 + i * 5} width="56" height="2" rx="1" fill="#5B6B85" />
          ))}
          <path d="M60 28h30L60 110z" fill={shine} />
        </g>
      );
    case "server":
      return (
        <g>
          <Shadow rx={52} />
          <rect x="54" y="14" width="92" height="126" rx="8" fill={dark} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="62" y={24 + i * 26} width="76" height="20" rx="3" fill="#26334A" />
              {[0, 1, 2, 3, 4, 5].map((j) => (
                <rect key={j} x={68 + j * 7} y={30 + i * 26} width="4" height="8" rx="1" fill="#4A5A75" />
              ))}
              <circle cx="122" cy={34 + i * 26} r="2.4" fill={i === 1 ? "#E2752F" : "#5EA2FF"} />
              <circle cx="130" cy={34 + i * 26} r="2.4" fill="#3BD08F" />
            </g>
          ))}
          <path d="M54 22h36l-36 90z" fill={shine} />
        </g>
      );
    case "cctv":
      return (
        <g>
          <Shadow rx={60} />
          <rect x="40" y="18" width="18" height="34" rx="4" fill={body} stroke="#B7C3D6" />
          <path d="M49 52v14" stroke="#B7C3D6" strokeWidth="6" />
          <g transform="rotate(14 110 80)">
            <rect x="46" y="62" width="120" height="44" rx="20" fill={body} stroke="#B7C3D6" />
            <rect x="140" y="58" width="34" height="52" rx="10" fill={dark} />
            <circle cx="157" cy="84" r="15" fill="#0E1726" />
            <circle cx="157" cy="84" r="9" fill={screen} />
            <circle cx="154" cy="81" r="3" fill="#FFFFFF" opacity="0.6" />
            <circle cx="70" cy="84" r="3" fill="#E2752F" />
          </g>
          <path d="M150 118c6 4 12 4 18 0M146 126c10 6 20 6 30 0" stroke="#E2752F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      );
    case "phone":
      return (
        <g>
          <Shadow rx={68} />
          <path d="M40 60h120l14 64a8 8 0 0 1-8 10H34a8 8 0 0 1-8-10z" fill={body} stroke="#B7C3D6" />
          <path d="M30 34c0-8 6-12 14-12h20c8 0 12 6 10 12l-4 26H40z" fill={dark} />
          <rect x="88" y="70" width="60" height="22" rx="3" fill={dark} />
          <rect x="92" y="74" width="52" height="14" rx="1.5" fill={screen} />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2].map((c) => (
              <rect key={`${r}${c}`} x={92 + c * 18} y={98 + r * 8} width="14" height="5" rx="2" fill={r === 3 && c === 2 ? "#E2752F" : "#7E8EA8"} />
            )),
          )}
          <path d="M48 74v40" stroke="#5B6B85" strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    case "router":
      return (
        <g>
          <Shadow rx={74} />
          <path d="M58 62l-8-46M100 62V12M142 62l8-46" stroke="#26334A" strokeWidth="6" strokeLinecap="round" />
          <path d="M70 30a42 42 0 0 1 60 0M80 40a28 28 0 0 1 40 0" stroke="#E2752F" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M28 70h144l10 40a8 8 0 0 1-8 10H26a8 8 0 0 1-8-10z" fill={dark} />
          <path d="M28 70h144l4 16H24z" fill="#3A4A63" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={46 + i * 14} cy="102" r="2.6" fill={i < 4 ? "#3BD08F" : "#5EA2FF"} />
          ))}
          <rect x="134" y="98" width="30" height="8" rx="2" fill="#0B4DAF" />
        </g>
      );
    case "shield":
      return (
        <g>
          <Shadow rx={50} />
          <path d="M100 14l52 18v40c0 34-22 58-52 70-30-12-52-36-52-70V32z" fill={screen} />
          <path d="M100 14l52 18v40c0 34-22 58-52 70z" fill="#072F6B" opacity="0.35" />
          <path d="M76 80l16 16 32-36" stroke="#FFFFFF" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="152" cy="34" r="11" fill="#E2752F" />
          <path d="M147 34h10M152 29v10" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case "office":
      return (
        <g>
          <Shadow rx={66} />
          <rect x="40" y="26" width="84" height="104" rx="8" fill={screen} transform="rotate(-6 82 78)" />
          <rect x="76" y="20" width="84" height="110" rx="8" fill={body} stroke="#B7C3D6" />
          <rect x="88" y="34" width="44" height="6" rx="3" fill="#0B4DAF" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="88" y={50 + i * 10} width={i % 2 ? 48 : 60} height="4" rx="2" fill="#B7C3D6" />
          ))}
          <rect x="88" y="104" width="26" height="14" rx="3" fill="#E2752F" />
          <rect x="120" y="104" width="28" height="14" rx="3" fill="#DCE6F5" />
        </g>
      );
    case "management":
      return (
        <g>
          <Shadow rx={72} />
          <rect x="28" y="20" width="144" height="110" rx="10" fill={body} stroke="#B7C3D6" />
          <rect x="28" y="20" width="144" height="16" rx="8" fill={dark} />
          <circle cx="40" cy="28" r="2.5" fill="#E2752F" />
          <circle cx="48" cy="28" r="2.5" fill="#7E8EA8" />
          {[30, 48, 38, 62, 54, 74].map((h, i) => (
            <rect key={i} x={46 + i * 16} y={116 - h} width="10" height={h} rx="2" fill={i === 5 ? "#E2752F" : "#0B4DAF"} opacity={0.55 + i * 0.08} />
          ))}
          <path d="M44 84l24-14 22 8 24-20 22 4 24-18" stroke="#072F6B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      );
    case "pos":
      return (
        <g>
          <Shadow rx={64} />
          <path d="M84 108h32l10 26H74z" fill={dark} />
          <rect x="52" y="128" width="96" height="10" rx="4" fill="#26334A" />
          <g transform="rotate(-8 100 64)">
            <rect x="40" y="18" width="120" height="90" rx="8" fill={dark} />
            <rect x="46" y="24" width="108" height="76" rx="3" fill={screen} />
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <rect key={`${r}${c}`} x={54 + c * 22} y={32 + r * 20} width="18" height="15" rx="3" fill="#FFFFFF" opacity={0.15 + ((r + c) % 3) * 0.08} />
              )),
            )}
            <rect x="124" y="32" width="24" height="56" rx="3" fill="#FFFFFF" opacity="0.2" />
            <rect x="124" y="76" width="24" height="12" rx="3" fill="#E2752F" />
          </g>
        </g>
      );
    case "receipt":
      return (
        <g>
          <Shadow rx={56} />
          <path d="M76 18h48v58H76z" fill="#FFFFFF" stroke="#D0D9E6" />
          <path d="M76 18l6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4v8H76z" fill="#E6ECF4" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x="84" y={32 + i * 9} width={i === 3 ? 20 : 32} height="3" rx="1.5" fill={i === 3 ? "#E2752F" : "#A9B6CA"} />
          ))}
          <rect x="52" y="64" width="96" height="70" rx="14" fill={dark} />
          <rect x="66" y="62" width="68" height="8" rx="3" fill="#0E1726" />
          <circle cx="130" cy="114" r="5" fill="#E2752F" />
          <rect x="64" y="110" width="30" height="8" rx="4" fill="#4A5A75" />
          <path d="M52 78a14 14 0 0 1 14-14h20L52 120z" fill={shine} />
        </g>
      );
    case "barcode":
      return (
        <g>
          <Shadow rx={56} />
          <path d="M150 34l30 48" stroke="#E2752F" strokeWidth="2" opacity="0.6" />
          <path d="M150 34l40 30" stroke="#E2752F" strokeWidth="2" opacity="0.4" />
          <g transform="rotate(-24 100 80)">
            <path d="M54 46h86a14 14 0 0 1 14 14v12a14 14 0 0 1-14 14h-36l-8 50a8 8 0 0 1-8 7H80a6 6 0 0 1-6-7l6-50H54a14 14 0 0 1-14-14V60a14 14 0 0 1 14-14z" fill={dark} />
            <rect x="140" y="52" width="10" height="28" rx="3" fill="#E2752F" />
            <rect x="90" y="90" width="12" height="16" rx="4" fill="#0B4DAF" />
          </g>
          <g transform="translate(26 118)">
            {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2].map((w, i, arr) => (
              <rect key={i} x={arr.slice(0, i).reduce((a, b) => a + b + 2, 0)} y="0" width={w} height="22" fill="#26334A" />
            ))}
          </g>
        </g>
      );
    case "inverter":
      return (
        <g>
          <Shadow rx={56} />
          <rect x="50" y="14" width="100" height="126" rx="10" fill={body} stroke="#B7C3D6" />
          <rect x="62" y="26" width="76" height="34" rx="5" fill={dark} />
          <rect x="66" y="30" width="68" height="26" rx="3" fill={screen} />
          <path d="M72 46c6-10 10-10 16 0s10 10 16 0 10-10 16 0" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={74 + i * 12} cy="72" r="3.2" fill={["#3BD08F", "#E2752F", "#5EA2FF"][i]} />
          ))}
          <circle cx="152" cy="22" r="14" fill="#FFB547" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4;
            return <path key={i} d={`M${152 + Math.cos(a) * 18} ${22 + Math.sin(a) * 18}l${Math.cos(a) * 6} ${Math.sin(a) * 6}`} stroke="#FFB547" strokeWidth="3" strokeLinecap="round" />;
          })}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x="66" y={88 + i * 7} width="68" height="3" rx="1.5" fill="#C8D3E3" />
          ))}
          <rect x="62" y="134" width="12" height="10" rx="2" fill="#26334A" />
          <rect x="126" y="134" width="12" height="10" rx="2" fill="#26334A" />
        </g>
      );
    case "battery":
      return (
        <g>
          <Shadow rx={70} />
          <rect x="34" y="34" width="132" height="98" rx="10" fill={dark} />
          <rect x="34" y="34" width="132" height="18" rx="9" fill="#3A4A63" />
          <rect x="52" y="24" width="18" height="12" rx="2" fill="#E2752F" />
          <rect x="130" y="24" width="18" height="12" rx="2" fill="#7E8EA8" />
          <rect x="48" y="64" width="104" height="52" rx="6" fill="#0E1726" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={54 + i * 24} y="70" width="20" height="40" rx="3" fill={i < 3 ? "#3BD08F" : "#26334A"} opacity={0.6 + i * 0.12} />
          ))}
          <path d="M34 44a10 10 0 0 1 10-10h36L34 116z" fill={shine} />
        </g>
      );
    case "board":
      return (
        <g>
          <Shadow rx={74} />
          <rect x="20" y="14" width="160" height="104" rx="6" fill="#0E1726" />
          <rect x="25" y="19" width="150" height="94" rx="2" fill="#F4F7FB" />
          <path d="M40 80c14-30 30-30 40-10s24 18 34-6" stroke="#0B4DAF" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="132" cy="50" r="16" fill="none" stroke="#E2752F" strokeWidth="4" />
          <rect x="40" y="30" width="46" height="6" rx="3" fill="#B7C3D6" />
          <rect x="120" y="86" width="40" height="16" rx="3" fill="#DCE6F5" />
          <path d="M150 96l18-24" stroke="#26334A" strokeWidth="5" strokeLinecap="round" />
          <path d="M96 118v18M80 140h40" stroke="#26334A" strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    case "stand":
      return (
        <g>
          <Shadow rx={70} />
          <rect x="54" y="20" width="92" height="56" rx="4" fill={dark} opacity="0.35" />
          <rect x="94" y="30" width="12" height="96" rx="3" fill={dark} />
          <rect x="72" y="40" width="56" height="26" rx="3" fill="#3A4A63" />
          <path d="M60 126h80" stroke="#26334A" strokeWidth="8" strokeLinecap="round" />
          <path d="M100 126l-46 8M100 126l46 8" stroke="#26334A" strokeWidth="6" strokeLinecap="round" />
          <circle cx="52" cy="136" r="5" fill="#E2752F" />
          <circle cx="148" cy="136" r="5" fill="#E2752F" />
        </g>
      );
    case "hub":
      return (
        <g>
          <Shadow rx={70} />
          <path d="M150 74c20 0 30 10 30 30s-14 34-40 34" stroke="#26334A" strokeWidth="6" fill="none" strokeLinecap="round" />
          <rect x="30" y="54" width="122" height="44" rx="14" fill={body} stroke="#B7C3D6" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={42 + i * 22} y="70" width="16" height="10" rx="2" fill={dark} />
          ))}
          <rect x="132" y="70" width="10" height="10" rx="5" fill="#E2752F" />
          <rect x="116" y="130" width="28" height="14" rx="3" fill="#0B4DAF" />
        </g>
      );
    case "shredder":
      return (
        <g>
          <Shadow rx={56} />
          <path d="M76 12h48v34H76z" fill="#FFFFFF" stroke="#D0D9E6" />
          <rect x="84" y="22" width="30" height="3" rx="1.5" fill="#A9B6CA" />
          <rect x="52" y="40" width="96" height="24" rx="6" fill={dark} />
          <rect x="68" y="48" width="64" height="4" rx="2" fill="#0E1726" />
          <circle cx="138" cy="52" r="3" fill="#E2752F" />
          <path d="M56 64h88l-6 74H62z" fill={body} stroke="#B7C3D6" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={70 + i * 11} y="76" width="4" height="50" rx="2" fill="#DCE6F5" />
          ))}
        </g>
      );
    case "paper":
      return (
        <g>
          <Shadow rx={68} />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M34 ${118 - i * 8}l66 -22 66 22 -66 22z`} fill={i === 3 ? "#FFFFFF" : "#E6ECF4"} stroke="#C8D3E3" />
          ))}
          <path d="M34 94l66-22 66 22-66 22z" fill={screen} />
          <path d="M60 94l40-13 40 13-40 13z" fill="#FFFFFF" opacity="0.9" />
          <text x="100" y="98" textAnchor="middle" fontFamily="Saira Condensed, sans-serif" fontWeight="800" fontSize="12" fill="#0B4DAF">A4</text>
          <path d="M34 94v8l66 22 66-22v-8" fill="#072F6B" opacity="0.6" />
        </g>
      );
    case "webcam":
      return (
        <g>
          <Shadow rx={52} />
          <rect x="44" y="40" width="112" height="56" rx="28" fill={dark} />
          <circle cx="100" cy="68" r="20" fill="#0E1726" stroke="#5B6B85" strokeWidth="2" />
          <circle cx="100" cy="68" r="12" fill={screen} />
          <circle cx="96" cy="64" r="4" fill="#FFFFFF" opacity="0.55" />
          <circle cx="66" cy="68" r="3" fill="#3BD08F" />
          <rect x="128" y="64" width="16" height="8" rx="4" fill="#E2752F" />
          <path d="M84 96l-10 24h52l-10-24" fill="#26334A" />
          <rect x="62" y="118" width="76" height="8" rx="4" fill="#3A4A63" />
        </g>
      );
  }
}

export function DeviceIllustration({ kind, className }: { kind: IllustrationKind; className?: string | undefined }) {
  const uid = useId().replace(/:/g, "");
  const ids: Ids = {
    body: `b${uid}`,
    dark: `d${uid}`,
    screen: `s${uid}`,
    accent: `a${uid}`,
    shine: `h${uid}`,
  };
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden role="img">
      <Defs ids={ids} />
      {draw(kind, ids)}
    </svg>
  );
}
