"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { REDUCED_MQ } from "@/lib/wa";

const slides = [
  {
    src: "/images/brinde-luz-quente.jpg",
    alt: "Brinde com duas taças de vinho tinto sob a luz quente do salão",
    position: "45% 40%",
  },
  {
    src: "/images/luz-e-flores.jpg",
    alt: "Flores brancas e lâmpadas penduradas sobre a mesa posta",
    position: "50% 35%",
  },
] as const;

/** Troca suave entre fotos reais (crossfade + zoom lento). Com movimento reduzido, fica só a primeira. */
export function HeroSlides() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia(REDUCED_MQ).matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % slides.length), 6500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-folha">
      {slides.map((s, idx) => (
        <div
          key={s.src}
          className="absolute inset-0 transition-opacity duration-[1800ms] ease-in-out"
          style={{ opacity: idx === i ? 1 : 0 }}
          aria-hidden={idx !== i}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            priority={idx === 0}
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="object-cover"
            style={{
              objectPosition: s.position,
              transform: idx === i ? "scale(1.07)" : "scale(1)",
              transition: "transform 8s ease-out",
              willChange: "transform",
            }}
          />
        </div>
      ))}
    </div>
  );
}
