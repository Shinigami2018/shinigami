"use client";

import { useEffect, useState, type CSSProperties } from "react";

const NOTEBOOK_LINES = [
  {
    quote: "The world, slowly but surely, fading away.",
    story: "Last Day Of June",
  },
  {
    quote: "The sunset is beautiful, isn't it?",
    story: "The Sun Sets",
  },
  {
    quote: "Neither one of us was wrong. Yet, we were.",
    story: "The Sun Sets",
  },
  {
    quote: "This was one of those questions no one ever answers, only asks.",
    story: "Among The Stars",
  },
  {
    quote: "Two candles burning incessantly on the window sill.",
    story: "Two Candles",
  },
  {
    quote: "And I still don't know what to forgive her for.",
    story: "Where Did You Go?",
  },
  {
    quote: "Sometimes peace allows us to walk amongst those who make war.",
    story: "Lost And Found",
  },
  {
    quote: "It said that it hid to not lose itself.",
    story: "Lost And Found",
  },
  {
    quote: "Now she sits among stars and moves with the wind.",
    story: "Anemoia",
  },
  {
    quote: "The freedom that wars had promised, love delivered.",
    story: "Anemoia",
  },
  {
    quote: "Whatever would happen next, mattered little to me.",
    story: "Stay",
  },
  {
    quote: "My eyes felt heavy and my heart, happy.",
    story: "Stay",
  },
  {
    quote: "Some things are not born. They are made.",
    story: "The Note",
  },
  {
    quote: "After many weeks, I was given a bowl of rice...",
    story: "A Bowl Of Rice",
  },
];

const NIGHT_STARS = [
  { x: 4, y: 18, size: 1.5, duration: "4.6s", delay: "0.2s" },
  { x: 9, y: 46, size: 2, duration: "3.9s", delay: "1.4s" },
  { x: 14, y: 14, size: 1.5, duration: "5.2s", delay: "0.8s" },
  { x: 19, y: 74, size: 1.5, duration: "4.3s", delay: "2.1s" },
  { x: 24, y: 26, size: 2, duration: "4.8s", delay: "0.5s" },
  { x: 30, y: 10, size: 1.5, duration: "3.6s", delay: "1.9s" },
  { x: 35, y: 58, size: 1.5, duration: "5.5s", delay: "1.1s" },
  { x: 40, y: 20, size: 2, duration: "4.1s", delay: "2.6s" },
  { x: 45, y: 80, size: 1.5, duration: "4.9s", delay: "0.3s" },
  { x: 50, y: 12, size: 1.5, duration: "3.7s", delay: "1.6s" },
  { x: 55, y: 38, size: 2, duration: "5.1s", delay: "0.9s" },
  { x: 60, y: 16, size: 1.5, duration: "4.4s", delay: "2.4s" },
  { x: 65, y: 68, size: 1.5, duration: "5.3s", delay: "0.7s" },
  { x: 70, y: 24, size: 2, duration: "3.8s", delay: "1.8s" },
  { x: 74, y: 9, size: 1.5, duration: "4.7s", delay: "0.4s" },
  { x: 79, y: 52, size: 1.5, duration: "5.6s", delay: "2.2s" },
  { x: 83, y: 19, size: 2, duration: "4.0s", delay: "1.2s" },
  { x: 87, y: 78, size: 1.5, duration: "4.5s", delay: "2.7s" },
  { x: 91, y: 30, size: 2, duration: "3.5s", delay: "0.6s" },
  { x: 95, y: 13, size: 1.5, duration: "5.0s", delay: "1.5s" },
  { x: 97, y: 62, size: 1.5, duration: "4.2s", delay: "2.0s" },
  { x: 48, y: 50, size: 1.5, duration: "5.4s", delay: "1.3s" },
];

type SkyPhase = "night" | "dawn" | "morning" | "midday" | "golden";

interface DhakaTimeState {
  formattedTime: string;
  moodLine: string;
  isDay: boolean;
  arcProgress: number;
  skyPhase: SkyPhase;
  starOpacity: number;
}

