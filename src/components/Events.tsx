"use client";

import { events, links } from "@/data/site";
import { Button } from "./ui";
import { Reveal } from "./Reveal";
import { PhotoSlot } from "./PhotoSlot";
import { Tilt } from "./Tilt";
import { WhatsAppIcon } from "./Icons";
import { ConfirmBadge } from "./ui";

export function Events() {
  return (
    <section id="eventos" className="paper relative isolate overflow-hidden px-[var(--pad-x)] py-24 sm:py-36">
      <div className="mx-auto grid max-w-[110rem] gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="eyebrow mb-6 text-brasa">Eventos</p>
          <Reveal variant="clip">
            <h2 className="display-xl text-[clamp(3.2rem,8.6vw,8rem)] text-madeira">
              Sua celebração, <em className="font-light italic text-oliva">sob o ipê</em>
            </h2>
          </Reveal>

          <ul className="mt-12 border-t border-madeira/20" aria-label="Tipos de evento">
            {events.kinds.map((k, i) => (
              <li key={k} className="group border-b border-madeira/20" data-cursor="EXPLORAR">
                <Reveal variant="clip" delay={i * 0.06}>
                  <div className="flex items-baseline justify-between gap-4 py-5 transition-[padding] duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:pl-5">
                    <span className="display-xl text-[clamp(2rem,5.4vw,4.4rem)] text-madeira transition-colors group-hover:text-brasa">
                      {k}
                    </span>
                    <span className="eyebrow text-madeira/50">0{i + 1}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <p className="mt-10 max-w-xl leading-relaxed text-madeira/75">{events.note}</p>

          <div className="mt-14">
            <p className="eyebrow text-brasa">Pacote a partir de</p>
            <p className="display-xl flex items-start gap-2 leading-none text-madeira">
              <span className="eyebrow mt-[1.2em] text-lg text-madeira">R$</span>
              <span className="stroke-text text-[clamp(6rem,17vw,12rem)] [--stroke:var(--color-madeira)]">
                {events.price}
              </span>
              <span className="eyebrow mt-auto pb-[0.9em] text-madeira/70">
                por
                <br />
                pessoa
              </span>
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-madeira/75">
              {events.includes.map((x) => (
                <li key={x} className="before:mr-2 before:text-brasa before:content-['✦']">
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm italic text-madeira/60">
              {events.footnote}
              <ConfirmBadge>datas e capacidade</ConfirmBadge>
            </p>
            <div className="mt-8">
              <Button
                href={links.whatsapp}
                cursor="RESERVAR"
                icon={<WhatsAppIcon />}
                className="w-full sm:w-auto"
              >
                Pedir orçamento pelo WhatsApp
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <Reveal variant="arch">
            <Tilt max={4}>
              <PhotoSlot
                tone="table"
                label="mesa posta com flores"
                src="/images/luz-e-flores.jpg"
                alt="Mesa decorada com flores brancas e lâmpadas penduradas, montada para um evento"
                sizes="(min-width: 1024px) 38vw, 90vw"
                dark={false}
                className="aspect-[4/5] rounded-sm border border-madeira/15 shadow-[0_40px_80px_-35px_rgb(58_36_23/0.6)]"
              />
            </Tilt>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
