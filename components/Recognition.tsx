import { Reveal } from "./Reveal";

// [DRAFT - ELLE TO APPROVE] every line in this section
const MIRROR_LINES = [
  "The career you worked hard for has started to feel like someone else's.",
  "You keep waiting to feel ready, and ready never comes.",
  "Your days are full and your direction is not.",
  "You are fine on paper and restless everywhere else.",
];

export function Recognition() {
  return (
    <section aria-labelledby="recognition-heading" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl lg:ml-[14%]">
          <Reveal>
            <h2
              id="recognition-heading"
              className="font-serif text-3xl font-medium tracking-tight text-ink md:text-4xl"
            >
              You might be here because
            </h2>
          </Reveal>
          <ul className="mt-6 divide-y divide-hairline">
            {MIRROR_LINES.map((line, i) => (
              <li key={line}>
                <Reveal delay={i * 70}>
                  <p className="py-5 text-lg leading-relaxed text-ink md:text-xl">{line}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal>
            {/* Quiz invitation as the natural next thought. Copy only, no button:
                the next section carries the mid-page CTA. */}
            <p className="mt-8 max-w-[52ch] text-base leading-relaxed text-mist">
              If any of this sounds familiar, the self-assessment below is a
              quiet place to start. It is not a test, and there are no right
              answers.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
