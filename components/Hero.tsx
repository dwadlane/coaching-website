import Image from "next/image";
import { QuizButton } from "./QuizButton";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="px-4 pt-10 md:pt-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-6">
          {/* [DRAFT - ELLE TO APPROVE] all hero copy below */}
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-mist">
            ICF-certified life coaching
          </p>
          <h1
            id="hero-heading"
            className="mt-5 font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight text-ink md:text-5xl lg:text-6xl"
          >
            When the life you built stops fitting
          </h1>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-mist">
            Coaching for women rethinking who they are and what comes next,
            without any pressure to have it figured out.
          </p>
          <div className="mt-8">
            <QuizButton />
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          {/* Double-bezel frame: outer shell + concentric inner core */}
          <div className="rounded-2xl bg-ink/5 p-1.5 ring-1 ring-ink/5">
            {/* REAL SHOT NEEDED: candid of Elle mid-session, 4:5 portrait, no posed smile.
                Brand Bible photo direction: golden-hour natural light, embodied pose,
                linen / sand textures, warm neutrals, Vogue-meets-Bali-retreat. No stark
                white, no clinical. Placeholder: vendored picsum seed elle-morning-window. */}
            <Image
              src="/placeholders/elle-session-placeholder.jpg"
              alt="Elle in a coaching conversation, photographed in natural light"
              width={960}
              height={1200}
              priority
              fetchPriority="high"
              quality={50}
              sizes="(min-width: 768px) 460px, 100vw"
              className="aspect-[4/5] w-full rounded-[calc(1rem-0.375rem)] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
