"use client";

import { promos, links } from "@/data/site";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { Button, ConfirmBadge } from "./ui";
import { WhatsAppIcon } from "./Icons";
import { useStatus } from "@/lib/useStatus";

const DAYS = ["D", "S", "T", "Q", "Q", "S", "S"];
const DAY_NAMES = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

export function Promos() {
  const status = useStatus();
  return (
    <section id="promocoes" className="kraft relative isolate overflow-hidden px-[var(--pad-x)] py-24 sm:py-36">
      <div className="mx-auto max-w-[110rem]">
        <p className="eyebrow mb-6 text-lustre">Promoções</p>
        <Reveal variant="clip">
          <h2 className="display-xl max-w-[16ch] text-[clamp(3.2rem,8.6vw,8rem)] text-flor">
            Jantar <em className="font-light italic text-lustre">a partir de</em> 49,90
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-10">
          {promos.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.12} className={i ? "lg:mt-20" : ""}>
              <Tilt max={4} rest={`rotate(${i ? 1.4 : -1.8}deg)`} className="mx-auto max-w-xl" data-cursor="VER">
                <article
                  className="relative px-7 pb-9 pt-14 text-madeira sm:px-10"
                  style={{
                    background:
                      "radial-gradient(circle at 20% 0%, rgb(255 255 255 / 0.6), transparent 55%), #f3ead7",
                    clipPath: "polygon(0 6%, 6% 0, 94% 0, 100% 6%, 100% 100%, 0 100%)",
                  }}
                >
                  <span className="absolute left-1/2 top-4 h-4 w-4 -translate-x-1/2 rounded-full bg-folha/70 shadow-[inset_0_2px_4px_rgb(0_0_0/0.6)]" aria-hidden="true" />
                  <p className="eyebrow text-brasa">
                    {p.dayLabel}
                    {p.confirm && <ConfirmBadge>dias e horários</ConfirmBadge>}
                  </p>
                  <h3 className="display-xl mt-2 text-[clamp(2.6rem,6vw,4.5rem)]">{p.title}</h3>

                  {p.days.length > 0 && (
                    <div className="mt-5 flex gap-1.5" role="img" aria-label={`Válido: ${p.dayLabel}, ${p.when}`}>
                      {DAYS.map((d, idx) => {
                        const on = (p.days as readonly number[]).includes(idx);
                        const today = status?.todayIdx === idx;
                        return (
                          <span
                            key={idx}
                            title={DAY_NAMES[idx]}
                            className={`grid h-9 w-9 place-items-center text-sm font-bold ${
                              on ? "bg-brasa text-flor" : "border border-madeira/20 text-madeira/35"
                            } ${today ? "ring-2 ring-lustre ring-offset-2 ring-offset-creme" : ""}`}
                            style={{ borderRadius: "0.2rem" }}
                          >
                            {d}
                          </span>
                        );
                      })}
                      <span className="eyebrow ml-2 self-center text-madeira/60">{p.when}</span>
                    </div>
                  )}

                  <p className="mt-7 flex items-end gap-2 leading-none">
                    <span className="eyebrow pb-2 text-madeira/70">a partir de R$</span>
                    <span className="display-xl tabular text-[clamp(4.5rem,11vw,7.5rem)] text-brasa">{p.from}</span>
                  </p>
                  <p className="mt-5 text-lg text-madeira/85">{p.detail}</p>
                  <p className="mt-2 text-sm italic text-madeira/60">{p.fine}</p>
                </article>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Button href={links.whatsapp} cursor="RESERVAR" icon={<WhatsAppIcon />}>
            Reservar minha mesa
          </Button>
        </div>
      </div>
    </section>
  );
}
