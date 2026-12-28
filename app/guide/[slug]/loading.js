import { Sk } from "@/components/Skeleton";
export default function Loading() {
  return (
    <section className="section"><div className="container sk-pdp" role="status" aria-label="Loading">
      <Sk h="22rem" r="1.25rem" />
      <div className="sk-card">
        <Sk w="30%" h=".8rem" /><Sk w="80%" h="2.2rem" /><Sk h=".9rem" /><Sk w="70%" h=".9rem" />
        <div className="sk-row"><Sk w="5rem" h="1.6rem" r="5rem" /><Sk w="5rem" h="1.6rem" r="5rem" /><Sk w="5rem" h="1.6rem" r="5rem" /></div>
        <Sk w="45%" h="2rem" /><Sk h="3.2rem" r=".75rem" />
      </div>
    </div></section>
  );
}
