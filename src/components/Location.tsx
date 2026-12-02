"use client";

import { hours, links, mondayNote, site } from "@/data/site";
import { Button, ConfirmBadge } from "./ui";
import { Reveal } from "./Reveal";
import { PinIcon, WhatsAppIcon } from "./Icons";
import { useStatus } from "@/lib/useStatus";

const fmt = (t: string) => {
  const [h = "0", m = "0"] = t.split(":");
  return `${String(Number(h) % 24).padStart(2, "0")}h${m === "00" ? "" : m}`;
};

export function Location() {
  const status = useStatus();
  const today = status?.todayIdx;

  return (
    <section id="local" className="forest-night vignette relative isolate px-[var(--pad-x)] py-24 sm:py-36">
      <div className="mx-auto grid max-w-[110rem] gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="eyebrow mb-6 text-lustre">Como chegar</p>
          <Reveal variant="clip">
            <h2 className="display-xl text-[clamp(3.2rem,8vw,7.5rem)] text-flor">
              Venha <em className="font-light italic text-lustre">se aconchegar</em>
            </h2>
          </Reveal>

          <address className="mt-10 flex gap-4 not-italic">
            <PinIcon className="mt-1 h-6 w-6 shrink-0 text-lustre" />
            <span className="text-lg leading-relaxed text-flor/85">
              {site.address.street}
              <br />
              {site.address.district}, {site.address.city}/{site.address.state}
              <br />
              CEP {site.address.zip}
            </span>
          </address>

          <div className="mt-10">
            <h3 className="eyebrow text-flor/60">Horários</h3>
            <table className="mt-4 w-full max-w-md text-left">
              <caption className="sr-only">Horário de funcionamento</caption>
              <tbody className="divide-y divide-flor/10">
                {hours.map((h) => {
                  const isToday = today !== undefined && h.days.includes(today);
                  return (
                    <tr key={h.label} className={isToday ? "text-lustre" : "text-flor/80"}>
                      <th scope="row" className="py-3 pr-4 font-normal">
                        {h.label}
                        {isToday && <span className="eyebrow ml-3 text-[0.6rem]">hoje</span>}
                      </th>
                      <td className="tabular py-3 text-right font-display text-xl">
                        {fmt(h.open)} às {h.close === "24:00" ? "00h" : fmt(h.close)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-3 text-sm text-flor/50">
              {mondayNote.split(" (")[0]}
              <ConfirmBadge>segunda</ConfirmBadge>
            </p>
            {status && (
              <p className="mt-4 flex items-center gap-2.5 text-sm text-flor/80" aria-live="polite">
                <span className={`h-2 w-2 rounded-full ${status.open ? "bg-oliva-claro shadow-[0_0_12px_3px_rgb(163_189_108/0.7)]" : "bg-flor/40"}`} />
                {status.label}
              </p>
            )}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href={links.maps} cursor="ROTA" className="w-full sm:w-auto">
              Traçar rota
            </Button>
            <Button href={links.whatsapp} variant="ghost" cursor="RESERVAR" icon={<WhatsAppIcon />} className="w-full sm:w-auto">
              Reservar mesa
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <Reveal variant="arch">
            <div className="glass relative aspect-[4/5] overflow-hidden rounded-sm p-2 sm:aspect-[5/6]">
              <iframe
                title={`Mapa: ${site.name}, ${site.address.district}, ${site.address.city}`}
                src={links.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full rounded-sm border-0 [filter:sepia(0.55)_saturate(0.85)_hue-rotate(-12deg)_contrast(0.95)_brightness(0.9)]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
