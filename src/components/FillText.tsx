"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

function Word({
  word,
  progress,
  start,
  end,
  fillColor,
}: {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  fillColor: string;
}) {
  const fill = useTransform(progress, [start, end], [0, 100]);
  const image = useMotionTemplate`linear-gradient(90deg, ${fillColor} ${fill}%, transparent ${fill}%)`;
  return (
    <motion.span className="fill-word" style={{ backgroundImage: image }}>
      {word}
    </motion.span>
  );
}

/** Título que se preenche palavra por palavra conforme o scroll (tipografia cinética). */
export function FillText({
  text,
  className = "",
  fillColor = "var(--color-flor)",
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  fillColor?: string;
  as?: "h1" | "h2" | "p";
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.88", "end 0.5"],
  });

  const words = text.split(" ");

  if (reduce) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const start = (i / words.length) * 0.82;
          return (
            <span key={`${w}-${i}`}>
              <Word
                word={w}
                progress={scrollYProgress}
                start={start}
                end={start + 0.18}
                fillColor={fillColor}
              />
              {i < words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
