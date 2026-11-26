import Link from "next/link";

export const metadata = {
  title: "Self-assessment, Elle Lane",
};

/**
 * Stub route so every quiz CTA resolves. The real self-assessment
 * (Typeform / Tally embed or a built flow) replaces this page.
 */
export default function AssessmentPage() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="font-serif text-3xl font-medium tracking-tight text-ink md:text-4xl">
        The self-assessment lives here next
      </h1>
      <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-mist">
        This route is reserved for the quiz embed. Until it is wired up, head
        back to the main page.
      </p>
      <Link
        href="/"
        className="mt-8 flex min-h-[44px] items-center text-base font-medium text-teal underline decoration-hairline underline-offset-4 hover:decoration-teal"
      >
        Back to the main page
      </Link>
    </main>
  );
}
