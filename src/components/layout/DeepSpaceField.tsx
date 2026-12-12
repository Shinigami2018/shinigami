"use client";

import * as React from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  layer: number;
  twinkleSpeed: number;
  twinklePhase: number;
  twinkles: boolean;
}

interface DustGrain {
  x: number;
  y: number;
  alpha: number;
  layer: number;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LAYER_SCROLL = [0.04, 0.1, 0.18];
const LAYER_POINTER = [3, 7, 13];

export function DeepSpaceField() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = mq.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let dust: DustGrain[] = [];

    const buildField = () => {
      const rand = mulberry32(4207);
      const areaScale = Math.max(0.65, Math.min(1.6, (width * height) / (1440 * 900)));

      const farCount = Math.round(165 * areaScale);
      const midCount = Math.round(75 * areaScale);
      const nearCount = Math.round(24 * areaScale);
      const dustCount = Math.round(210 * areaScale);

      const nextStars: Star[] = [];

      const pushStars = (
        count: number,
        layer: number,
        minSize: number,
        maxSize: number,
        minAlpha: number,
        maxAlpha: number
      ) => {
        for (let i = 0; i < count; i++) {
          const b = Math.pow(rand(), 1.8);
          nextStars.push({
            x: rand() * width,
            y: rand() * height,
            size: minSize + b * (maxSize - minSize),
            baseAlpha: minAlpha + b * (maxAlpha - minAlpha),
            layer,
            twinkleSpeed: 0.45 + rand() * 0.85,
            twinklePhase: rand() * Math.PI * 2,
            twinkles: rand() < 0.32,
          });
        }
      };

      pushStars(farCount, 0, 0.8, 1.25, 0.12, 0.34);
      pushStars(midCount, 1, 1.15, 1.75, 0.28, 0.6);
      pushStars(nearCount, 2, 1.65, 2.35, 0.55, 0.9);

      const nextDust: DustGrain[] = [];
      for (let i = 0; i < dustCount; i++) {
        nextDust.push({
          x: rand() * width,
          y: rand() * height,
          alpha: 0.04 + rand() * 0.08,
          layer: rand() < 0.65 ? 0 : 1,
        });
      }

      stars = nextStars;
      dust = nextDust;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildField();
    };

    resize();

    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let scrollY = window.scrollY;

    const onPointerMove = (e: PointerEvent) => {
      if (reduced || width <= 0 || height <= 0) return;
      pointerTargetX = (e.clientX / width) * 2 - 1;
      pointerTargetY = (e.clientY / height) * 2 - 1;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
      if (reduced) draw(0);
    };

    const wrap = (val: number, max: number) => {
      if (max <= 0) return 0;
      const m = val % max;
      return m < 0 ? m + max : m;
    };

    const draw = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      // Faint monochrome stipple dust matching the Hero planet's print grain
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        const px = wrap(d.x - pointerX * LAYER_POINTER[d.layer], width);
        const py = wrap(
          d.y - scrollY * LAYER_SCROLL[d.layer] - pointerY * LAYER_POINTER[d.layer],
          height
        );
        ctx.fillStyle = `rgba(242, 240, 234, ${d.alpha.toFixed(3)})`;
        ctx.fillRect(px, py, 1, 1);
      }

      // Crisp monochrome stars across three parallax depth layers
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const px = wrap(s.x - pointerX * LAYER_POINTER[s.layer], width);
        const py = wrap(
          s.y - scrollY * LAYER_SCROLL[s.layer] - pointerY * LAYER_POINTER[s.layer],
          height
        );

        let alpha = s.baseAlpha;
        if (!reduced && s.twinkles) {
          const wave = 0.72 + 0.28 * Math.sin(timeSec * s.twinkleSpeed + s.twinklePhase);
          alpha *= wave;
        }

        if (s.layer === 2 && s.size > 1.9) {
          // Subtle 1px monochrome halo on the brightest foreground stars
          ctx.fillStyle = `rgba(242, 240, 234, ${(alpha * 0.22).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, s.size * 1.45, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(242, 240, 234, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, s.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let raf = 0;
    let start = performance.now();

    const frame = (now: number) => {
      raf = 0;
      if (document.hidden || reduced) return;
      const elapsed = (now - start) / 1000;
      pointerX += (pointerTargetX - pointerX) * 0.04;
      pointerY += (pointerTargetY - pointerY) * 0.04;
      draw(elapsed);
      raf = requestAnimationFrame(frame);
    };

    const startLoop = () => {
      if (reduced) {
        draw(0);
        return;
      }
      if (!raf && !document.hidden) {
        start = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        startLoop();
      }
    };

    const onMotionChange = () => {
      reduced = mq.matches;
      cancelAnimationFrame(raf);
      raf = 0;
      startLoop();
    };

    const onResize = () => {
      resize();
      if (reduced) draw(0);
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    mq.addEventListener("change", onMotionChange);

    startLoop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      mq.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none"
    />
  );
}
