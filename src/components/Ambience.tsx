"use client";

import { useRef } from "react";
import { ambience } from "@/data/site";
import { PhotoSlot } from "./PhotoSlot";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { Tape } from "./Tape";

export function Ambience() {
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0 });

  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !rail.current) return;
    drag.current = { down: true, x: e.clientX, left: rail.current.scrollLeft };
    rail.current.setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.down || !rail.current) return;
    rail.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const up = () => (drag.current.down = false);

  return (
    <section id="ambiente" className="forest-night vignette relative isolate overflow-hidden py-24 sm:py-36">
      <div className="mx-auto max-w-[110rem] px-[var(--pad-x)]">
        <p className="eyebrow mb-6 text-lustre">Experiência</p>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal variant="clip" className="lg:col-span-8">
            <h2 className="display-xl text-[clamp(3.4rem,9.5vw,9rem)] text-flor">
              Madeira, jardim <em className="font-light italic text-lustre">e luz quente</em>
            </h2>
          </Reveal>
          <p className="max-w-md leading-relaxed text-flor/70 lg:col-span-4">
            Um salão amplo e reservado onde o rústico encontra o refinado: flores brancas, bambu,
            lustres e mesa posta para casais, famílias e grupos.
          </p>
        </div>
      </div>

      <div
        ref={rail}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        data-cursor="ARRASTAR"
        data-lenis-prevent
        role="region"
        aria-label="Galeria do ambiente: arraste ou role horizontalmente"
        tabIndex={0}
        className="no-scrollbar mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--pad-x)] pb-10 sm:mt-24 sm:gap-8"
      >
        {ambience.map((a, i) => (
          <Tilt
            key={a.id}
            max={3}
            className="w-[78vw] max-w-[26rem] shrink-0 snap-start sm:w-[26rem]"
          >
            <figure>
              <PhotoSlot
                tone={a.tone}
                label={a.title.toLowerCase()}
                src={a.src}
                alt={a.alt}
                sizes="(min-width: 640px) 26rem, 78vw"
                className="aspect-[4/5] rounded-sm border border-flor/10"
                dark={a.tone !== "table" && a.tone !== "flowers"}
              />
              <figcaption className="mt-5 flex items-baseline gap-4">
                <span className="eyebrow text-lustre">0{i + 1}</span>
                <span>
                  <span className="display-xl block text-3xl text-flor">{a.title}</span>
                  <span className="mt-1 block max-w-[18rem] text-sm text-flor/60">{a.text}</span>
                </span>
              </figcaption>
            </figure>
          </Tilt>
        ))}
        <div className="w-[10vw] shrink-0" aria-hidden="true" />
      </div>

      <div className="mt-20 sm:mt-28">
        <Tape
          items={["Amor", "Sabor", "Aconchego", "Natureza", "Rústico e refinado"]}
          tilt={1.5}
          reverse
          base={40}
          className="border-y border-flor/15 bg-mata/70 py-5"
          itemClassName="font-display text-3xl italic text-flor/80 sm:text-5xl"
        />
      </div>
    </section>
  );
}
