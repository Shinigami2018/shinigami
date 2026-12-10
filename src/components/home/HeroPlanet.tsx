"use client";

import * as React from "react";
import AsteroidBeltPlanet, {
  type BeltPlanetParams,
} from "@/components/ui/asteroid-belt-planet";

const DESKTOP_PARAMS: Partial<BeltPlanetParams> = {
  ink: "#f2f0ea",
  background: "#080808",
  center: [0.68, 0.48],
  size: 0.94,
  stipple: "dither",
  stippleSize: 1,
  levels: 4,
};

const MOBILE_PARAMS: Partial<BeltPlanetParams> = {
  ink: "#f2f0ea",
  background: "#080808",
  center: [0.5, 0.2],
  size: 0.64,
  stipple: "dither",
  stippleSize: 1,
  levels: 4,
};

export function HeroPlanet({ children }: { children: React.ReactNode }) {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    const frameId = requestAnimationFrame(sync);
    mq.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frameId);
      mq.removeEventListener("change", sync);
    };
  }, []);

  return (
    <AsteroidBeltPlanet
      height={
        isMobile
          ? "max(calc(100svh - var(--header-h, 98px)), 680px)"
          : "max(calc(100dvh - var(--header-h, 65px)), 580px)"
      }
      params={isMobile ? MOBILE_PARAMS : DESKTOP_PARAMS}
    >
      {children}
    </AsteroidBeltPlanet>
  );
}
