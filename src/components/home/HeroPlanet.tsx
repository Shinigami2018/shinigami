"use client";

import * as React from "react";
import AsteroidBeltPlanet, {
  type BeltPlanetParams,
} from "@/components/ui/asteroid-belt-planet";

const WIDE_DESKTOP_PARAMS: Partial<BeltPlanetParams> = {
  ink: "#f2f0ea",
  background: "#000000",
  center: [0.69, 0.49],
  size: 0.98,
  stipple: "dither",
  stippleSize: 1,
  levels: 4,
};

const LAPTOP_PARAMS: Partial<BeltPlanetParams> = {
  ink: "#f2f0ea",
  background: "#000000",
  center: [0.74, 0.49],
  size: 0.84,
  stipple: "dither",
  stippleSize: 1,
  levels: 4,
};

const MOBILE_PARAMS: Partial<BeltPlanetParams> = {
  ink: "#f2f0ea",
  background: "#000000",
  center: [0.5, 0.2],
  size: 0.64,
  stipple: "dither",
  stippleSize: 1,
  levels: 4,
};

type ViewportBand = "mobile" | "laptop" | "wide";

export function HeroPlanet({ children }: { children: React.ReactNode }) {
  const [band, setBand] = React.useState<ViewportBand>("wide");

  React.useEffect(() => {
    const mqMobile = window.matchMedia("(max-width: 767px)");
    const mqLaptop = window.matchMedia(
      "(min-width: 768px) and (max-width: 1599px)"
    );
    const sync = () => {
      if (mqMobile.matches) setBand("mobile");
      else if (mqLaptop.matches) setBand("laptop");
      else setBand("wide");
    };
    const frameId = requestAnimationFrame(sync);
    mqMobile.addEventListener("change", sync);
    mqLaptop.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frameId);
      mqMobile.removeEventListener("change", sync);
      mqLaptop.removeEventListener("change", sync);
    };
  }, []);

  const params =
    band === "mobile"
      ? MOBILE_PARAMS
      : band === "laptop"
        ? LAPTOP_PARAMS
        : WIDE_DESKTOP_PARAMS;

  return (
    <AsteroidBeltPlanet
      height={
        band === "mobile"
          ? "max(calc(100svh - var(--header-h, 98px)), 680px)"
          : "max(calc(100dvh - var(--header-h, 65px)), 480px)"
      }
      params={params}
    >
      {children}
    </AsteroidBeltPlanet>
  );
}
