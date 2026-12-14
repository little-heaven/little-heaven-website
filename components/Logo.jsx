// Little Heaven logo: open tapered ring (terracotta -> gold) holding a gold figure.
// Royal Sapphire palette
export const LOGO = { navy: "#142D52", blue: "#315C91", gold: "#CFB58C", slate: "#62748A" };

const RING = "M72.5 11 A45 45 0 1 0 94.9 47.6 Q89 62 75.3 71.2 A33 33 0 1 1 66.5 21.4 A6 6 0 0 0 72.5 11Z";
const BODY = "M44 79 C58 80.500 73 74 80.500 62.500 C77 66 71 67.500 66 68.500 C58 70 51 73 44 79Z";

export function LogoMark({ size = 44, light = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {!light && (
        <defs>
          <linearGradient id="lh-ring" x1="14" y1="12" x2="92" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={LOGO.navy} />
            <stop offset=".55" stopColor={LOGO.blue} />
            <stop offset="1" stopColor="#7FA3CC" />
          </linearGradient>
          <linearGradient id="lh-gold" x1="50" y1="46" x2="82" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#E3CFA8" />
            <stop offset="1" stopColor="#BFA06C" />
          </linearGradient>
        </defs>
      )}
      <path d={RING} fill={light ? "#fff" : "url(#lh-ring)"} />
      <circle cx="75.5" cy="53.5" r="8" fill={light ? LOGO.gold : "url(#lh-gold)"} />
      <path d={BODY} fill={light ? LOGO.gold : "url(#lh-gold)"} />
    </svg>
  );
}

export default function Logo({ light = false, size = 50, tagline = true }) {
  return (
    <span className={"logo" + (light ? " light" : "")}>
      <LogoMark size={size} light={light} />
      <span className="logo-text">
        <span className="logo-name">Little Heaven</span>
        {tagline && <span className="logo-tag">Nurturing the journey of life</span>}
      </span>
    </span>
  );
}
