"use client";

import { useRef } from "react";
import { REDUCED_MQ } from "@/lib/wa";

/** Inclinação 3D sutil com luz especular reativa (variáveis --mx / --my). */
export function Tilt({
  children,
  className = "",
  max = 6,
  rest = "",
  style,
  ...rest_
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  rest?: string;
  style?: React.CSSProperties;
} & Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "className" | "style">) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia(REDUCED_MQ).matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transition = "transform 0.12s linear";
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translate3d(0,0,0)`;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.dataset.lit = "1";
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 0.8s cubic-bezier(0.16,1,0.3,1)";
    el.style.transform = `perspective(900px) rotateX(0) rotateY(0) ${rest}`;
    el.dataset.lit = "0";
  };

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      data-lit="0"
      className={`group/tilt relative will-change-transform ${className}`}
      style={{ transform: rest || undefined, ...style }}
      {...rest_}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-data-[lit='1']/tilt:opacity-100"
        style={{
          background:
            "radial-gradient(22rem circle at var(--mx,50%) var(--my,50%), rgb(255 235 190 / 0.22), transparent 55%)",
          mixBlendMode: "soft-light",
        }}
      />
    </div>
  );
}
