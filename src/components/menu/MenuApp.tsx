"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { formatBRL, menu, type MenuCategory, type MenuItem } from "@/data/menu";
import { hours, links, site } from "@/data/site";
import { useStatus } from "@/lib/useStatus";
import { Wordmark } from "@/components/Wordmark";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const GRID =
  "md:grid md:grid-cols-2 md:gap-x-12 md:[&>li:nth-child(-n+2)]:border-t md:[&>li:nth-child(-n+2)]:border-madeira/15";

function Item({ it, tag }: { it: MenuItem; tag?: string }) {
  return (
    <li className="break-inside-avoid border-b border-madeira/10 py-4 md:py-5">
      <div className="flex items-baseline gap-3">
        <h3 className="font-display text-[1.25rem] font-medium leading-snug text-madeira sm:text-[1.35rem]">{it.name}</h3>
        <span className="leader" aria-hidden="true" />
        <span className="tabular shrink-0 whitespace-nowrap text-[1.05rem] font-semibold text-brasa">
          {it.price === null ? "consultar" : formatBRL(it.price)}
        </span>
      </div>
      {(it.desc || it.note || tag) && (
        <p className="mt-1 text-[0.95rem] leading-relaxed text-madeira/70">
          {tag && <span className="eyebrow mr-2 text-[0.58rem] text-oliva">{tag}</span>}
          {it.desc}
          {it.note && <span className="italic"> ({it.note})</span>}
        </p>
      )}
    </li>
  );
}