function getDhakaTimeState(now: Date): DhakaTimeState {
  const formattedTime = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(now);

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);

  const hour = Number.parseInt(
    parts.find((p) => p.type === "hour")?.value ?? "0",
    10
  );
  const minute = Number.parseInt(
    parts.find((p) => p.type === "minute")?.value ?? "0",
    10
  );
  const hourFloat = hour + minute / 60;

  let moodLine =
    "Evening in Dhaka — winding down with stories, a camera, or a late-night build.";

  if (hour >= 0 && hour < 5) {
    moodLine =
      "Late night in Dhaka — probably writing, debugging, or still awake over a side project.";
  } else if (hour >= 5 && hour < 8) {
    moodLine =
      "Early morning light over Dhaka — quiet before the city wakes.";
  } else if (hour >= 8 && hour < 12) {
    moodLine =
      "Morning in Dhaka — somewhere between classes, coffee, and code.";
  } else if (hour >= 12 && hour < 17) {
    moodLine =
      "Afternoon in Dhaka — building, tinkering, or chasing down a problem.";
  } else if (hour >= 17 && hour < 19) {
    moodLine =
      "Golden hour in Dhaka — the sun's setting over the city.";
  }

  const isDay = hourFloat >= 6 && hourFloat < 18;
  let arcProgress = 0.5;
  if (isDay) {
    arcProgress = (hourFloat - 6) / 12;
  } else {
    const nightHours = hourFloat >= 18 ? hourFloat - 18 : hourFloat + 6;
    arcProgress = nightHours / 12;
  }
  arcProgress = Math.max(0.04, Math.min(0.96, arcProgress));

  let skyPhase: SkyPhase = "night";
  let starOpacity = 1;

  if (hourFloat >= 5 && hourFloat < 6) {
    skyPhase = "dawn";
    starOpacity = Math.max(0.25, 1 - (hourFloat - 5) * 0.75);
  } else if (hourFloat >= 6 && hourFloat < 9.5) {
    skyPhase = "morning";
    starOpacity = 0;
  } else if (hourFloat >= 9.5 && hourFloat < 15.5) {
    skyPhase = "midday";
    starOpacity = 0;
  } else if (hourFloat >= 15.5 && hourFloat < 18) {
    skyPhase = "golden";
    starOpacity = 0;
  } else if (hourFloat >= 18 && hourFloat < 19) {
    skyPhase = "night";
    starOpacity = Math.min(1, 0.35 + (hourFloat - 18) * 0.65);
  }

  return {
    formattedTime,
    moodLine,
    isDay,
    arcProgress,
    skyPhase,
    starOpacity,
  };
}

function getSkyGlowColors(phase: SkyPhase): {
  ambient: string;
  orbOuter: string;
  orbCore: string;
} {
  switch (phase) {
    case "midday":
      return {
        ambient: "rgba(116, 166, 220, 0.13)",
        orbOuter: "rgba(246, 232, 178, 0.22)",
        orbCore: "#f6ebc2",
      };
    case "morning":
      return {
        ambient: "rgba(232, 196, 124, 0.11)",
        orbOuter: "rgba(244, 212, 134, 0.24)",
        orbCore: "#f5dc93",
      };
    case "golden":
      return {
        ambient: "rgba(226, 172, 106, 0.13)",
        orbOuter: "rgba(242, 198, 118, 0.26)",
        orbCore: "#f3cc80",
      };
    case "dawn":
      return {
        ambient: "rgba(134, 152, 192, 0.10)",
        orbOuter: "rgba(218, 224, 236, 0.17)",
        orbCore: "#e6e2d8",
      };
    default:
      return {
        ambient: "rgba(96, 122, 168, 0.10)",
        orbOuter: "rgba(206, 218, 236, 0.17)",
        orbCore: "#e8e4da",
      };
  }
}

