"use client";

import { useEffect, useState } from "react";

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

interface DhakaTimeState {
  formattedTime: string;
  moodLine: string;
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
    hourCycle: "h23",
  }).formatToParts(now);

  const hour = Number.parseInt(
    parts.find((p) => p.type === "hour")?.value ?? "0",
    10
  );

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

  return {
    formattedTime,
    moodLine,
  };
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

  return (
    <div className="relative z-10 max-w-[88rem] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 pt-12 pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start pb-6 border-b border-hairline">
        <div className="lg:col-span-7 min-w-0">
          <div className="font-mono text-xs text-ink-muted mb-2">
            From my notebook
          </div>

          <div className="min-h-14 sm:min-h-12">
            {currentLine ? (
              <div>
                <blockquote className="font-serif italic text-base leading-snug text-ink">
                  “{currentLine.quote}”
                </blockquote>
                <div className="font-mono text-xs text-ink-muted mt-2">
                  — {currentLine.story}, Sameen Abrar
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="lg:col-span-5 pt-6 border-t border-hairline lg:pt-0 lg:border-t-0 lg:text-right">
          <div className="inline-flex items-center gap-2 font-mono text-xs">
            <span
              className="w-1.5 h-1.5 rounded-full bg-ink shrink-0"
              aria-hidden="true"
            />
            <span className="text-ink tabular-nums">
              {dhakaTime ? dhakaTime.formattedTime : "--:-- --"}
            </span>
            <span className="text-ink-muted">Dhaka · UTC+6</span>
          </div>
          <p className="font-sans text-sm leading-relaxed text-ink-secondary mt-2 max-w-xs lg:ml-auto">
            {dhakaTime
              ? dhakaTime.moodLine
              : "Writing, building, and tinkering from Dhaka."}
          </p>
        </div>
      </div>

      <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="font-mono text-xs text-ink-muted tabular-nums">
          © 2026 Sameen Abrar
        </span>
        <span className="font-sans text-xs text-ink-muted">
          Thanks for reading all the way down
        </span>
      </div>
    </div>
  );
}