export function MenuApp({ table }: { table?: string }) {
  const status = useStatus();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>(menu[0]?.id ?? "");
  const chipsRef = useRef<HTMLDivElement>(null);
  const searching = query.trim().length > 0;

  /* Realça a categoria cuja seção já passou da barra fixa (cálculo direto no scroll). */
  useEffect(() => {
    if (searching) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerWidth >= 1024 ? 120 : 170;
      let current = menu[0]?.id ?? "";
      for (const c of menu) {
        const el = document.getElementById(`cat-${c.id}`);
        if (el && el.getBoundingClientRect().top <= line) current = c.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [searching]);

  /* Mantém o chip ativo à vista (barra horizontal no celular, lista vertical no desktop). */
  useEffect(() => {
    const box = chipsRef.current;
    const el = box?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (!box || !el) return;
    if (box.scrollWidth > box.clientWidth + 4 && getComputedStyle(box).flexDirection === "row") {
      box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
    }
  }, [active]);

  const results = useMemo(() => {
    const q = norm(query.trim());
    if (!q) return [];
    return menu.flatMap((c: MenuCategory) =>
      c.items.filter((it) => norm(`${it.name} ${it.desc ?? ""}`).includes(q)).map((it) => ({ it, cat: c.name })),
    );
  }, [query]);

  const go = (id: string) => {
    setQuery("");
    setActive(id);
    requestAnimationFrame(() =>
      document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  return (
    <div className="min-h-dvh bg-creme text-madeira">
      {/* Topo */}
      <header className="bg-folha text-flor">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 lg:px-8">
          {/* Logo = botão de voltar para a home (alvo de toque ≥ 44px) */}
          <Link
            href="/"
            aria-label="Voltar para a página inicial do Bistrô Ipê da Mata"
            className="-ml-2 inline-flex min-h-12 min-w-12 items-center rounded-sm px-2 transition-colors hover:bg-flor/10 active:bg-flor/15"
          >
            <Wordmark />
          </Link>
          <p className="flex items-center gap-2 text-xs text-flor/80 sm:text-sm" aria-live="polite">
            <span
              className={`h-2 w-2 rounded-full ${status?.open ? "bg-oliva-claro shadow-[0_0_10px_2px_rgb(163_189_108/0.7)]" : "bg-flor/40"}`}
            />
            {status ? (status.open ? "Aberto agora" : "Fechado") : " "}
          </p>
        </div>
        <div className="relative h-44 overflow-hidden sm:h-60 lg:h-72">
          <Image
            src="/images/luz-e-flores.jpg"
            alt="Flores brancas e lâmpadas penduradas no salão"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_32%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-folha via-folha/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-6xl px-5 pb-5 lg:px-8 lg:pb-8">
              <p className="eyebrow text-lustre">{table ? `Mesa ${table} · ` : ""}Cardápio</p>
              <h1 className="display-xl mt-1 text-[2.6rem] text-flor sm:text-6xl lg:text-7xl">Ipê da Mata</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)] lg:gap-14 lg:px-8">
        {/* Barra fixa no celular/tablet; menu lateral no desktop */}
        <aside className="sticky top-0 z-30 border-b border-madeira/10 bg-creme/95 backdrop-blur lg:top-6 lg:z-0 lg:max-h-[calc(100dvh-3rem)] lg:self-start lg:overflow-y-auto lg:border-0 lg:bg-transparent lg:py-8 lg:backdrop-blur-none">
          <div className="px-5 pt-3 lg:px-0 lg:pt-0">
            <label className="sr-only" htmlFor="busca">Buscar no cardápio</label>
            <div className="relative">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="pointer-events-none absolute left-3.5 top-1/2 h-[1.15rem] w-[1.15rem] -translate-y-1/2 text-madeira/50" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m20 20-4.2-4.2" strokeLinecap="round" />
              </svg>
              <input
                id="busca"
                type="search"
                inputMode="search"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar prato ou bebida"
                className="h-12 w-full rounded-sm border border-madeira/20 bg-flor pl-11 pr-4 text-base text-madeira placeholder:text-madeira/45 focus:border-oliva focus:outline-none"
              />
            </div>
          </div>
          <nav aria-label="Categorias">
            <div
              ref={chipsRef}
              className="no-scrollbar flex gap-2 overflow-x-auto px-5 py-3 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:px-0 lg:pb-0 lg:pt-6"
            >
              {(["comida", "bebida"] as const).map((g) => (
                <div key={g} className="contents">
                  <p className="eyebrow hidden pb-2 pt-4 text-brasa first:pt-0 lg:block">
                    {g === "comida" ? "Comida" : "Bebidas"}
                  </p>
                  {menu
                    .filter((c) => c.group === g)
                    .map((c) => {
                      const on = !searching && active === c.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          data-chip={c.id}
                          onClick={() => go(c.id)}
                          aria-current={on ? "true" : undefined}
                          className={`min-h-11 shrink-0 whitespace-nowrap rounded-sm border px-4 text-[0.92rem] font-medium transition-colors lg:w-full lg:rounded-none lg:border-0 lg:border-l-2 lg:bg-transparent lg:py-1.5 lg:text-left ${
                            on
                              ? "border-madeira bg-madeira text-creme lg:border-brasa lg:font-semibold lg:text-madeira"
                              : "border-madeira/20 bg-flor text-madeira/80 active:bg-madeira/10 lg:border-madeira/10 lg:hover:border-madeira/40 lg:hover:text-madeira"
                          }`}
                        >
                          {c.name}
                        </button>
                      );
                    })}
                </div>
              ))}
            </div>
          </nav>
        </aside>

        <main className="min-w-0 px-5 pb-12 pt-2 lg:px-0 lg:pt-4">
          {searching ? (
            <section aria-live="polite">
              <p className="py-4 text-sm text-madeira/65">
                {results.length === 0 ? "Nada encontrado para" : `${results.length} resultado(s) para`} “{query.trim()}”
              </p>
              <ul className={`border-t border-madeira/15 md:border-t-0 ${GRID}`}>
                {results.map(({ it, cat }) => (
                  <Item key={`${cat}-${it.name}`} it={it} tag={cat} />
                ))}
              </ul>
            </section>
          ) : (
            menu.map((c) => (
              <section key={c.id} id={`cat-${c.id}`} className="scroll-mt-[8.5rem] pt-8 lg:scroll-mt-8 lg:pt-6">
                <h2 className="display-xl text-[2.1rem] text-madeira sm:text-5xl">{c.name}</h2>
                {c.intro && <p className="mt-2 max-w-xl text-[0.95rem] text-madeira/70">{c.intro}</p>}
                <ul className={`mt-3 border-t border-madeira/15 md:border-t-0 ${GRID}`}>
                  {c.items.map((it) => (
                    <Item key={it.name} it={it} />
                  ))}
                </ul>
                {c.partial && (
                  <p className="mt-3 text-sm italic text-madeira/60">Lista parcial. Peça a carta completa ao garçom.</p>
                )}
              </section>
            ))
          )}
        </main>
      </div>

      <footer className="relative overflow-hidden bg-folha px-5 pb-10 pt-14 text-flor/75 lg:px-8">
        <p
          aria-hidden="true"
          className="display-xl stroke-text pointer-events-none select-none text-center text-[clamp(3.6rem,19vw,15rem)] leading-[0.85] [--stroke:rgb(251_246_234/0.22)]"
        >
          Ipê da Mata
        </p>
        <div className="mx-auto mt-10 grid max-w-6xl gap-8 border-t border-flor/15 pt-8 text-sm leading-relaxed sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link href="/" className="inline-flex min-h-11 items-center" aria-label="Voltar para a página inicial">
              <Wordmark />
            </Link>
            <p className="mt-3 max-w-xs">{site.motto} {site.subMotto}</p>
          </div>
          <div>
            <p className="eyebrow text-lustre">Onde estamos</p>
            <p className="mt-3">
              {site.address.street}
              <br />
              {site.address.district}, {site.address.city}/{site.address.state}
            </p>
            <p className="mt-3 text-flor/60">
              {hours
                .map((h) => `${h.label} ${h.open.replace(":00", "h")}–${h.close === "24:00" ? "00h" : h.close.replace(":00", "h")}`)
                .join(" · ")}
            </p>
          </div>
          <div className="flex flex-col items-start gap-1 text-flor">
            <p className="eyebrow mb-2 text-lustre">Fale com a gente</p>
            <a className="inline-flex min-h-11 items-center underline decoration-lustre underline-offset-4" href={links.whatsapp} target="_blank" rel="noopener noreferrer">Reservas (WhatsApp)</a>
            <a className="inline-flex min-h-11 items-center underline decoration-lustre underline-offset-4" href={links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <Link className="inline-flex min-h-11 items-center underline decoration-lustre underline-offset-4" href="/">Conheça o bistrô</Link>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-6xl text-xs text-flor/45">Preços e itens podem mudar. Confirme com a equipe.</p>
      </footer>
    </div>
  );
}
