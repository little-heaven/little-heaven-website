import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = "Little Heaven: Everything Parenthood Needs. In One Place.";

const Mark = () => (
  <svg width="104" height="104" viewBox="0 0 100 100">
    <path d="M72.5 11 A45 45 0 1 0 94.9 47.6 Q89 62 75.3 71.2 A33 33 0 1 1 66.5 21.4 A6 6 0 0 0 72.5 11Z" fill="#fff" />
    <circle cx="75.5" cy="53.5" r="8" fill="#CFB58C" />
    <path d="M44 79 C58 80.5 73 74 80.5 62.5 C77 66 71 67.5 66 68.5 C58 70 51 73 44 79Z" fill="#CFB58C" />
  </svg>
);

// Social share card (1200x630). With no options: the home card.
// With { title, sub }: a page card showing that page's title.
export function renderOg({ title, sub } = {}) {
  const page = Boolean(title);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(135deg,#0D1F3A 0%,#142D52 60%,#315C91 100%)", padding: "60px 72px", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <Mark />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 50, fontWeight: 700, letterSpacing: 11 }}>LITTLE HEAVEN</div>
            <div style={{ fontSize: 20, letterSpacing: 6, color: "#CFB58C", marginTop: 8 }}>NURTURING THE JOURNEY OF LIFE</div>
          </div>
        </div>

        {page ? (
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: title.length > 26 ? 70 : 84, lineHeight: 1.08, fontWeight: 700 }}>{title}</div>
            {sub && <div style={{ fontSize: 34, lineHeight: 1.3, color: "#C5D6EA", marginTop: 22, maxWidth: 980 }}>{sub}</div>}
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 70, lineHeight: 1.08, fontWeight: 700 }}>Everything Parenthood Needs.</div>
            <div style={{ fontSize: 70, lineHeight: 1.08, fontWeight: 700, color: "#CFB58C" }}>In One Place.</div>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#C5D6EA" }}>
          <div>Care. Discover. Nurture. Grow.</div>
          <div>Bengaluru, Karnataka</div>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
