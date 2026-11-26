import Image from "next/image";
import { Reveal } from "./Reveal";

export function AboutElle() {
  return (
    <section aria-labelledby="about-heading" className="bg-paper-deep px-4 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
        <Reveal className="md:col-span-4">
          {/* Double-bezel frame, smaller offset portrait: composition is
              deliberately different from the hero split */}
          <div className="rounded-2xl bg-ink/5 p-1.5 ring-1 ring-ink/5">
            {/* REAL SHOT NEEDED: relaxed portrait of Elle by a window or in a garden,
                3:4, looking off-camera. Brand Bible photo direction: golden-hour
                natural light, warm neutrals, linen textures, plants. Placeholder:
                vendored picsum seed elle-warm-linen. */}
            <Image
              src="/placeholders/elle-portrait-placeholder.jpg"
              alt="Portrait of Elle Lane"
              width={900}
              height={1200}
              sizes="(min-width: 768px) 30vw, 100vw"
              className="aspect-[3/4] w-full rounded-[calc(1rem-0.375rem)] object-cover"
            />
          </div>
        </Reveal>

        <div className="md:col-span-7 md:col-start-6">
          <Reveal>
            <h2
              id="about-heading"
              className="font-serif text-3xl font-medium tracking-tight text-ink md:text-4xl"
            >
              Meet Elle
            </h2>
          </Reveal>
          <Reveal delay={60}>
            {/* [DRAFT - ELLE TO APPROVE] full bio. The bracketed field is a
                placeholder Elle fills in. */}
            <div className="mt-6 max-w-[58ch] space-y-5 text-base leading-relaxed text-mist">
              <p>
                Elle is an ICF-certified life coach who works with women in
                their thirties and forties moving through career pivots, new
                motherhood, and the quieter question of who they are now.
              </p>
              <p>
                Before coaching she spent years in [previous field], and she
                brings that steadiness to the work: fewer breakthroughs on
                demand, more honest conversations that move at your pace.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            {/* [DRAFT - ELLE TO APPROVE, IN HER OWN WORDS] pull quote must be
                rewritten by Elle herself before anything ships. */}
            {/* Ochre rule: the bible assigns ochre to decorative rules */}
            <blockquote className="mt-10 border-l-2 border-ochre pl-6">
              <p className="font-serif text-2xl font-medium italic leading-[1.2] text-ink md:text-[1.7rem]">
                &ldquo;My job is not to hand you answers. It is to ask the
                questions you have been circling, and stay while you answer
                them.&rdquo;
              </p>
            </blockquote>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 text-sm font-medium text-ink">
              Certified through the International Coaching Federation.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
