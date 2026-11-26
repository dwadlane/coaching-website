import { Reveal } from "./Reveal";
import { QuizButton } from "./QuizButton";

export function QuizReveals() {
  return (
    <section aria-labelledby="quiz-heading" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2
            id="quiz-heading"
            className="max-w-xl font-serif text-3xl font-medium tracking-tight text-ink md:text-4xl"
          >
            What the self-assessment shows you
          </h2>
        </Reveal>

        {/* [DRAFT - ELLE TO APPROVE] all three reveal descriptions.
            3 items, 3 cells: featured + 2 stacked. Surfaces vary on purpose
            (sage wash, plain paper with hairline, camel wash: the camel cell
            carries the bible's warm differentiator). */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-sage-wash p-7 md:p-10">
              <h3 className="font-serif text-2xl font-medium text-ink md:text-3xl">
                Where you actually are
              </h3>
              <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-mist md:mt-16">
                The stage of change you are in right now, named plainly. Most
                women find this alone is worth the two minutes.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 lg:col-span-5">
            <Reveal delay={80}>
              <div className="rounded-2xl border border-hairline bg-paper p-7">
                <h3 className="font-serif text-2xl font-medium text-ink">
                  What is underneath the restlessness
                </h3>
                <p className="mt-3 text-base leading-relaxed text-mist">
                  The pattern that keeps showing up in your answers, and what
                  it is asking for.
                </p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="rounded-2xl bg-camel-wash p-7">
                <h3 className="font-serif text-2xl font-medium text-ink">One real next step</h3>
                <p className="mt-3 text-base leading-relaxed text-mist">
                  A first move sized to your actual energy. Not a program
                  pitch.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-center md:gap-8">
            {/* Mid-page CTA: instance 2 of 3 */}
            <QuizButton />
            {/* [DRAFT - ELLE TO APPROVE + CONFIRM ACCURACY] question count,
                duration, and the no-email claim must match the real quiz. */}
            <p className="text-sm leading-relaxed text-mist">
              Twelve questions, about two minutes. Results appear right away,
              no email needed.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
