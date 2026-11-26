export function SiteFooter() {
  return (
    <footer className="border-t border-hairline px-4 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-xl font-medium tracking-tight text-ink">Elle Lane</p>
          <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-mist">
            ICF-certified life coaching for women navigating identity, purpose,
            and life transition.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-7 gap-y-3">
          {/* TODO: real Instagram URL and contact email from Elle */}
          <a
            href="https://instagram.com"
            className="flex min-h-[44px] items-center text-sm font-medium text-ink underline decoration-hairline underline-offset-4 transition-colors duration-300 ease-(--ease-press) hover:decoration-teal"
          >
            Instagram
          </a>
          <a
            href="mailto:hello@example.com"
            className="-mx-3 flex min-h-[44px] min-w-[44px] items-center justify-center px-3 text-sm font-medium text-ink underline decoration-hairline underline-offset-4 transition-colors duration-300 ease-(--ease-press) hover:decoration-teal"
          >
            Email
          </a>
          <p className="text-sm text-mist">&copy; 2026 Elle Lane</p>
        </nav>
      </div>
    </footer>
  );
}
