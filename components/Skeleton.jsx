// Placeholder blocks shown while a page waits for plans and prices.
export const Sk = ({ w, h = "1rem", r, className = "" }) => <span className={`sk ${className}`} style={{ width: w, height: h, borderRadius: r }} aria-hidden="true" />;

export function PageSkeleton({ cards = 3, hero = true }) {
  return (
    <div role="status" aria-label="Loading">
      {hero && (
        <section className="sk-hero"><div className="container">
          <Sk w="8rem" h=".8rem" /><Sk w="min(28rem,80%)" h="2.4rem" className="sk-gap" /><Sk w="min(36rem,90%)" h="1rem" /><Sk w="min(26rem,70%)" h="1rem" />
        </div></section>
      )}
      <section className="section"><div className="container">
        <div className="sk-grid">
          {Array.from({ length: cards }).map((_, i) => (
            <div className="sk-card" key={i}>
              <Sk w="60%" h="1.4rem" /><Sk w="40%" h=".8rem" />
              <Sk h=".9rem" /><Sk h=".9rem" /><Sk w="80%" h=".9rem" />
              <div className="sk-row"><Sk w="5rem" h="1rem" /><Sk w="6rem" h="2.4rem" r="5rem" /></div>
            </div>
          ))}
        </div>
      </div></section>
    </div>
  );
}
