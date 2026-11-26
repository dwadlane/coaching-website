import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

/**
 * The ONE primary CTA style on the page. Used exactly three times:
 * hero, mid-page (quiz section), final CTA band. Nowhere else.
 */
export function QuizButton() {
  return (
    <Link
      href="/assessment"
      className="group inline-flex min-h-[52px] items-center gap-3 whitespace-nowrap rounded-full bg-teal py-3 pl-7 pr-3 font-medium text-paper transition-all duration-300 ease-(--ease-press) hover:bg-teal-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal motion-safe:active:scale-[0.98]"
    >
      Start the self-assessment
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-paper/15 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-(--ease-press) motion-safe:group-hover:-translate-y-px motion-safe:group-hover:translate-x-px">
        <ArrowUpRight size={16} weight="light" aria-hidden />
      </span>
    </Link>
  );
}
