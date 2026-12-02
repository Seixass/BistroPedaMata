"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { REDUCED_MQ } from "@/lib/wa";

/**
 * Rolagem inercial com Lenis. No toque mantém o scroll nativo (syncTouch desligado)
 * e é desativada para quem prefere menos movimento.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia(REDUCED_MQ).matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      anchors: { offset: -72 },
    });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