export function FooterColophon() {
  const [lineIndex, setLineIndex] = useState<number | null>(null);
  const [dhakaTime, setDhakaTime] = useState<DhakaTimeState | null>(null);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setLineIndex(Math.floor(Math.random() * NOTEBOOK_LINES.length));
      setDhakaTime(getDhakaTimeState(new Date()));
    });

    const interval = setInterval(() => {
      setDhakaTime(getDhakaTimeState(new Date()));
    }, 15000);

    return () => {
      cancelAnimationFrame(frameId);
      clearInterval(interval);
    };
  }, []);

  const currentLine = lineIndex !== null ? NOTEBOOK_LINES[lineIndex] : null;

  const progress = dhakaTime?.arcProgress ?? 0.5;
  const theta = Math.PI * (1 - progress);
  const orbXPercent = 50 + 42 * Math.cos(theta);
  const orbYPx = 28 - 14 * Math.sin(theta);

  const sky = getSkyGlowColors(dhakaTime?.skyPhase ?? "night");
  const isDay = dhakaTime?.isDay ?? false;
  const starOpacity = dhakaTime?.starOpacity ?? 0;

  return (
    <>
      {/* Full-Footer Celestial Sky Layer */}
      {dhakaTime ? (
        <div
          className="absolute inset-0 pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(ellipse 85% 90% at 50% 0%, ${sky.ambient}, transparent 75%), radial-gradient(circle ${isDay ? 190 : 140}px at ${orbXPercent}% ${orbYPx}px, ${sky.orbOuter}, transparent 70%)`,
            }}
          />

          {starOpacity > 0 ? (
            <div className="absolute inset-0" style={{ opacity: starOpacity }}>
              {NIGHT_STARS.map((star, idx) => (
                <span
                  key={idx}
                  className="absolute rounded-full bg-[#e8e4da] celestial-star"
                  style={
                    {
                      left: `${star.x}%`,
                      top: `${star.y}%`,
                      width: `${star.size}px`,
                      height: `${star.size}px`,
                      "--twinkle-duration": star.duration,
                      "--twinkle-delay": star.delay,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          ) : null}

          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${orbXPercent}%`, top: `${orbYPx}px` }}
          >
            {isDay ? (
              <circle
                cx="10"
                cy="10"
                r="6.2"
                fill={sky.orbCore}
                opacity="0.88"
              />
            ) : (
              <>
                <defs>
                  <mask id="footer-crescent-mask">
                    <rect width="20" height="20" fill="black" />
                    <circle cx="10" cy="10" r="7.4" fill="white" />
                    <circle cx="13.2" cy="7.9" r="6.2" fill="black" />
                  </mask>
                </defs>
                <rect
                  width="20"
                  height="20"
                  fill={sky.orbCore}
                  opacity="0.86"
                  mask="url(#footer-crescent-mask)"
                />
              </>
            )}
          </svg>
        </div>
      ) : null}

      {/* Foreground Colophon Content */}
      <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 pt-10 sm:pt-11 pb-8 sm:pb-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start pb-6 border-b border-hairline">
          <div className="lg:col-span-7 min-w-0">
            <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted inline-flex items-center gap-2 mb-2.5">
              <span
                className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                aria-hidden="true"
              />
              <span>From my notebook</span>
            </div>

            <div className="min-h-[64px] sm:min-h-[52px]">
              {currentLine ? (
                <div>
                  <blockquote className="font-serif italic text-base sm:text-[17px] leading-snug text-ink">
                    “{currentLine.quote}”
                  </blockquote>
                  <div className="font-mono text-[11px] tracking-[0.04em] text-accent mt-1.5">
                    — {currentLine.story}, Sameen Abrar
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-5 pt-5 border-t border-hairline lg:pt-0 lg:border-t-0 lg:text-right">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em]">
              <span
                className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                aria-hidden="true"
              />
              <span className="text-ink tabular-nums">
                {dhakaTime ? dhakaTime.formattedTime : "--:-- --"}
              </span>
              <span className="text-ink-muted uppercase">Dhaka · UTC+6</span>
            </div>
            <p className="font-serif italic text-sm leading-relaxed text-ink-secondary mt-1.5 max-w-xs lg:ml-auto">
              {dhakaTime
                ? dhakaTime.moodLine
                : "Writing, building, and tinkering from Dhaka."}
            </p>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="font-mono text-xs tracking-[0.04em] text-ink-muted">
            © 2026 Sameen Abrar
          </span>
          <span className="font-serif italic text-xs sm:text-sm text-ink-muted">
            Thanks for reading all the way down.
          </span>
        </div>
      </div>
    </>
  );
}
