import { useId } from "react";

// Illustrated icons for the 8 service categories: Royal Sapphire + gold, with gradients, highlights and soft shadows.
// Hand-drawn SVG, no external images. Usage: <Illo name="baby-care" size={64} />
const NAVY = "#142D52", BLUE = "#315C91", SKY = "#A9C4E0", TINT = "#EAF0F8", GOLD_D = "#BFA06C", WHITE = "#fff";

const heart = (x, y, s, fill) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 5C-6 1-6-5-1.800-5 0-5 0-3.500 0-3.500S0-5 1.800-5C6-5 6 1 0 5Z" fill={fill} />
);
const sparkle = (x, y, r, fill) => (
  <path d={`M${x} ${y - r}L${x + r * .28} ${y - r * .28}L${x + r} ${y}L${x + r * .28} ${y + r * .28}L${x} ${y + r}L${x - r * .28} ${y + r * .28}L${x - r} ${y}L${x - r * .28} ${y - r * .28}Z`} fill={fill} />
);
const shadow = (cx = 32, cy = 58, rx = 15) => <ellipse cx={cx} cy={cy} rx={rx} ry="2.400" fill={NAVY} opacity=".14" />;
const hl = (d) => <path d={d} stroke={WHITE} strokeWidth="1.800" strokeLinecap="round" fill="none" opacity=".55" />;

