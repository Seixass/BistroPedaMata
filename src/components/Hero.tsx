"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { links, site } from "@/data/site";
import { Button } from "./ui";
import { PinIcon, WhatsAppIcon } from "./Icons";
import { HeroSlides } from "./HeroSlides";
import { useStatus } from "@/lib/useStatus";

/** Lustres só na área do texto (lado esquerdo no desktop); a foto ocupa o lado direito. */
const bulbs = [
  { left: "8%", len: 60, delay: "0s", s: 1 },
  { left: "22%", len: 95, delay: "-2s", s: 1.1 },
  { left: "36%", len: 50, delay: "-4s", s: 0.9 },
  { left: "49%", len: 80, delay: "-1s", s: 1 },
];

const petals = Array.from({ length: 10 }, (_, i) => ({
  left: `${(i * 37 + 7) % 60}%`,
  dur: `${15 + ((i * 5) % 11)}s`,
  delay: `-${(i * 3) % 14}s`,
  dx: `${((i % 5) - 2) * 4}vw`,
  scale: 0.7 + ((i * 7) % 6) / 10,
}));

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const status = useStatus();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBulbs = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);

  const line = {
    hidden: { y: "108%" },
    show: (i: number) => ({
      y: "0%",
      transition: { duration: 1.3, delay: 0.25 + i * 0.12, ease: [0.16, 1, 0.3, 1] as const },
    }),
  };

  return (
    <section
      id="topo"
      ref={ref}
      className="forest-night relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Foto em tela cheia: fundo no mobile, painel à direita no desktop */}
      <div className="absolute inset-0 lg:left-auto lg:w-[46%]" data-cursor="VER">
        <HeroSlides />
        {/* Mobile: escurece de baixo para cima. Desktop: funde com o fundo pela esquerda. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-folha)_8%,rgb(20_25_15/0.72)_45%,rgb(20_25_15/0.35)_100%)] lg:bg-[linear-gradient(to_right,var(--color-folha)_0%,rgb(20_25_15/0.55)_22%,transparent_58%)]" />
        <div className="absolute inset-x-0 bottom-0 hidden h-1/3 bg-gradient-to-t from-folha/80 to-transparent lg:block" />
      </div>

      {/* Lustres pendurados */}
      <motion.div
        style={{ y: yBulbs }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[60%] lg:right-[46%]"
        aria-hidden="true"
      >
        {bulbs.map((b) => (
          <div key={b.left} className="bulb absolute top-0" style={{ left: b.left, animationDelay: b.delay }}>
            <div
              className="mx-auto w-px bg-gradient-to-b from-transparent via-flor/25 to-flor/45"
              style={{ height: b.len }}
            />
            <div className="relative flex flex-col items-center" style={{ transform: `scale(${b.s})` }}>
              <div className="bulb-glow absolute left-1/2 top-3 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(232_169_75/0.5)_0%,rgb(232_169_75/0.12)_42%,transparent_70%)] mix-blend-screen" />
              <div className="relative h-2.5 w-3 rounded-t-sm bg-[#2a2016]" />
              <div className="relative -mt-px h-6 w-5 rounded-[50%_50%_46%_46%] bg-[radial-gradient(circle_at_38%_32%,#fff8e4,#ffd98a_55%,#e8a94b)] shadow-[0_0_28px_9px_rgb(255_200_110/0.55)]" />
            </div>
          </div>
        ))}
      </motion.div>

      {/* Pétalas */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden lg:right-[46%]" aria-hidden="true">
        {petals.map((p, i) => (
          <span
            key={i}
            className="petal"
            style={
              {
                left: p.left,
                "--dur": p.dur,
                "--delay": p.delay,
                "--dx": p.dx,
                scale: p.scale,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[110rem] flex-1 flex-col justify-end px-[var(--pad-x)] pb-32 pt-36 lg:justify-center lg:pb-36">
        <motion.div style={{ y: yText }} className="max-w-[44rem]">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1 }}
            className="eyebrow mb-6 text-lustre"
          >
            Bar &amp; Restaurante · {site.address.district}, {site.address.city}
          </motion.p>

          <h1 className="display-xl text-[clamp(4.6rem,13.5vw,12.5rem)] text-flor">
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span className="block" variants={line} initial="hidden" animate="show" custom={0}>
                Ipê
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span className="block" variants={line} initial="hidden" animate="show" custom={1}>
                <em className="font-display font-light italic text-lustre">da</em> Mata
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.9 }}
            className="mt-7 max-w-md text-lg leading-relaxed text-flor/85 sm:text-xl"
          >
            {site.motto} Massas, frutos do mar e carnes nobres à la carte, em um espaço amplo e reservado.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 1.05 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button href={links.whatsapp} cursor="RESERVAR" icon={<WhatsAppIcon />} className="w-full sm:w-auto">
              Reservar pelo WhatsApp
            </Button>
            <Button href="#cardapio" variant="ghost" cursor="VER" external={false} className="w-full sm:w-auto">
              Ver cardápio
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Faixa de informações */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute inset-x-0 bottom-0 z-10 hidden border-t border-flor/15 bg-folha/60 backdrop-blur-md sm:block"
      >
        <div className="mx-auto flex max-w-[110rem] flex-col gap-1.5 px-[var(--pad-x)] py-4 text-sm text-flor/85 sm:flex-row sm:items-center sm:gap-10">
          <p className="flex items-center gap-2.5" aria-live="polite">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${status?.open ? "bg-oliva-claro shadow-[0_0_12px_3px_rgb(163_189_108/0.7)]" : "bg-flor/40"}`}
            />
            {status?.label ?? " "}
          </p>
          <p className="flex items-center gap-2.5 text-flor/70">
            <PinIcon className="h-4 w-4 shrink-0 text-lustre" />
            {site.address.street}, {site.address.district}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
