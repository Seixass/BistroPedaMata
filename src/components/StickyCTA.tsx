"use client";

import { links } from "@/data/site";
import { WhatsAppIcon } from "./Icons";

/** Barra fixa no mobile: CTA primário ao alcance do polegar. */
export function StickyCTA() {
  return (
    <div
      className="fixed inset-x-3 z-50 flex items-center gap-2 rounded-full border border-flor/15 bg-folha/90 p-1.5 shadow-[0_20px_50px_-15px_rgb(0_0_0/0.8)] backdrop-blur-xl md:hidden"
      style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-lustre px-5 font-semibold text-folha"
      >
        <WhatsAppIcon /> Reservar
      </a>
      <a href="#cardapio" className="grid min-h-12 place-items-center rounded-full px-4 text-sm font-semibold text-flor">
        Cardápio
      </a>
      <a
        href={links.ifood}
        target="_blank"
        rel="noopener noreferrer"
        className="grid min-h-12 place-items-center rounded-full px-4 text-sm font-semibold text-flor"
      >
        Pedir
      </a>
    </div>
  );
}
