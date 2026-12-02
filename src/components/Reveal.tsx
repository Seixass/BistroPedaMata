"use client";

import { motion, useReducedMotion } from "framer-motion";

type Variant = "up" | "clip" | "arch";

const hidden: Record<Variant, Record<string, string | number>> = {
  up: { opacity: 0, y: 36 },
  clip: { clipPath: "inset(0 0 100% 0)", y: 20 },
  arch: { clipPath: "inset(100% 0 0 0)", scale: 1.06 },
};
const shown: Record<Variant, Record<string, string | number>> = {
  up: { opacity: 1, y: 0 },
  clip: { clipPath: "inset(0 0 0% 0)", y: 0 },
  arch: { clipPath: "inset(0% 0 0 0)", scale: 1 },
};

/** Revelação por máscara (clip-path) ou deslize suave quando entra na viewport. */
export function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "p" | "h2" | "h3" | "span";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  if (reduce) return <Comp className={className}>{children}</Comp>;
  return (
    <Comp
      className={className}
      initial={hidden[variant]}
      whileInView={shown[variant]}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  );
}
