export function LogoMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#FCECE8" />
      <path d="M8 24a12 12 0 0 1 24 0" fill="none" stroke="#E76943" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 31s-8-4.800-8-10a4.200 4.200 0 0 1 8-1.800A4.200 4.200 0 0 1 28 21c0 5.200-8 10-8 10Z" fill="#245B33" />
      <circle cx="31" cy="9" r="2" fill="#E76943" />
    </svg>
  );
}

export default function Logo({ light = false, size = 36 }) {
  return (
    <span className={"logo" + (light ? " light" : "")}>
      <LogoMark size={size} />
      <span className="logo-text">Little <span>Heaven</span></span>
    </span>
  );
}
