"use client";

import { useEffect, useRef } from "react";

interface DynamicBackgroundProps {
  seed?: number;
  variant?: "hero" | "elsewhere";
}

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

function parseHexToRgb(hex: string, fallback: RgbColor): RgbColor {
  const cleaned = hex.trim().replace(/^#/, "");
  if (cleaned.length !== 6) return fallback;
  const num = Number.parseInt(cleaned, 16);
  if (Number.isNaN(num)) return fallback;
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

// Marching-squares lookup table for 16 corner bitmasks (TL=8, TR=4, BR=2, BL=1).
// Edges: 0=top, 1=right, 2=bottom, 3=left.
const MARCHING_SEGMENTS: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
  [],
  [[3, 2]],
  [[2, 1]],
  [[3, 1]],
  [[0, 1]],
  [
    [0, 3],
    [2, 1],
  ],
  [[0, 2]],
  [[0, 3]],
  [[0, 3]],
  [[0, 2]],
  [
    [0, 1],
    [3, 2],
  ],
  [[0, 1]],
  [[3, 1]],
  [[2, 1]],
  [[3, 2]],
  [],
];

// Smooth multi-harmonic elevation field (organic hills, ridges, and saddles).
function sampleElevation(
  x: number,
  y: number,
  t: number,
  seedOffset: number
): number {
  const sx = x * 0.0029 + seedOffset;
  const sy = y * 0.0029 + seedOffset * 0.7;

  const h1 = Math.sin(sx * 1.15 + t * 0.55) * Math.cos(sy * 1.05 - t * 0.42);
  const h2 =
    0.58 *
    Math.sin(sx * 2.05 - sy * 1.35 + t * 0.38 + 1.2) *
    Math.cos(sy * 1.8 + sx * 0.65 - t * 0.31);
  const h3 =
    0.34 * Math.cos((sx * 1.6 + sy * 2.15) * 0.95 - t * 0.28 + 2.4);
  const h4 =
    0.22 * Math.sin(sx * 3.1 + sy * 1.45 + t * 0.22 + 0.6);

  return h1 + h2 + h3 + h4;
}

function edgePoint(
  edge: number,
  col: number,
  row: number,
  cell: number,
  tl: number,
  tr: number,
  br: number,
  bl: number,
  level: number
): readonly [number, number] {
  const x0 = col * cell;
  const y0 = row * cell;
  const interp = (a: number, b: number) => {
    const denom = b - a;
    if (Math.abs(denom) < 1e-5) return 0.5;
    return Math.max(0, Math.min(1, (level - a) / denom));
  };

  switch (edge) {
    case 0:
      return [x0 + interp(tl, tr) * cell, y0];
    case 1:
      return [x0 + cell, y0 + interp(tr, br) * cell];
    case 2:
      return [x0 + interp(bl, br) * cell, y0 + cell];
    default:
      return [x0, y0 + interp(tl, bl) * cell];
  }
}

export function DynamicBackground({
  seed = 1,
  variant = "hero",
}: DynamicBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const inkRgb = parseHexToRgb(styles.getPropertyValue("--color-ink"), {
      r: 235,
      g: 230,
      b: 220,
    });
    const accentRgb = parseHexToRgb(styles.getPropertyValue("--color-accent"), {
      r: 143,
      g: 168,
      b: 139,
    });

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let prefersReducedMotion = reducedMotionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let field = new Float32Array(0);
    const cell = 16;
    const cursorRadius = 185;
    const cursorRadiusSq = cursorRadius * cursorRadius;
    const seedOffset = seed * 3.17;
    const contourLevels = [-1.15, -0.82, -0.5, -0.18, 0.14, 0.46, 0.78, 1.1];

    // Target & smoothly damped pointer coordinates local to the canvas
    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      strength: 0,
      targetStrength: 0,
    };

    let isVisible = true;
    let rafId = 0;
    let lastTimestamp = performance.now();
    let elapsed = seed * 11.3;

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / cell) + 2;
      rows = Math.ceil(height / cell) + 2;
      field = new Float32Array(cols * rows);
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const hasPointer = pointer.strength > 0.004;
      const px = pointer.x;
      const py = pointer.y;
      const pStrength = pointer.strength;

      // Populate elevation scalar field with smooth Gaussian cursor parting
      for (let r = 0; r < rows; r++) {
        const y = r * cell;
        const rowOffset = r * cols;
        for (let c = 0; c < cols; c++) {
          const x = c * cell;
          let value = sampleElevation(x, y, timeSec, seedOffset);

          if (hasPointer) {
            const dx = x - px;
            const dy = y - py;
            const distSq = dx * dx + dy * dy;
            if (distSq < cursorRadiusSq * 2.2) {
              const falloff = Math.exp(-distSq / (cursorRadiusSq * 0.55));
              value += 0.92 * falloff * pStrength;
            }
          }

          field[rowOffset + c] = value;
        }
      }

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Compute gentle spatial weighting so text stays effortless to read
      const edgeFadeY = Math.max(56, height * 0.14);

      for (let l = 0; l < contourLevels.length; l++) {
        const level = contourLevels[l];
        const isIndexContour = l % 2 === 0;
        const baseAlpha = isIndexContour ? 0.125 : 0.075;
        const baseLineWidth = isIndexContour ? 1.05 : 0.8;

        for (let r = 0; r < rows - 1; r++) {
          const rowOffset = r * cols;
          const nextRowOffset = (r + 1) * cols;
          const midY = (r + 0.5) * cell;

          // Fade smoothly toward top and bottom section hairlines
          const topFade = Math.min(1, midY / edgeFadeY);
          const bottomFade = Math.min(1, (height - midY) / edgeFadeY);
          const vFade = Math.max(0, Math.min(topFade, bottomFade));
          if (vFade <= 0.01) continue;

          for (let c = 0; c < cols - 1; c++) {
            const tl = field[rowOffset + c];
            const tr = field[rowOffset + c + 1];
            const br = field[nextRowOffset + c + 1];
            const bl = field[nextRowOffset + c];

            const mask =
              (tl >= level ? 8 : 0) |
              (tr >= level ? 4 : 0) |
              (br >= level ? 2 : 0) |
              (bl >= level ? 1 : 0);

            if (mask === 0 || mask === 15) continue;

            const segments = MARCHING_SEGMENTS[mask];
            const midX = (c + 0.5) * cell;

            // Slightly quieter behind left-aligned desktop Hero copy; open on right
            let areaWeight = 1;
            if (variant === "hero" && width >= 900) {
              const horizRatio = midX / width;
              areaWeight = 0.62 + 0.52 * Math.min(1, Math.max(0, horizRatio));
            } else if (variant === "elsewhere") {
              areaWeight = 0.85;
            }

            let cursorMix = 0;
            if (hasPointer) {
              const dx = midX - px;
              const dy = midY - py;
              const distSq = dx * dx + dy * dy;
              if (distSq < cursorRadiusSq) {
                const dist = Math.sqrt(distSq);
                const tProx = 1 - dist / cursorRadius;
                cursorMix = tProx * tProx * pStrength;
              }
            }

            const rCol = Math.round(
              inkRgb.r + (accentRgb.r - inkRgb.r) * cursorMix
            );
            const gCol = Math.round(
              inkRgb.g + (accentRgb.g - inkRgb.g) * cursorMix
            );
            const bCol = Math.round(
              inkRgb.b + (accentRgb.b - inkRgb.b) * cursorMix
            );
            const alpha =
              (baseAlpha * areaWeight + cursorMix * 0.42) * vFade;

            ctx.strokeStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = baseLineWidth + cursorMix * 0.45;

            ctx.beginPath();
            for (let s = 0; s < segments.length; s++) {
              const [e1, e2] = segments[s];
              const [x1, y1] = edgePoint(e1, c, r, cell, tl, tr, br, bl, level);
              const [x2, y2] = edgePoint(e2, c, r, cell, tl, tr, br, bl, level);
              ctx.moveTo(x1, y1);
              ctx.lineTo(x2, y2);
            }
            ctx.stroke();
          }
        }
      }
    };

    const tick = (now: number) => {
      if (!isVisible || prefersReducedMotion) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      // Whisper-slow organic drift
      elapsed += dt * 0.16;

      // Smooth pointer damping
      const lerp = 1 - Math.exp(-dt * 8);
      if (pointer.targetStrength > 0) {
        if (pointer.strength < 0.01) {
          pointer.x = pointer.targetX;
          pointer.y = pointer.targetY;
        } else {
          pointer.x += (pointer.targetX - pointer.x) * lerp;
          pointer.y += (pointer.targetY - pointer.y) * lerp;
        }
      }
      pointer.strength += (pointer.targetStrength - pointer.strength) * (1 - Math.exp(-dt * 5.5));

      drawFrame(elapsed);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame(elapsed);
        return;
      }
      if (!rafId && isVisible) {
        lastTimestamp = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      const localX = event.clientX - rect.left;
      const localY = event.clientY - rect.top;

      const insideWithMargin =
        localX >= -cursorRadius &&
        localX <= rect.width + cursorRadius &&
        localY >= -cursorRadius &&
        localY <= rect.height + cursorRadius;

      if (insideWithMargin) {
        pointer.targetX = localX;
        pointer.targetY = localY;
        pointer.targetStrength = 1;
      } else {
        pointer.targetStrength = 0;
      }
    };

    const handlePointerLeave = () => {
      pointer.targetStrength = 0;
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        pointer.strength = 0;
        pointer.targetStrength = 0;
        drawFrame(elapsed);
      } else {
        startLoop();
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
      drawFrame(elapsed);
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    updateSize();
    drawFrame(elapsed);
    startLoop();

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerout", handlePointerLeave, { passive: true });
    reducedMotionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerout", handlePointerLeave);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [seed, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
    />
  );
}
