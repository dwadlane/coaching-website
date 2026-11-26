import { Reveal } from "./Reveal";
import { QuizButton } from "./QuizButton";

export function FinalCta() {
  return (
    <section aria-labelledby="final-heading" className="bg-teal-wash px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <Reveal>
            {/* [DRAFT - ELLE TO APPROVE] closing copy */}
            <h2
              id="final-heading"
              className="font-serif text-4xl font-medium tracking-tight text-ink md:text-5xl"
            >
              Two minutes of honest questions
            </h2>
            <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-mist">
              Whatever you decide afterward, you will leave with better
              language for where you are.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-9 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              {/* Final CTA: instance 3 of 3 */}
              <QuizButton />
              {/* Quiet secondary path. TODO: replace href with Elle's real
                  Calendly / Cal.com booking link. */}
              <a
                href="#"
                className="flex min-h-[44px] items-center text-base font-medium text-ink underline decoration-hairline underline-offset-4 transition-colors duration-300 ease-(--ease-press) hover:decoration-teal"
              >
                Prefer to talk first? Book a free discovery call
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
