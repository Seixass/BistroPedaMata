"use client";

import { useEffect, useState } from "react";
import { links } from "@/data/site";
import { Wordmark } from "./Wordmark";
import { Magnetic } from "./Magnetic";
import { WhatsAppIcon } from "./Icons";

const nav = [
  { href: "#cardapio", label: "Cardápio" },
  { href: "#ambiente", label: "Ambiente" },
  { href: "#eventos", label: "Eventos" },
  { href: "#promocoes", label: "Promoções" },
  { href: "#local", label: "Como chegar" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-flor/10 bg-folha/90 py-3 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl backdrop-saturate-150"
            : "py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[110rem] items-center justify-between px-[var(--pad-x)]">
          <a href="#topo" aria-label="Bistrô Ipê da Mata — início" data-cursor="INÍCIO">
            <Wordmark />
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="eyebrow relative py-2 text-flor/80 transition-colors hover:text-lustre"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic>
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="RESERVAR"
                className="hidden min-h-11 items-center gap-2 rounded-full bg-lustre px-5 text-sm font-semibold text-folha transition-colors hover:bg-[#f2bd6b] sm:inline-flex"
              >
                <WhatsAppIcon className="h-4 w-4" /> Reservar
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="relative grid h-11 w-11 place-items-center lg:hidden"
            >
              <span className={`absolute h-px w-6 bg-flor transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
              <span className={`absolute h-px w-6 bg-flor transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu-mobile"
        className={`forest-night fixed inset-0 z-40 flex flex-col justify-center gap-2 px-[var(--pad-x)] transition-[clip-path] duration-700 [transition-timing-function:var(--ease-out-expo)] lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
      >
        {nav.map((n, i) => (
          <a
            key={n.href}
            href={n.href}
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className="display-xl text-[clamp(2.6rem,12vw,4.5rem)] text-flor"
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            {n.label}
          </a>
        ))}
        <a
          href={links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={open ? 0 : -1}
          className="mt-8 inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-lustre px-6 font-semibold text-folha"
        >
          <WhatsAppIcon /> Reservar pelo WhatsApp
        </a>
      </div>
    </>
  );
}
