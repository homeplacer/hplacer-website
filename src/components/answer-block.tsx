import { JsonLd, faqLd } from "@/lib/jsonld";
import type { BuyerAnswer } from "@/lib/answer-blocks";

// Short, quotable buyer answers plus matching FAQPage JSON-LD. The visible
// text and the structured data come from the same array, so they never drift.
export function AnswerBlock({
  eyebrow = "Quick answers",
  title,
  items,
  className = "container-x py-14",
}: {
  eyebrow?: string;
  title: string;
  items: BuyerAnswer[];
  className?: string;
}) {
  return (
    <section className={className} aria-labelledby="quick-answers-heading">
      <JsonLd data={faqLd(items)} />
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">{eyebrow}</p>
      <h2
        id="quick-answers-heading"
        className="mt-2 font-display text-3xl font-semibold text-stone-ink"
      >
        {title}
      </h2>
      <dl className="mt-8 grid gap-5 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.q} className="rounded-card border border-stone-line bg-stone-surface p-6">
            <dt className="font-display text-lg font-semibold text-stone-ink">{item.q}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-stone-muted">{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
