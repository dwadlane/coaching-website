import { Reveal } from "./Reveal";

/*
  PLACEHOLDER STRUCTURE ONLY. These are not real client quotes.
  Replace every entry with real quotes, used with written permission,
  before anything ships. Format to keep: varied lengths, plain attribution
  (name + context), no star ratings, no round-number claims.
*/
const QUOTES = [
  {
    body: "I came in with a career question and left understanding what I actually wanted. The career part sorted itself out after that.",
    name: "Mara, product lead",
  },
  {
    body: "Steady, warm, and completely unsentimental about my excuses.",
    name: "Patricia R., operations director",
  },
  {
    body: "I expected homework and frameworks. What I got was room to think clearly for the first time in years.",
    name: "Camille, founder and new mother",
  },
  {
    body: "Elle asks one question and then lets it sit. The sitting is where the work happened for me.",
    name: "Dana M., teacher",
  },
];

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2
            id="testimonials-heading"
            className="font-serif text-3xl font-medium tracking-tight text-ink md:text-4xl"
          >
            What clients say
          </h2>
        </Reveal>

        <div className="mt-10 gap-5 md:columns-2">
          {QUOTES.map((quote, i) => (
            <Reveal key={quote.name} delay={i * 70} className="mb-5 break-inside-avoid">
              <figure className="rounded-2xl bg-paper-deep p-7">
                <blockquote>
                  <p className="text-base leading-relaxed text-ink">
                    &ldquo;{quote.body}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-4 text-sm font-medium text-mist">
                  {quote.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
