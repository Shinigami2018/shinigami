import Image from "next/image";
import { HeroText } from "@/components/home/HeroText";
import { FadeUp } from "@/components/motion/FadeUp";
import { DynamicBackground } from "@/components/layout/DynamicBackground";
import aboutMePhoto from "../../public/about_me.jpg";

const EMAIL_HREF =
  "https://mail.google.com/mail/?view=cm&to=sameenabrar121@gmail.com&su=Portfolio%20Inquiry";

const STORIES_HREF = "https://sites.google.com/view/stories-by-sameen";

const FOCUS_AREAS = [
  {
    index: "01",
    title: "Writing & Storytelling",
    featured: true,
    href: STORIES_HREF,
    linkLabel: "Read Stories By Sameen",
    tagline: "“Everything has a story.”",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
    body: (
      <>
        Author of{" "}
        <span className="text-ink font-medium">Stories By Sameen</span> — a
        personal archive of over two dozen short stories, essays, and indie
        short films. Most of my fiction leans into{" "}
        <span className="text-ink font-medium">
          bittersweet romantic tragedies
        </span>{" "}
        and quiet, off-beat reflections, with occasional detours into sci-fi,
        mystery, and psychological horror.
      </>
    ),
  },
  {
    index: "02",
    title: "Cybersecurity & OSINT",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    body: (
      <>
        <span className="text-ink font-medium">Vice President</span>, Mentor
        Committee Lead, and{" "}
        <span className="text-ink font-medium">OSINT Instructor</span> at the{" "}
        <span className="text-ink font-medium">MIST Cyber Security Club</span>.
        Champion at the{" "}
        <span className="text-ink font-medium">Responsible AI Summit 2026</span>{" "}
        for autonomous sentry defense systems — drawn to security for the
        investigative craft behind every defense.
      </>
    ),
  },
  {
    index: "03",
    title: "Space Robotics",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5-4 5-4l3 3" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 4-5 4-5l-3-3" />
      </svg>
    ),
    body: (
      <>
        <span className="text-ink font-medium">Team Lead</span> (and former
        Communication Subteam Lead) for the{" "}
        <span className="text-ink font-medium">MIST Mars Rover Society</span>.
        Two-time Global Top-15 Finalist at the{" "}
        <span className="text-ink font-medium">
          University Rover Challenge (URC, USA)
        </span>
        , placing 11th worldwide in 2026 — turning rough ideas into field-ready
        machines.
      </>
    ),
  },
  {
    index: "04",
    title: "Computer Science",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
        <line x1="20" y1="9" x2="23" y2="9" />
        <line x1="20" y1="14" x2="23" y2="14" />
        <line x1="1" y1="9" x2="4" y2="9" />
        <line x1="1" y1="14" x2="4" y2="14" />
      </svg>
    ),
    body: (
      <>
        <span className="text-ink font-medium">CSE Undergraduate</span> at MIST
        with a focus on{" "}
        <span className="text-ink font-medium">systems architecture</span>,{" "}
        <span className="text-ink font-medium">networking</span>,{" "}
        <span className="text-ink font-medium">embedded hardware</span> (Teensy,
        ESP32), and{" "}
        <span className="text-ink font-medium">operating systems</span> —
        learning the stack from silicon up.
      </>
    ),
  },
  {
    index: "05",
    title: "Software & Craft",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    body: (
      <>
        Designing and building full-stack systems with{" "}
        <span className="text-ink font-medium">Node.js</span>,{" "}
        <span className="text-ink font-medium">React</span>,{" "}
        <span className="text-ink font-medium">Next.js</span>, and{" "}
        <span className="text-ink font-medium">
          relational &amp; NoSQL databases
        </span>{" "}
        (MySQL, MongoDB, OracleDB) — caring as much about clarity and feel as
        the architecture beneath.
      </>
    ),
  },
];