// each scene receives gradient fills: n (navy), b (blue), g (gold), s (skin)
const scenes = {
  "baby-care": (f) => (
    <>
      {shadow()}
      <path d="M9 57c0-14 9-22 23-22s23 8 23 22Z" fill={f.b} />
      <path d="M9 57c0-5 1.500-9 4-12 6 3 13 4 19 4s13-1 19-4c2.500 3 4 7 4 12Z" fill={NAVY} opacity=".28" />
      <path d="M24 38c3 3 13 3 16 0" stroke={f.g} strokeWidth="2.600" strokeLinecap="round" fill="none" />
      <circle cx="20.500" cy="29" r="2.800" fill={f.s} /><circle cx="43.500" cy="29" r="2.800" fill={f.s} />
      <circle cx="32" cy="28" r="12.500" fill={f.s} />
      <path d="M28 16.200c1-4.200 6.500-4.800 8 .2-2.600-1.600-5.400-1.700-8-.2Z" fill={NAVY} />
      <ellipse cx="27" cy="29" rx="1.700" ry="2" fill={NAVY} /><ellipse cx="37" cy="29" rx="1.700" ry="2" fill={NAVY} />
      <circle cx="27.600" cy="28.200" r=".6" fill={WHITE} /><circle cx="37.600" cy="28.200" r=".6" fill={WHITE} />
      <path d="M29.200 34.200c1.600 2 4 2 5.600 0" stroke={NAVY} strokeWidth="1.700" fill="none" strokeLinecap="round" />
      <circle cx="23.500" cy="33" r="2.600" fill="#F2A99A" opacity=".55" /><circle cx="40.500" cy="33" r="2.600" fill="#F2A99A" opacity=".55" />
      {hl("M25 22c1.500-2 3-3 5-3.400")}
      {heart(52, 13, 1.200, f.g)}{sparkle(11, 14, 4, f.g)}
    </>
  ),
  "mother-wellness": (f) => (
    <>
      {shadow(32, 59, 17)}
      <path d="M32 44C22 44 11 39 9 24c10 0 20 6 23 20Z" fill={SKY} />
      <path d="M32 44c10 0 21-5 23-20-10 0-20 6-23 20Z" fill={SKY} />
      <path d="M32 45C24 49 14 48 6 40c8-4 19-2 26 5Z" fill={f.b} opacity=".7" />
      <path d="M32 45c8 4 18 3 26-5-8-4-19-2-26 5Z" fill={f.b} opacity=".7" />
      <path d="M32 9c9 8 10 21 0 36C22 30 23 17 32 9Z" fill={f.n} />
      <path d="M28 20c1.500-3 3-5 4-6" stroke={WHITE} strokeWidth="1.800" strokeLinecap="round" fill="none" opacity=".45" />
      {heart(32, 31, 1.100, WHITE)}
      <path d="M10 53c7-3.500 14-3.500 22 0s15 3.500 22 0" stroke={f.g} strokeWidth="3.200" strokeLinecap="round" fill="none" />
      <circle cx="53" cy="12" r="2.600" fill={f.g} /><circle cx="11" cy="14" r="1.900" fill={f.g} />{sparkle(48, 28, 3.200, f.g)}
    </>
  ),
  "play-and-learning": (f) => (
    <>
      {shadow(32, 58.500, 22)}
      <rect x="8" y="37" width="22" height="19" rx="4.500" fill={f.b} />
      <rect x="34" y="37" width="22" height="19" rx="4.500" fill={f.g} />
      <rect x="8" y="37" width="22" height="6" rx="3" fill={WHITE} opacity=".18" /><rect x="34" y="37" width="22" height="6" rx="3" fill={WHITE} opacity=".3" />
      <g transform="rotate(-8 32 26)"><rect x="20.500" y="14.500" width="23" height="19" rx="4.500" fill={f.n} /><rect x="20.500" y="14.500" width="23" height="6" rx="3" fill={WHITE} opacity=".16" /></g>
      <circle cx="19" cy="48" r="4.600" fill={WHITE} opacity=".95" />
      <path d="M45 41.500l5 8.500H40Z" fill={WHITE} opacity=".95" />
      <path d="M25.500 25.500l3.500 3.500 7-7.500" stroke={f.g} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {sparkle(53, 12, 6, f.g)}{sparkle(12, 20, 3.200, f.g)}
    </>
  ),
  consultations: (f) => (
    <>
      {shadow(32, 59.500, 20)}
      <rect x="7" y="10" width="50" height="37" rx="7" fill={f.n} />
      <rect x="11" y="14" width="42" height="29" rx="4" fill={TINT} />
      <circle cx="32" cy="23.500" r="6.500" fill={f.s} />
      <path d="M26 20c1-5 11-5 12 0-3-1.800-9-1.800-12 0Z" fill={NAVY} />
      <path d="M18 43c0-8 6-12 14-12s14 4 14 12Z" fill={WHITE} stroke={SKY} strokeWidth="1.200" />
      <path d="M27 32.500c0 5.500 2.200 7 5 7s5-1.500 5-7" stroke={f.n} strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="37" cy="40" r="2.200" fill={f.g} />
      <path d="M23 52.500h18" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
      <circle cx="49" cy="44" r="10" fill={f.g} stroke={WHITE} strokeWidth="2.800" />
      <path d="M49 38.500v11M43.500 44h11" stroke={NAVY} strokeWidth="3.200" strokeLinecap="round" />
    </>
  ),
  "family-moments": (f) => (
    <>
      {shadow(32, 58.500, 22)}
      <path d="M8 55c0-12 5-19 12-19s12 7 12 19Z" fill={f.b} />
      <path d="M32 55c0-12 5-19 12-19s12 7 12 19Z" fill={f.n} />
      <circle cx="20" cy="26" r="7" fill={f.s} /><path d="M13.500 23c1-6 12-6 13 0-4-2.600-9-2.600-13 0Z" fill="#7A4B2A" />
      <circle cx="44" cy="26" r="7" fill={f.s} /><path d="M37 24c1-7 13-7 14 1-4-3-10-3-14-1Z" fill={NAVY} />
      <path d="M22 56c0-7 4-12 10-12s10 5 10 12Z" fill={f.g} />
      <circle cx="32" cy="39" r="6" fill={f.s} /><path d="M26.500 37c1-4.500 10-4.500 11 0-3-2-8-2-11 0Z" fill="#7A4B2A" />
      <circle cx="18" cy="26.500" r=".9" fill={NAVY} /><circle cx="22" cy="26.500" r=".9" fill={NAVY} /><circle cx="42" cy="26.500" r=".9" fill={NAVY} /><circle cx="46" cy="26.500" r=".9" fill={NAVY} />
      {heart(32, 15, 1.600, f.g)}
      {sparkle(10, 12, 3.400, f.g)}{sparkle(56, 12, 3.400, SKY)}
    </>
  ),
  "childrens-interests": (f) => (
    <>
      {shadow(30, 58.500, 18)}
      <path d="M31 10C16 10 7 21 9 34c2 13 14 20 23 18 7-1.500 5-8 8-10.500 5-3.500 15 0 15-10.500C55 20 46 10 31 10Z" fill={WHITE} stroke={NAVY} strokeWidth="2.400" strokeLinejoin="round" />
      <path d="M31 10C16 10 7 21 9 34c1 4 3 7 6 10C10 32 16 18 31 10Z" fill={TINT} />
      <circle cx="20" cy="29" r="4.600" fill={f.b} /><circle cx="31" cy="21" r="4.600" fill={f.g} />
      <circle cx="43" cy="25" r="4.600" fill={f.n} /><circle cx="21" cy="41" r="4.600" fill={SKY} />
      <circle cx="33" cy="44" r="3.200" fill={TINT} stroke={NAVY} strokeWidth="1.600" />
      <path d="M53 7L38 31" stroke={f.g} strokeWidth="4" strokeLinecap="round" />
      <path d="M38 31l-3.500 5.500c3.500.5 7-2 6.500-6Z" fill={f.b} />
      {sparkle(55, 38, 3.600, f.g)}
    </>
  ),
  products: (f) => (
    <>
      {shadow(32, 59, 13)}
      <path d="M27.500 20c0-10 2-12.500 4.500-12.500s4.500 2.500 4.500 12.500Z" fill={f.g} />
      <rect x="18" y="19" width="28" height="9" rx="3.500" fill={f.n} />
      <rect x="20.500" y="27" width="23" height="30" rx="8" fill={WHITE} stroke={f.b} strokeWidth="2.600" />
      <path d="M22.500 41h19v8a6 6 0 0 1-6 6h-7a6 6 0 0 1-6-6Z" fill={SKY} />
      <path d="M22.500 41c3-2.500 6 2 9.500 0s6.500 2.500 9.500 0" stroke={f.b} strokeWidth="1.800" fill="none" />
      {heart(32, 47, 1.100, f.g)}
      {hl("M25 32v6")}
      {sparkle(52, 14, 5, f.g)}{sparkle(13, 22, 3, f.g)}
    </>
  ),
  community: (f) => (
    <>
      {shadow(32, 58.500, 24)}
      <path d="M3 55c0-11 5-17 11-17s11 6 11 17Z" fill={f.b} />
      <path d="M39 55c0-11 5-17 11-17s11 6 11 17Z" fill={f.g} />
      <circle cx="14" cy="30" r="6.200" fill={f.s} /><path d="M8 28c1-6 11-6 12 0-3.500-2.500-8.500-2.500-12 0Z" fill={NAVY} />
      <circle cx="50" cy="30" r="6.200" fill={f.s} /><path d="M44 28c1-6 11-6 12 0-3.500-2.500-8.500-2.500-12 0Z" fill="#7A4B2A" />
      <path d="M16 57c0-13 6-21 16-21s16 8 16 21Z" fill={f.n} />
      <circle cx="32" cy="25" r="8" fill={f.s} /><path d="M24.500 23c1-7 14-7 15 0-4.500-3-10.500-3-15 0Z" fill="#7A4B2A" />
      <circle cx="29" cy="26" r="1" fill={NAVY} /><circle cx="35" cy="26" r="1" fill={NAVY} />
      <path d="M29.500 29.500c1.500 1.500 3.500 1.500 5 0" stroke={NAVY} strokeWidth="1.300" fill="none" strokeLinecap="round" />
      {heart(32, 9, 1.400, f.g)}
    </>
  ),
};

