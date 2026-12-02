"use client";

import { useEffect, useRef } from "react";
import { REDUCED_MQ } from "@/lib/wa";

/**
 * Fita (marquee) infinita com inclinação angular. Acelera conforme a velocidade do scroll.
 * Anima apenas translate3d, então roda na GPU.
 */
export function Tape({
  items,
  tilt = -2,
  reverse = false,
  base = 55,
  className = "",
  itemClassName = "",
  separator = "✦",
}: {
  items: readonly string[];
  tilt?: number;
  reverse?: boolean;
  /** pixels por segundo em repouso */
  base?: number;
  className?: string;
  itemClassName?: string;
  separator?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trackEl = track.current;
    const groupEl = group.current;
    if (!trackEl || !groupEl) return;
    const reduced = window.matchMedia(REDUCED_MQ).matches;

    let width = groupEl.offsetWidth;
    const ro = new ResizeObserver(() => (width = groupEl.offsetWidth));
    ro.observe(groupEl);

    let x = 0;
    let last = performance.now();
    let lastY = window.scrollY;
    let boost = 0;
    let raf = 0;
    const dir = reverse ? 1 : -1;

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const y = window.scrollY;
      const v = Math.min(Math.abs(y - lastY) / Math.max(dt, 0.001), 6000);
      lastY = y;
      boost += (v - boost) * 0.08;

      const speed = reduced ? 0 : base + boost * 0.35;
      x += dir * speed * dt;
      if (width > 0) {
        if (x <= -width) x += width;
        if (x >= 0 && dir === 1) x -= width;
      }
      trackEl.style.transform = `translate3d(${x}px, 0, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [base, reverse]);

  const content = (
    <>
      {items.map((t) => (
        <span key={t} className={`flex shrink-0 items-center gap-8 pr-8 ${itemClassName}`}>
          <span>{t}</span>
          <span aria-hidden="true" className="text-[0.55em] opacity-70">
            {separator}
          </span>
        </span>
      ))}
    </>
  );

  return (
    <div
      className={`relative -mx-6 overflow-hidden ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
      role="marquee"
      aria-label={items.join(", ")}
    >
      <div ref={track} className="flex w-max will-change-transform" aria-hidden="true">
        <div ref={group} className="flex shrink-0">{content}</div>
        <div className="flex shrink-0">{content}</div>
        <div className="flex shrink-0">{content}</div>
      </div>
    </div>
  );
}
