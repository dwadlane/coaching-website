import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./Reveal";

// [DRAFT - ELLE TO APPROVE] all questions and answers. The duration and
// cadence claims in particular need Elle's confirmation.
const FAQ_ITEMS = [
  {
    q: "Is this a sales funnel?",
    a: "The self-assessment is a reflection tool. Your results appear immediately, on the page. If they resonate, there is one quiet option to book a call at the end. Nothing is automatic and nothing lands in your inbox uninvited.",
  },
  {
    q: "What happens after the assessment?",
    a: "You see your results right away, with a short note on what they might mean. What you do with them is up to you. Many women simply take the language and sit with it.",
  },
  {
    q: "Is coaching the same as therapy?",
    a: "No. Therapy often looks back to heal. Coaching looks at where you are and works forward. If something comes up that belongs in therapy, Elle will say so and help you find the right support.",
  },
  {
    q: "How long does coaching usually take?",
    a: "Most clients work with Elle for three to six months, meeting every other week. Some stay longer. There is no minimum commitment.",
  },
  {
    q: "How do I know if coaching is for me?",
    a: "If you keep circling the same questions alone, a structured conversation tends to move more in an hour than another month of circling. The assessment is a low-stakes way to test that.",
  },
];

export function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <h2
            id="faq-heading"
            className="font-serif text-3xl font-medium tracking-tight text-ink md:text-4xl"
          >
            Fair questions
          </h2>
        </Reveal>

        <Reveal>
          <div className="mt-8 divide-y divide-hairline border-y border-hairline">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex min-h-[44px] cursor-pointer items-center justify-between gap-4 py-5 text-base font-medium text-ink transition-colors duration-300 ease-(--ease-press) hover:text-teal">
                  {item.q}
                  <CaretDown
                    size={18}
                    weight="light"
                    aria-hidden
                    className="faq-caret shrink-0 text-mist motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-(--ease-press)"
                  />
                </summary>
                <p className="max-w-[58ch] pb-6 text-base leading-relaxed text-mist">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
