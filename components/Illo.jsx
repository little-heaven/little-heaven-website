// Two-tone illustrated icons for the 8 service categories (Royal Sapphire + gold).
// Hand-drawn SVG, no external images. Usage: <Illo name="baby-care" size={64} />
const NAVY = "#142D52", BLUE = "#315C91", SKY = "#A9C4E0", TINT = "#EAF0F8", GOLD = "#CFB58C", GOLD_D = "#BFA06C", SKIN = "#F6D9BC", WHITE = "#fff";

const heart = (x, y, s = 1, c = GOLD_D) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 5C-6 1-6-5-1.800-5 0-5 0 -3.500 0-3.500S0-5 1.800-5C6-5 6 1 0 5Z" fill={c} />
);

const art = {
  "baby-care": (
    <>
      <path d="M10 56c0-13 9-20 22-20s22 7 22 20Z" fill={BLUE} />
      <path d="M10 56c0-4 1-7 3-10 6 3 14 4 19 4s13-1 19-4c2 3 3 6 3 10Z" fill={NAVY} opacity=".35" />
      <circle cx="32" cy="28" r="12" fill={SKIN} />
      <path d="M29 16c1-4 6-4 7 0-2-1-5-1-7 0Z" fill={NAVY} />
      <circle cx="27.500" cy="29" r="1.500" fill={NAVY} /><circle cx="36.500" cy="29" r="1.500" fill={NAVY} />
      <path d="M29.500 34c1.500 1.800 3.500 1.800 5 0" stroke={NAVY} strokeWidth="1.600" fill="none" strokeLinecap="round" />
      <circle cx="24.500" cy="33" r="2.200" fill={GOLD} opacity=".7" /><circle cx="39.500" cy="33" r="2.200" fill={GOLD} opacity=".7" />
      {heart(51, 15, 1.1)}
    </>
  ),
  "mother-wellness": (
    <>
      <path d="M32 12c8 8 9 19 0 31-9-12-8-23 0-31Z" fill={BLUE} />
      <path d="M32 43C22 43 12 38 10 24c10 0 19 6 22 19Z" fill={SKY} />
      <path d="M32 43c10 0 20-5 22-19-10 0-19 6-22 19Z" fill={SKY} />
      <path d="M32 43C24 46 15 45 8 38c8-3 18-1 24 5Z" fill={BLUE} opacity=".55" />
      <path d="M32 43c8 3 17 2 24-5-8-3-18-1-24 5Z" fill={BLUE} opacity=".55" />
      <path d="M12 52c6-3 12-3 20 0s14 3 20 0" stroke={GOLD_D} strokeWidth="3" strokeLinecap="round" fill="none" />
      {heart(32, 28, .9, WHITE)}
      <circle cx="52" cy="14" r="2.500" fill={GOLD} /><circle cx="12" cy="16" r="1.800" fill={GOLD} />
    </>
  ),
  "play-and-learning": (
    <>
      <rect x="9" y="37" width="21" height="17" rx="4" fill={BLUE} />
      <rect x="34" y="37" width="21" height="17" rx="4" fill={GOLD} />
      <g transform="rotate(-9 32 27)"><rect x="21" y="17" width="21" height="17" rx="4" fill={NAVY} /></g>
      <circle cx="19.500" cy="45.500" r="4" fill={WHITE} opacity=".9" />
      <path d="M44.500 41l4 7h-8z" fill={WHITE} opacity=".95" />
      <path d="M26 26l3 3 6-6" stroke={GOLD} strokeWidth="2.600" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M52 10l1.800 4.200 4.200 1.800-4.200 1.800L52 22l-1.800-4.200L46 16l4.200-1.800Z" fill={GOLD_D} />
    </>
  ),
  consultations: (
    <>
      <rect x="8" y="12" width="48" height="34" rx="6" fill={BLUE} />
      <rect x="12" y="16" width="40" height="26" rx="3.500" fill={TINT} />
      <circle cx="32" cy="25" r="6" fill={SKIN} />
      <path d="M20 42c0-8 5-11 12-11s12 3 12 11Z" fill={WHITE} stroke={SKY} strokeWidth="1.200" />
      <path d="M27 33c0 5 2 6 5 6s5-1 5-6" stroke={NAVY} strokeWidth="1.800" fill="none" strokeLinecap="round" />
      <circle cx="37" cy="39" r="2" fill={GOLD_D} />
      <path d="M22 52h20" stroke={BLUE} strokeWidth="3.500" strokeLinecap="round" />
      <circle cx="49" cy="43" r="9" fill={GOLD} stroke={WHITE} strokeWidth="2.500" />
      <path d="M49 38.500v9M44.500 43h9" stroke={NAVY} strokeWidth="2.800" strokeLinecap="round" />
    </>
  ),
  "family-moments": (
    <>
      <circle cx="20" cy="20" r="6" fill={SKIN} /><path d="M10 46c0-10 4-16 10-16s10 6 10 16Z" fill={BLUE} />
      <circle cx="44" cy="20" r="6" fill={SKIN} /><path d="M34 46c0-10 4-16 10-16s10 6 10 16Z" fill={NAVY} />
      <circle cx="32" cy="33" r="5" fill={SKIN} /><path d="M24 54c0-8 3-13 8-13s8 5 8 13Z" fill={GOLD} />
      {heart(32, 13, 1.300)}
      <circle cx="10" cy="12" r="2" fill={GOLD} /><circle cx="55" cy="10" r="2" fill={SKY} /><circle cx="56" cy="30" r="1.500" fill={GOLD} />
    </>
  ),
  "childrens-interests": (
    <>
      <path d="M32 11C17 11 8 22 10 35c2 12 13 19 22 17 7-1 5-8 8-10 5-3 14 0 14-10C54 21 46 11 32 11Z" fill={WHITE} stroke={NAVY} strokeWidth="2.200" strokeLinejoin="round" />
      <circle cx="21" cy="28" r="4.200" fill={BLUE} /><circle cx="31" cy="21" r="4.200" fill={GOLD} />
      <circle cx="42" cy="24" r="4.200" fill={NAVY} /><circle cx="22" cy="40" r="4.200" fill={SKY} />
      <circle cx="34" cy="43" r="3" fill={TINT} stroke={NAVY} strokeWidth="1.500" />
      <path d="M52 8L38 30" stroke={GOLD_D} strokeWidth="3.500" strokeLinecap="round" />
      <path d="M38 30l-3 5c3 0 6-2 6-5Z" fill={BLUE} />
    </>
  ),
  products: (
    <>
      <path d="M28 20c0-9 2-11 4-11s4 2 4 11Z" fill={GOLD} />
      <rect x="19" y="19" width="26" height="8" rx="3" fill={NAVY} />
      <rect x="21" y="27" width="22" height="28" rx="7" fill={WHITE} stroke={BLUE} strokeWidth="2.400" />
      <path d="M23 40h18v8a5 5 0 0 1-5 5h-8a5 5 0 0 1-5-5Z" fill={SKY} />
      <path d="M23 40c3-2 6 2 9 0s6 2 9 0" stroke={BLUE} strokeWidth="1.600" fill="none" />
      {heart(32, 46, 1, GOLD_D)}
      <path d="M52 14l1.600 3.600 3.600 1.600-3.600 1.600L52 24.400l-1.600-3.600-3.600-1.600 3.600-1.600Z" fill={GOLD} />
    </>
  ),
  community: (
    <>
      <circle cx="16" cy="28" r="6" fill={SKIN} /><path d="M5 52c0-11 5-17 11-17s11 6 11 17Z" fill={BLUE} />
      <circle cx="48" cy="28" r="6" fill={SKIN} /><path d="M37 52c0-11 5-17 11-17s11 6 11 17Z" fill={GOLD} />
      <circle cx="32" cy="24" r="7.500" fill={SKIN} /><path d="M18 54c0-13 6-20 14-20s14 7 14 20Z" fill={NAVY} />
      {heart(32, 8, 1.200)}
    </>
  ),
};

// Friendly aliases used by the "What do you need today?" cards
const ALIAS = { nanny: "baby-care", mum: "mother-wellness", doctor: "consultations", toddler: "play-and-learning", parents: "community" };

export default function Illo({ name, size = 64 }) {
  const key = art[name] ? name : ALIAS[name];
  if (!key) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" className="illo">
      <circle cx="32" cy="32" r="31" fill={TINT} />
      {art[key]}
    </svg>
  );
}
