"use client";

import { useEffect, useRef } from "react";
import { FINE_POINTER_MQ, REDUCED_MQ } from "@/lib/wa";

/**
 * Cursor customizado. Muda de estado conforme o elemento sob o ponteiro:
 * qualquer ancestral com data-cursor="RÓTULO" vira o rótulo (VER, RESERVAR, PEDIR, ARRASTAR...).
 * Desligado automaticamente em toque / sem ponteiro fino.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER_MQ);
    const reduced = window.matchMedia(REDUCED_MQ).matches;
    const ringEl = ring.current;
    const dotEl = dot.current;
    const labelEl = label.current;
    if (!mq.matches || !ringEl || !dotEl || !labelEl) return;

    document.documentElement.classList.add("has-cursor");

    let tx = -100, ty = -100, rx = -100, ry = -100;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      ringEl.dataset.on = "1";
      dotEl.dataset.on = "1";
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      const text = target?.dataset.cursor ?? "";
      if (text) {
        labelEl.textContent = text;
        ringEl.dataset.labeled = "1";
      } else {
        ringEl.dataset.labeled = "0";
      }
      const interactive = (e.target as HTMLElement | null)?.closest("a,button,[role=tab]");
      ringEl.style.borderColor = interactive && !text ? "var(--color-lustre)" : "";
    };
    const onLeave = () => {
      ringEl.dataset.on = "0";
      dotEl.dataset.on = "0";
    };

    const ease = reduced ? 1 : 0.18;
    const loop = () => {
      rx += (tx - rx) * ease;
      ry += (ty - ry) * ease;
      ringEl.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      dotEl.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div className="cursor-layer" aria-hidden="true">
      <div ref={ring} className="cursor-ring" data-on="0" data-labeled="0">
        <span ref={label} className="cursor-label" />
      </div>
      <div ref={dot} className="cursor-dot" data-on="0" />
    </div>
  );
}
