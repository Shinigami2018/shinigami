const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Elsewhere", href: "#links" },
];

const CONTACT_HREF =
  "https://mail.google.com/mail/?view=cm&to=sameenabrar121@gmail.com&su=Portfolio%20Inquiry";

export function Header() {
  return (
    <header className="sticky top-0 z-30 w-full bg-black/75 backdrop-blur-md">
      <div className="max-w-[88rem] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-serif font-medium text-lg leading-none text-ink hover:opacity-80 transition-opacity duration-150 shrink-0"
        >
          Sameen Abrar
        </a>

        <div className="flex items-center gap-6 sm:gap-8">
          <nav
            aria-label="Primary navigation"
            className="hidden sm:flex items-center gap-6"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-sans text-sm font-medium text-ink-secondary hover:text-ink transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={CONTACT_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-9 rounded-lg bg-ink text-canvas font-sans text-sm font-medium px-4 hover:bg-ink/85 active:scale-[0.98] transition-[background-color,color,transform] duration-150 shrink-0"
          >
            Say hello
          </a>
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="sm:hidden border-t border-hairline px-6 py-2 flex items-center gap-6"
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="font-sans text-xs font-medium text-ink-secondary hover:text-ink transition-colors duration-150"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
