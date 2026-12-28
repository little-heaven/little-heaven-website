import { Sk } from "@/components/Skeleton";
export default function Loading() {
  return (
    <section className="section tint"><div className="container" role="status" aria-label="Loading">
      <Sk w="14rem" h="2.2rem" /><div className="sk-gap" />
      <div className="sk-card"><Sk w="40%" h="1.2rem" /><Sk h="3rem" r=".75rem" /><Sk h="3rem" r=".75rem" /><Sk h="3rem" r=".75rem" /></div>
    </div></section>
  );
}