const EDUCATION_RECORDS = [
  {
    level: "Undergraduate",
    period: "2023 — Present",
    institution: "Military Institute of Science and Technology",
    program: "BSc in Computer Science and Engineering",
    location: "Dhaka, Bangladesh",
    merit: "CGPA 3.39 / 4.00",
  },
  {
    level: "Higher Secondary",
    period: "Class of 2022",
    institution: "Pabna Cadet College",
    program: "Higher Secondary Certificate, Science",
    location: "Pabna, Bangladesh",
    merit: "GPA 5.00 / 5.00",
  },
  {
    level: "Secondary School",
    period: "Class of 2020",
    institution: "Pabna Cadet College",
    program: "Secondary School Certificate, Science",
    location: "Pabna, Bangladesh",
    merit: "GPA 5.00 / 5.00",
  },
];

const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    handle: "@Shinigami2018",
    description:
      "Open-source projects, systems code, robotics tooling, and late-night experiments.",
    href: "https://github.com/Shinigami2018",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@samonhunt2018",
    description:
      "Occasional gaming videos, cinematography, short films, and just about anything I can capture with a camera.",
    href: "https://www.youtube.com/@samonhunt2018",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Sameen Abrar",
    description:
      "Engineering background, club leadership, competitions, and milestones.",
    href: "https://www.linkedin.com/in/sameen-abrar",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74v-8.37H5.06v8.37h2.8z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@apurbo2018",
    description:
      "Photography, everyday snapshots, and visual notes from life away from the keyboard.",
    href: "https://www.instagram.com/apurbo2018/",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    id: "stories",
    label: "Stories By Sameen",
    handle: (
      <>
        sites.google.com/view/<wbr />
        stories-by-sameen
      </>
    ),
    featured: true,
    description:
      "My corner for short fiction, bittersweet romantic tragedies, off-beat vignettes, curiosity-driven articles, and indie short films — built around the idea that everything has a story.",
    href: STORIES_HREF,
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div id="top" className="w-full">
      {/* Hero Section — Warm Charcoal Canvas */}
      <section className="relative overflow-hidden w-full bg-canvas py-12 sm:py-24 lg:py-32">
        <DynamicBackground variant="hero" seed={1} />
        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8">
          <FadeUp>
            <div className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.06em] sm:tracking-[0.08em] text-ink-muted mb-5 sm:mb-6 flex flex-col sm:flex-row sm:items-center gap-y-1 sm:gap-x-2.5">
              <span className="inline-flex items-center gap-2 text-ink/85 sm:text-ink-muted">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                  aria-hidden="true"
                />
                <span>Sameen Abrar</span>
              </span>
              <span
                className="hidden sm:inline text-ink-muted/60"
                aria-hidden="true"
              >
                ·
              </span>
              <span className="pl-3.5 sm:pl-0">
                Based in Dhaka, building worldwide
              </span>
            </div>

            <h1 className="font-sans font-semibold text-[clamp(2.35rem,5.2vw,4.5rem)] leading-[1.06] tracking-[-0.025em] text-ink max-w-4xl">
              Building with curiosity.
            </h1>

            <p className="mt-4 sm:mt-5 font-serif font-normal text-[clamp(1.4rem,2.6vw,2.125rem)] leading-[1.32] tracking-[-0.01em] text-ink/90 max-w-3xl">
              Studying computer science at MIST, and working toward a future in{" "}
              <em className="italic text-accent">cybersecurity</em>.
            </p>

            <p className="mt-6 sm:mt-7 max-w-2xl font-serif text-[18px] sm:text-[19px] leading-[1.65] text-ink-secondary">
              Between software engineering, open-source intelligence, and Mars
              rover robotics, I enjoy making thoughtful work where craft,
              systems thinking, and security meet.
            </p>

            <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-full bg-ink text-canvas font-sans text-sm font-medium px-6 py-2.5 hover:bg-accent transition-colors"
              >
                Read my story
              </a>
              <a
                href={EMAIL_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-hairline-strong text-ink font-sans text-sm font-medium px-6 py-2.5 hover:border-accent hover:text-accent transition-colors"
              >
                Write an email
              </a>
            </div>

            <div className="mt-12 sm:mt-14 pt-7 border-t border-hairline flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted shrink-0">
                Currently exploring
              </span>
              <HeroText />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* About Section — Elevated Warm Stone Band, Single Accent Color Only */}
      <section
        id="about"
        className="w-full bg-surface border-y border-hairline scroll-mt-28 sm:scroll-mt-20 py-24 lg:py-28"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <FadeUp className="lg:col-span-4 lg:sticky lg:top-24 w-full">
              <div className="max-w-[340px] lg:max-w-none w-full aspect-square relative overflow-hidden rounded-2xl border border-hairline bg-surface-raised">
                <Image
                  src={aboutMePhoto}
                  alt="Sameen Abrar"
                  fill
                  priority
                  sizes="(max-width: 1024px) 280px, 360px"
                  className="object-cover"
                />
              </div>
              <div className="mt-4">
                <div className="font-serif font-medium text-base text-ink">
                  Sameen Abrar
                </div>
                <p className="font-serif italic text-sm text-ink-muted mt-0.5">
                  Student, builder, and security researcher · MIST
                </p>
              </div>
            </FadeUp>

            <div className="lg:col-span-8 flex flex-col">
              <FadeUp>
                <div className="font-mono text-xs uppercase tracking-[0.08em] text-accent mb-4 flex items-center gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span>About</span>
                </div>
                <h2 className="font-serif font-medium text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.15] text-ink mb-5">
                  Curious first — drawn to how systems work, break, and endure.
                </h2>
                <p className="font-serif text-[19px] leading-[1.65] text-ink-secondary mb-12 max-w-2xl">
                  I came to computer science out of a habit of making things —
                  stories, films, and machines alike. Today that curiosity
                  stretches across five areas, with cybersecurity at the center
                  of where I&apos;m headed.
                </p>
              </FadeUp>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {FOCUS_AREAS.map((area, idx) => (
                  <FadeUp
                    key={area.index}
                    delay={idx * 0.04}
                    className={
                      area.featured ? "sm:col-span-2 h-full" : "h-full"
                    }
                  >
                    <article className="h-full rounded-xl border border-hairline bg-surface-raised p-7 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-hairline">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="text-accent shrink-0">
                              {area.icon}
                            </span>
                            <h3 className="font-sans font-semibold text-base tracking-[-0.01em] text-ink">
                              {area.title}
                            </h3>
                          </div>
                          <span className="font-mono text-xs tracking-[0.06em] text-accent shrink-0">
                            {area.index}
                          </span>
                        </div>
                        <p className="font-serif text-[18px] leading-[1.6] text-ink-secondary">
                          {area.body}
                        </p>
                      </div>

                      {area.href && area.linkLabel ? (
                        <div className="mt-6 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                          <span className="font-serif italic text-sm text-ink-muted">
                            {area.tagline}
                          </span>
                          <a
                            href={area.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-ink underline underline-offset-4 decoration-hairline hover:text-accent hover:decoration-accent transition-colors"
                          >
                            <span>{area.linkLabel}</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        </div>
                      ) : null}
                    </article>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section — Deeper Warm Stone Band, Editorial Ledger */}
      <section
        id="education"
        className="w-full bg-surface-deep scroll-mt-28 sm:scroll-mt-20 py-24 lg:py-28"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <FadeUp>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.08em] text-accent mb-3 flex items-center gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span>Education</span>
                </div>
                <h2 className="font-serif font-medium text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.15] text-ink">
                  Academic foundations
                </h2>
              </div>
              <p className="font-serif italic text-base text-ink-muted">
                Dhaka &amp; Pabna, Bangladesh
              </p>
            </div>
          </FadeUp>

          <div className="border-t border-b border-hairline divide-y divide-hairline">
            {EDUCATION_RECORDS.map((item, idx) => (
              <FadeUp key={item.period} delay={idx * 0.05}>
                <article className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center">
                  <div className="md:col-span-3 flex flex-row md:flex-col items-center md:items-start justify-between md:justify-start gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.06em] text-ink">
                      {item.period}
                    </span>
                    <span className="font-mono text-xs tracking-[0.04em] text-ink-muted">
                      {item.level}
                    </span>
                  </div>

                  <div className="md:col-span-6">
                    <h3 className="font-serif font-medium text-2xl leading-snug text-ink">
                      {item.institution}
                    </h3>
                    <p className="font-serif text-[18px] leading-[1.55] text-ink-secondary mt-1">
                      {item.program}
                    </p>
                    <p className="font-mono text-xs tracking-[0.04em] text-ink-muted mt-2">
                      {item.location}
                    </p>
                  </div>

                  <div className="md:col-span-3 md:flex md:justify-end pt-2 md:pt-0">
                    <span className="inline-flex items-center rounded-full bg-accent-tint border border-hairline px-4 py-1.5 font-mono text-xs tracking-[0.04em] text-accent">
                      {item.merit}
                    </span>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Elsewhere / Connect Section — Warm Charcoal Canvas */}
      <section
        id="links"
        className="relative overflow-hidden w-full bg-canvas border-t border-hairline scroll-mt-28 sm:scroll-mt-20 py-24 lg:py-28"
      >
        <DynamicBackground variant="elsewhere" seed={2} />
        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8">
          <FadeUp>
            <div className="mb-12 max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-[0.08em] text-accent mb-3 flex items-center gap-2.5">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                  aria-hidden="true"
                />
                <span>Elsewhere</span>
              </div>
              <h2 className="font-serif font-medium text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.15] text-ink">
                Find my work around the web, or start a conversation.
              </h2>
            </div>
          </FadeUp>

          {/* Direct Email Invitation */}
          <FadeUp>
            <div className="rounded-2xl border border-hairline bg-surface p-7 sm:p-10 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
              <div className="max-w-xl">
                <div className="font-mono text-xs uppercase tracking-[0.08em] text-accent mb-2.5">
                  Direct note
                </div>
                <p className="font-serif text-xl sm:text-2xl leading-snug text-ink">
                  Always glad to talk about cybersecurity, creative side
                  projects, robotics, speaking, or collaborations.
                </p>
                <p className="font-mono text-xs tracking-[0.04em] text-ink-muted mt-3 break-words">
                  sameenabrar121@gmail.com
                </p>
              </div>
              <a
                href={EMAIL_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink text-canvas font-sans text-sm font-medium px-6 py-3 hover:bg-accent transition-colors shrink-0 self-start lg:self-center"
              >
                <span>Write an email</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </FadeUp>

          {/* Social & Creative Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SOCIAL_LINKS.map((link, idx) => (
              <FadeUp
                key={link.id}
                delay={idx * 0.04}
                className={link.featured ? "md:col-span-2 h-full" : "h-full"}
              >
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group h-full rounded-xl border border-hairline bg-surface hover:bg-surface-raised transition-colors p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="w-10 h-10 rounded-lg bg-surface-raised border border-hairline text-accent flex items-center justify-center shrink-0">
                          {link.icon}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-sans font-semibold text-lg tracking-[-0.01em] text-ink group-hover:text-accent transition-colors">
                            {link.label}
                          </h3>
                          <span className="block font-mono text-xs tracking-[0.04em] text-ink-muted break-words">
                            {link.handle}
                          </span>
                        </div>
                      </div>
                      <span
                        className="font-sans text-base text-ink-muted group-hover:text-accent transition-colors shrink-0"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </div>

                    <p className="font-serif text-[18px] leading-[1.6] text-ink-secondary mt-5">
                      {link.description}
                    </p>
                  </div>
                </a>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