const ALIAS = { nanny: "baby-care", mum: "mother-wellness", doctor: "consultations", toddler: "play-and-learning", parents: "community" };

export default function Illo({ name, size = 64 }) {
  const uid = useId().replace(/:/g, "");
  const key = scenes[name] ? name : ALIAS[name];
  if (!key) return null;
  const f = { n: `url(#${uid}n)`, b: `url(#${uid}b)`, g: `url(#${uid}g)`, s: `url(#${uid}s)` };
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" className="illo">
      <defs>
        <linearGradient id={`${uid}n`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3C6BA3" /><stop offset="1" stopColor={NAVY} /></linearGradient>
        <linearGradient id={`${uid}b`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6F9BD1" /><stop offset="1" stopColor={BLUE} /></linearGradient>
        <linearGradient id={`${uid}g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#EBDBB8" /><stop offset="1" stopColor={GOLD_D} /></linearGradient>
        <linearGradient id={`${uid}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FCE9D3" /><stop offset="1" stopColor="#EFC59A" /></linearGradient>
        <radialGradient id={`${uid}bg`} cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#D9E6F5" /></radialGradient>
      </defs>
      <circle cx="32" cy="32" r="31" fill={`url(#${uid}bg)`} />
      <circle cx="32" cy="32" r="30.200" stroke={SKY} strokeOpacity=".5" strokeWidth="1.200" />
      {scenes[key](f)}
    </svg>
  );
}
