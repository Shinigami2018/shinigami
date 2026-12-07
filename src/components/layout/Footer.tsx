const FOOTER_LINKS = [
  { label: "Stories", href: "https://sites.google.com/view/stories-by-sameen" },
  { label: "GitHub", href: "https://github.com/Shinigami2018" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sameen-abrar" },
  { label: "YouTube", href: "https://www.youtube.com/@samonhunt2018" },
  { label: "Instagram", href: "https://www.instagram.com/apurbo2018/" },
  {
    label: "Email",
    href: "https://mail.google.com/mail/?view=cm&to=sameenabrar121@gmail.com&su=Portfolio%20Inquiry",
  },
];

export function Footer() {
  return (
    <footer className="w-full bg-surface-deep text-ink border-t border-hairline">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-hairline">
          <div>
            <div className="font-serif font-medium text-xl tracking-[-0.01em] text-ink">
              Sameen Abrar
            </div>
            <p className="font-serif italic text-base text-ink-muted mt-1">
              Curiosity, craft, and security — written and built in Dhaka.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-7 gap-y-3 font-sans text-sm font-medium">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-secondary underline underline-offset-4 decoration-hairline hover:text-accent hover:decoration-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs tracking-[0.04em] text-ink-muted">
          <span>© 2026 Sameen Abrar</span>
          <span>Dhaka, Bangladesh</span>
        </div>
      </div>
    </footer>
  );
}
