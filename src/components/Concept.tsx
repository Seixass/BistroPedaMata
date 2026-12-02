"use client";

import { pillars, stats, site } from "@/data/site";
import { FillText } from "./FillText";
import { Reveal } from "./Reveal";
import { PhotoSlot } from "./PhotoSlot";

export function Concept() {
  return (
    <section id="conceito" className="forest-night vignette relative isolate px-[var(--pad-x)] py-28 sm:py-40">
      <div className="mx-auto max-w-[110rem]">
        <p className="eyebrow mb-8 text-lustre">{site.positioning}</p>
        <FillText
          text="Onde a natureza inspira o sabor."
          className="display-xl max-w-[18ch] text-[clamp(3.4rem,10.5vw,10rem)] text-flor"
        />
        <Reveal className="mt-12 max-w-2xl text-lg leading-relaxed text-flor/75 sm:text-xl">
          <p>
            {site.subMotto} {site.description}
          </p>
        </Reveal>

        {/* Pilares como linhas editoriais assimétricas, não como cards */}
        <ol className="mt-24 border-t border-flor/15 sm:mt-32">
          {pillars.map((p, i) => (
            <li key={p.n} className="group border-b border-flor/15" data-cursor="EXPLORAR">
              <Reveal variant="clip" delay={i * 0.05}>
                <div className="grid gap-4 py-9 transition-[padding] duration-700 [transition-timing-function:var(--ease-out-expo)] sm:grid-cols-12 sm:items-center sm:gap-8 sm:py-12 sm:group-hover:pl-6">
                  <span className="eyebrow text-lustre sm:col-span-1">{p.n}</span>
                  <h3 className="display-xl text-[clamp(2.6rem,6.4vw,5.8rem)] text-flor transition-colors duration-500 group-hover:text-lustre sm:col-span-4">
                    {p.title}
                  </h3>
                  <div className="sm:col-span-2">
                    <PhotoSlot
                      tone="wood"
                      label={p.title}
                      src={p.img}
                      alt={p.imgAlt}
                      sizes="(min-width: 640px) 14rem, 60vw"
                      className="aspect-[4/5] w-44 rounded-sm border border-flor/15 transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:-rotate-2 group-hover:scale-[1.04] sm:w-full"
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <p className="leading-relaxed text-flor/75">{p.line}</p>
                    <p className="mt-3 text-sm text-flor/50">{p.dishes}</p>
                    <p className="eyebrow mt-4 text-lustre">{p.price}</p>
                    <span className="line-grow mt-5 block h-px bg-lustre" />
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Faixa de números: compacta, preenchida, sem vazios */}
        <ul className="mt-24 grid border-y border-flor/15 sm:mt-32 sm:grid-cols-3">
          {stats.map((s, i) => (
            <li
              key={s.note}
              className={`py-9 sm:px-8 sm:py-12 ${i === 0 ? "sm:pl-0" : "border-t border-flor/15 sm:border-l sm:border-t-0"}`}
            >
              <Reveal delay={i * 0.08}>
                <p className="display-xl flex items-baseline gap-2 text-[clamp(3.6rem,7.2vw,6.6rem)] leading-none text-lustre">
                  {s.unit === "R$" && <span className="eyebrow text-base text-lustre/80">R$</span>}
                  {s.value}
                  {s.unit !== "R$" && <span className="eyebrow text-base text-lustre/80">{s.unit}</span>}
                </p>
                <p className="mt-4 max-w-[17rem] text-sm leading-relaxed text-flor/65">{s.note}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
