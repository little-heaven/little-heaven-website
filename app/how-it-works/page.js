import { pageMeta, faqLd } from "@/lib/seo";
import { faqs } from "@/lib/data";
import { HOW_STEPS } from "@/lib/content";
import { pageLd, howToLd } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import { PageHero, Head, HowTimeline, HowChoose, HowPromises, CTA } from "@/components/Sections";

export const metadata = pageMeta("how-it-works");

const QA = ["How do I book a service?", "What are add-ons?", "Do you offer services at home?", "What if we don't like our caregiver?"];
const items = QA.map((q) => faqs.find((f) => f[0] === q)).filter(Boolean);

export default function Page() {
  return (
    <>
      <JsonLd data={faqLd(items)} />
      <JsonLd data={howToLd("How to book care with Little Heaven", HOW_STEPS)} />
      <JsonLd data={pageLd({ path: "/how-it-works", name: "How Little Heaven works", description: "Five clear steps from first message to care at home." })} />
      <PageHero eyebrow="How it works" title="From first message to care at home" text="Five clear steps. You choose and tell us what you need. We match, confirm and begin. Then we stay with you." crumbs={[["How it works", "/how-it-works"]]} />
      <HowTimeline />
      <HowChoose />
      <HowPromises />
      <section className="section tint">
        <div className="container narrow">
          <Head eyebrow="Quick answers" title="Before you start" />
          {items.map(([q, a]) => (
            <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{a}</p></details>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
