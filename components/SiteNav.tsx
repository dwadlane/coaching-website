import Link from "next/link";

export function SiteNav() {
  return (
    <header className="sticky top-3 z-40 px-4">
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between rounded-full border border-hairline bg-paper/85 pl-5 pr-1.5 backdrop-blur-md">
        <Link
          href="/"
          className="flex h-11 items-center font-serif text-lg font-medium tracking-tight text-ink"
        >
          Elle Lane
        </Link>
        {/*
          Persistent quiz access from every scroll position. Deliberately a
          text link, not the QuizButton style: the page keeps exactly ONE
          primary CTA style, used three times in the flow.
        */}
        <Link
          href="/assessment"
          className="flex h-11 items-center rounded-full px-4 text-sm font-medium text-teal transition-colors duration-300 ease-(--ease-press) hover:bg-sage-wash"
        >
          Self-assessment
        </Link>
      </div>
    </header>
  );
}
