import { Reveal } from "./Reveal";

// [DRAFT - ELLE TO APPROVE] step titles and descriptions.
// Verb-led titles on purpose; no "Step 1 / Step 2" labels.
const STEPS = [
  {
    title: "Take the self-assessment",
    body: "Two minutes of honest questions. The results give you language for where you are, whatever you decide to do next.",
  },
  {
    title: "Talk it through",
    body: "A free 30-minute discovery call. No script and no pitch, just a conversation about whether coaching is a fit.",
  },
  {
    title: "Work together, at your pace",
    body: "Sessions every other week, shaped around what is actually moving in your life.",
  },
];

export function HowSheWorks() {
  return (
    <section aria-labelledby="how-heading" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <Reveal>
            <h2
              id="how-heading"
              className="font-serif text-3xl font-medium tracking-tight text-ink md:text-4xl"
            >
              How Elle works
            </h2>
          </Reveal>

          <ol className="mt-10">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 80}>
                  <div className="grid grid-cols-[2.5rem_1fr] gap-x-5 md:gap-x-7">
                    <div className="flex flex-col items-center">
                      <span
                        aria-hidden
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-paper font-serif text-lg font-medium text-teal"
                      >
                        {i + 1}
                      </span>
                      {i < STEPS.length - 1 && (
                        <span aria-hidden className="my-2 w-px flex-1 bg-hairline" />
                      )}
                    </div>
                    <div className={i < STEPS.length - 1 ? "pb-10" : ""}>
                      <h3 className="pt-1.5 text-lg font-medium text-ink">{step.title}</h3>
                      <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-mist">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
