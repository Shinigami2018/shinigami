import Image from "next/image";
import { HeroPlanet } from "@/components/home/HeroPlanet";
import { FadeUp } from "@/components/motion/FadeUp";
import aboutMePhoto from "../../public/about_me.jpg";

const EMAIL_HREF =
  "https://mail.google.com/mail/?view=cm&to=sameenabrar121@gmail.com&su=Portfolio%20Inquiry";

const STORIES_HREF = "https://sites.google.com/view/stories-by-sameen";

const FOCUS_AREAS = [
  {
    index: "01",
    title: "Cybersecurity & OSINT",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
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
    index: "02",
    title: "Space Robotics",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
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
    index: "03",
    title: "Computer Science",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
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
    index: "04",
    title: "Software & Craft",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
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
  {
    index: "05",
    title: "Writing & Storytelling",
    featured: true,
    tagline: "“Everything has a story.”",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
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
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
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
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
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
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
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
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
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
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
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
      {/* Hero Section — Monochrome Stippled Asteroid Belt Planet */}
      <HeroPlanet>
        {/* Reading scrim: bottom-up on mobile (below the planet), left-column on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#000000_0%,rgba(0,0,0,0.92)_46%,rgba(0,0,0,0.45)_64%,transparent_78%)] md:bg-[radial-gradient(ellipse_56%_82%_at_20%_50%,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0.34)_56%,transparent_100%)]"
        />

        <div className="pointer-events-none relative h-full max-w-[88rem] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 pt-[clamp(196px,26svh,260px)] pb-5 md:pt-6 md:pb-6 lg:pt-8 lg:pb-8 flex flex-col justify-between">
          <div className="md:my-auto max-w-xl md:max-w-[46%] xl:max-w-[48%]">
            <div
              data-shatter
              className="w-fit font-mono text-xs text-ink-muted mb-3 md:mb-4 flex flex-col sm:flex-row sm:items-center gap-y-1 sm:gap-x-2"
            >
              <span className="text-ink-secondary sm:text-ink-muted">
                Sameen Abrar
              </span>
              <span
                className="hidden sm:inline text-ink-muted/60"
                aria-hidden="true"
              >
                ·
              </span>
              <span>Based in Dhaka, building worldwide</span>
            </div>

            <h1
              data-shatter
              className="w-fit font-sans font-semibold text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.05] tracking-[-0.025em] text-ink"
            >
              Building with curiosity
            </h1>

            <p className="mt-3 md:mt-4 font-serif font-normal text-[clamp(1.25rem,1.75vw,1.65rem)] leading-[1.32] text-ink-secondary max-w-xl">
              Studying computer science at MIST, and working toward a future in{" "}
              <span className="text-ink">cybersecurity</span>
            </p>

            <p className="mt-3 md:mt-4 max-w-lg font-serif text-base sm:text-lg leading-[1.58] text-ink-secondary">
              Between software engineering, open-source intelligence, and Mars
              rover robotics, I enjoy making thoughtful work where craft,
              systems thinking, and security meet.
            </p>

            <div className="pointer-events-auto mt-5 md:mt-6 flex flex-wrap items-center gap-4 w-fit">
              <a
                href="#about"
                className="inline-flex items-center justify-center h-11 rounded-lg bg-ink text-canvas font-sans text-sm font-medium px-5 hover:bg-ink/85 active:scale-[0.98] transition-[background-color,color,transform] duration-150"
              >
                Read my story
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <span className="font-mono text-xs text-ink-muted">
              Drag a rock or fling the belt
            </span>
            <span className="inline-flex items-center gap-2 rounded-md border border-hairline bg-surface/60 px-2.5 py-1 font-mono text-[0.6875rem] text-ink-muted">
              <span
                className="w-1.5 h-1.5 rounded-full bg-ink/70 shrink-0"
                aria-hidden="true"
              />
              <span>Still being crafted</span>
            </span>
          </div>
        </div>
      </HeroPlanet>

      {/* About Section — Floating in Space */}
      <section
        id="about"
        className="w-full bg-transparent scroll-mt-28 sm:scroll-mt-20 py-24 lg:py-32"
      >
        <div className="max-w-[88rem] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-start">
            <FadeUp className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 w-full">
              <div className="group max-w-[340px] lg:max-w-none w-full aspect-square relative overflow-hidden rounded-xl border border-hairline bg-surface-raised">
                <Image
                  src={aboutMePhoto}
                  alt="Sameen Abrar"
                  fill
                  sizes="(max-width: 1024px) 340px, 360px"
                  className="object-cover grayscale contrast-[1.04] group-hover:grayscale-0 group-hover:contrast-100 transition-[filter] duration-500"
                />
              </div>
              <div className="mt-4">
                <div className="font-serif font-medium text-base text-ink">
                  Sameen Abrar
                </div>
                <p className="font-sans text-sm text-ink-muted mt-1">
                  Student, builder, and security researcher · MIST
                </p>
              </div>
            </FadeUp>

            <div className="lg:col-span-8 xl:col-span-9 flex flex-col">
              <FadeUp>
                <div className="font-mono text-xs text-ink-muted mb-3">
                  About
                </div>
                <h2 className="font-serif font-medium text-[clamp(2rem,3.6vw,3rem)] leading-[1.15] tracking-[-0.015em] text-ink mb-4">
                  Curious first — drawn to how systems work, break, and endure
                </h2>
                <p className="font-serif text-lg leading-[1.6] text-ink-secondary mb-12 max-w-2xl">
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
                    <article className="h-full rounded-xl border border-hairline bg-black/70 backdrop-blur-[2px] p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-hairline">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-ink-muted shrink-0 [&>svg]:w-4 [&>svg]:h-4">
                              {area.icon}
                            </span>
                            <h3 className="font-sans font-medium text-base text-ink">
                              {area.title}
                            </h3>
                          </div>
                          <span className="font-mono text-xs text-ink-muted tabular-nums shrink-0">
                            {area.index}
                          </span>
                        </div>
                        <p className="font-serif text-base sm:text-lg leading-[1.6] text-ink-secondary">
                          {area.body}
                        </p>
                      </div>

                      {area.tagline ? (
                        <div className="mt-6 pt-4 border-t border-hairline">
                          <span className="font-serif italic text-sm text-ink-muted">
                            {area.tagline}
                          </span>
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

      {/* Education Section — Floating Space Ledger */}
      <section
        id="education"
        className="w-full bg-transparent scroll-mt-28 sm:scroll-mt-20 py-24 lg:py-32"
      >
        <div className="max-w-[88rem] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12">
          <FadeUp>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <div className="font-mono text-xs text-ink-muted mb-3">
                  Education
                </div>
                <h2 className="font-serif font-medium text-[clamp(2rem,3.6vw,3rem)] leading-[1.15] tracking-[-0.015em] text-ink">
                  Academic foundations
                </h2>
              </div>
              <p className="font-sans text-sm text-ink-muted">
                Dhaka &amp; Pabna, Bangladesh
              </p>
            </div>
          </FadeUp>

          <div className="border-t border-b border-hairline divide-y divide-hairline">
            {EDUCATION_RECORDS.map((item, idx) => (
              <FadeUp key={item.period} delay={idx * 0.05}>
                <article className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center">
                  <div className="md:col-span-3 flex flex-row md:flex-col items-center md:items-start justify-between md:justify-start gap-1">
                    <span className="font-mono text-xs text-ink tabular-nums">
                      {item.period}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {item.level}
                    </span>
                  </div>

                  <div className="md:col-span-6">
                    <h3 className="font-serif font-medium text-2xl leading-snug text-ink">
                      {item.institution}
                    </h3>
                    <p className="font-serif text-lg leading-[1.55] text-ink-secondary mt-1">
                      {item.program}
                    </p>
                    <p className="font-mono text-xs text-ink-muted mt-2">
                      {item.location}
                    </p>
                  </div>

                  <div className="md:col-span-3 md:flex md:justify-end pt-2 md:pt-0">
                    <span className="font-mono text-xs text-ink-secondary tabular-nums">
                      {item.merit}
                    </span>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Elsewhere / Connect Section — Floating in Space */}
      <section
        id="links"
        className="w-full bg-transparent scroll-mt-28 sm:scroll-mt-20 py-24 lg:py-32"
      >
        <div className="max-w-[88rem] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12">
          <FadeUp>
            <div className="mb-12 max-w-2xl">
              <div className="font-mono text-xs text-ink-muted mb-3">
                Elsewhere
              </div>
              <h2 className="font-serif font-medium text-[clamp(2rem,3.6vw,3rem)] leading-[1.15] tracking-[-0.015em] text-ink">
                Find my work around the web, or start a conversation
              </h2>
            </div>
          </FadeUp>

          {/* Primary Destinations — Direct Email + Stories By Sameen */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
            <FadeUp className="lg:col-span-7 h-full">
              <div className="h-full rounded-xl border border-hairline bg-black/70 backdrop-blur-[2px] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="max-w-xl">
                  <div className="font-mono text-xs text-ink-muted mb-2">
                    Direct note
                  </div>
                  <p className="font-serif text-xl sm:text-2xl leading-snug text-ink">
                    Always glad to talk about cybersecurity, creative side
                    projects, robotics, speaking, or collaborations.
                  </p>
                  <p className="font-mono text-xs text-ink-muted mt-3 break-words">
                    sameenabrar121@gmail.com
                  </p>
                </div>
                <a
                  href={EMAIL_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-11 rounded-lg bg-ink text-canvas font-sans text-sm font-medium px-5 hover:bg-ink/85 active:scale-[0.98] transition-[background-color,color,transform] duration-150 shrink-0 self-start"
                >
                  <span>Write an email</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </FadeUp>

            {SOCIAL_LINKS.filter((link) => link.featured).map((link) => (
              <FadeUp key={link.id} delay={0.04} className="lg:col-span-5 h-full">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group h-full rounded-xl border border-hairline bg-black/70 backdrop-blur-[2px] hover:bg-surface-raised/85 hover:border-hairline-strong transition-[background-color,border-color] duration-150 p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 rounded-lg bg-surface-raised border border-hairline text-ink-secondary group-hover:text-ink transition-colors duration-150 flex items-center justify-center shrink-0 [&>svg]:w-[1.125rem] [&>svg]:h-[1.125rem]">
                          {link.icon}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-sans font-medium text-base text-ink">
                            {link.label}
                          </h3>
                          <span className="block font-mono text-xs text-ink-muted break-words mt-1">
                            {link.handle}
                          </span>
                        </div>
                      </div>
                      <span
                        className="font-sans text-base text-ink-muted group-hover:text-ink transition-colors duration-150 shrink-0"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </div>

                    <p className="font-serif text-base sm:text-lg leading-[1.6] text-ink-secondary mt-5">
                      {link.description}
                    </p>
                  </div>
                </a>
              </FadeUp>
            ))}
          </div>

          {/* Social Links — 4-column desktop row, 2-column tablet, 1-column mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {SOCIAL_LINKS.filter((link) => !link.featured).map((link, idx) => (
              <FadeUp key={link.id} delay={idx * 0.04} className="h-full">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group h-full rounded-xl border border-hairline bg-black/70 backdrop-blur-[2px] hover:bg-surface-raised/85 hover:border-hairline-strong transition-[background-color,border-color] duration-150 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 rounded-lg bg-surface-raised border border-hairline text-ink-secondary group-hover:text-ink transition-colors duration-150 flex items-center justify-center shrink-0 [&>svg]:w-[1.125rem] [&>svg]:h-[1.125rem]">
                          {link.icon}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-sans font-medium text-base text-ink">
                            {link.label}
                          </h3>
                          <span className="block font-mono text-xs text-ink-muted break-words mt-1">
                            {link.handle}
                          </span>
                        </div>
                      </div>
                      <span
                        className="font-sans text-base text-ink-muted group-hover:text-ink transition-colors duration-150 shrink-0"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </div>

                    <p className="font-serif text-base leading-[1.6] text-ink-secondary mt-4">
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
