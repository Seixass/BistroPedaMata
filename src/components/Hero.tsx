"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { links, site } from "@/data/site";
import { Button } from "./ui";
import { WhatsAppIcon } from "./Icons";
import { Tilt } from "./Tilt";
import { PhotoSlot } from "./PhotoSlot";
import { useStatus } from "@/lib/useStatus";

const bulbs = [
  { left: "8%", len: 150, delay: "0s", s: 1 },
  { left: "22%", len: 260, delay: "-2s", s: 1.25 },
  { left: "41%", len: 110, delay: "-4s", s: 0.9 },
  { left: "63%", len: 220, delay: "-1s", s: 1.15 },
  { left: "82%", len: 140, delay: "-3s", s: 1 },
  { left: "93%", len: 280, delay: "-5s", s: 1.3 },
];

const petals = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37 + 7) % 100}%`,
  dur: `${14 + ((i * 5) % 11)}s`,
  delay: `-${(i * 3) % 14}s`,
  dx: `${((i % 5) - 2) * 4}vw`,
  scale: 0.7 + ((i * 7) % 6) / 10,
}));

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const status = useStatus();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBulbs = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);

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
      className="forest-night vignette relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Lustres pendurados: parallax + balanço suave */}
      <motion.div style={{ y: yBulbs }} className="pointer-events-none absolute inset-x-0 top-0 h-[70%]" aria-hidden="true">
        {bulbs.map((b) => (
          <div
            key={b.left}
            className="bulb absolute top-0"
            style={{ left: b.left, animationDelay: b.delay }}
          >
            <div className="mx-auto w-px bg-gradient-to-b from-transparent via-flor/25 to-flor/50" style={{ height: b.len }} />
            <div className="relative -mt-1" style={{ transform: `scale(${b.s})` }}>
              <div className="bulb-glow absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(232_169_75/0.5)_0%,rgb(232_169_75/0.12)_40%,transparent_70%)] mix-blend-screen" />
              <div className="relative mx-auto h-5 w-4 rounded-b-full rounded-t-[40%] bg-[#ffe3a8] shadow-[0_0_24px_8px_rgb(255_200_110/0.7)]" />
            </div>
          </div>
        ))}
      </motion.div>

      {/* Pétalas de ipê caindo */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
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

      <div className="relative z-10 mx-auto flex w-full max-w-[110rem] flex-1 flex-col justify-end gap-10 px-[var(--pad-x)] pb-24 pt-36 lg:flex-row lg:items-end lg:justify-between lg:pb-16">
        <motion.div style={{ y: yTitle }} className="max-w-[62rem]">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1 }}
            className="eyebrow mb-6 text-lustre"
          >
            Bar &amp; Restaurante · {site.address.district}, {site.address.city}
          </motion.p>

          <h1 className="display-xl text-[clamp(5.2rem,20vw,16.5rem)] text-flor">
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
            className="mt-8 max-w-xl text-lg leading-relaxed text-flor/80 sm:text-xl"
          >
            {site.motto} {site.subMotto} Massas, frutos do mar e carnes nobres à la carte, em um espaço amplo e reservado.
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

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: status ? 1 : 0 }}
            transition={{ duration: 0.8 }}
            className="mt-7 flex items-center gap-2.5 text-sm text-flor/75"
            aria-live="polite"
          >
            <span
              className={`h-2 w-2 rounded-full ${status?.open ? "bg-oliva-claro shadow-[0_0_12px_3px_rgb(163_189_108/0.7)]" : "bg-flor/40"}`}
            />
            {status?.label ?? " "}
          </motion.p>
        </motion.div>

        {/* Janela em arco: espaço para foto real do ambiente */}
        <motion.div
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="hidden shrink-0 lg:block"
        >
          <Tilt className="w-[min(26vw,24rem)]" max={5} data-cursor="VER">
            <PhotoSlot
              tone="hall"
              label="brinde sob a luz quente do salão"
              src="/images/brinde-luz-quente.jpg"
              alt="Brinde com duas taças de vinho tinto sob a luz quente do salão"
              sizes="(min-width: 1024px) 24rem, 0px"
              priority
              position="40% 50%"
              className="aspect-[3/4] rounded-sm border border-flor/15 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.8)]"
            />
          </Tilt>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-5 z-10 hidden justify-center lg:flex" aria-hidden="true">
        <span className="eyebrow flex items-center gap-3 text-flor/50">
          <span className="h-px w-10 bg-flor/30" /> Role <span className="h-px w-10 bg-flor/30" />
        </span>
      </div>
    </section>
  );
}
