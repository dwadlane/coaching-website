import { SiteNav } from "@/components/SiteNav";
import { Hero } from "@/components/Hero";
import { Recognition } from "@/components/Recognition";
import { QuizReveals } from "@/components/QuizReveals";
import { AboutElle } from "@/components/AboutElle";
import { HowSheWorks } from "@/components/HowSheWorks";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Recognition />
        <QuizReveals />
        <AboutElle />
        <HowSheWorks />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
