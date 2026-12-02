"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useId, useRef, useState } from "react";
import { menu, priceRanges, formatBRL, type MenuCategory } from "@/data/menu";
import { links } from "@/data/site";
import { Button } from "./ui";
import { Reveal } from "./Reveal";

export function MenuSection() {
  const [activeId, setActiveId] = useState<string>(menu[0]?.id ?? "");
  const reduce = useReducedMotion();
  const uid = useId();
  const tabsRef = useRef<HTMLDivElement>(null);

  const active = menu.find((c) => c.id === activeId) ?? (menu[0] as MenuCategory);
  const comida = menu.filter((c) => c.group === "comida");
  const bebida = menu.filter((c) => c.group === "bebida");

  const onKey = (e: React.KeyboardEvent) => {
    const idx = menu.findIndex((c) => c.id === activeId);
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = menu[(idx + dir + menu.length) % menu.length];
    if (!next) return;
    setActiveId(next.id);
    tabsRef.current?.querySelector<HTMLButtonElement>(`[data-tab="${next.id}"]`)?.focus();
  };

  const renderGroup = (title: string, cats: MenuCategory[]) => (
    <div key={title} className="contents lg:block">
      <p className="eyebrow hidden pb-3 pt-6 text-brasa first:pt-0 lg:block">{title}</p>
      {cats.map((c) => (
        <button
          key={c.id}
          id={`${uid}-tab-${c.id}`}
          data-tab={c.id}
          role="tab"
          type="button"
          aria-selected={c.id === activeId}
          aria-controls={`${uid}-panel`}
          tabIndex={c.id === activeId ? 0 : -1}
          onClick={() => setActiveId(c.id)}
          data-cursor="VER"
          className={`shrink-0 whitespace-nowrap lg:block lg:w-full rounded-full border px-4 py-2.5 text-left text-[0.95rem] transition-all duration-300 lg:rounded-none lg:border-0 lg:border-l-2 lg:px-5 lg:py-2 ${
            c.id === activeId
              ? "border-madeira bg-madeira text-creme lg:bg-transparent lg:!border-brasa lg:font-semibold lg:text-madeira"
              : "border-madeira/25 text-madeira/70 hover:text-madeira lg:border-madeira/10"
          }`}
        >
          {c.name}
        </button>
      ))}
    </div>
  );

  return (
    <section id="cardapio" className="paper relative isolate px-[var(--pad-x)] py-24 sm:py-36">
      <div className="mx-auto max-w-[110rem]">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-6 text-brasa">Cardápio</p>
            <Reveal variant="clip">
              <h2 className="display-xl text-[clamp(3.6rem,9vw,8.5rem)] text-madeira">
                À la <em className="font-light italic text-oliva">carte</em>
              </h2>
            </Reveal>
            <p className="mt-6 max-w-md leading-relaxed text-madeira/75">
              Massas, frutos do mar e grelhados de carnes nobres. Os valores abaixo vêm do cardápio
              oficial no Goomer e podem mudar: confirme ao reservar.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-madeira/20 pt-6">
              {priceRanges.map((r) => (
                <div key={r.label}>
                  <dt className="eyebrow text-[0.6rem] text-madeira/55">{r.label}</dt>
                  <dd className="tabular font-display text-lg text-madeira">{r.range}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/cardapio" cursor="VER" external={false} className="w-full sm:w-auto">
                Abrir cardápio digital
              </Button>
              <Button href={links.goomer} variant="ghost-dark" cursor="VER" className="w-full sm:w-auto">
                Cardápio no Goomer
              </Button>
            </div>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={links.ifood} cursor="PEDIR" className="w-full sm:w-auto">
                Pedir no iFood
              </Button>
              <Button href={links.food99} variant="ghost-dark" cursor="PEDIR" className="w-full sm:w-auto">
                Pedir na 99Food
              </Button>
            </div>
            {/* CONFIRMAR: link direto da 99Food; hoje aponta para o Linktree oficial. */}
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-8 lg:grid-cols-[13rem_1fr] lg:gap-10">
              <div
                ref={tabsRef}
                role="tablist"
                aria-label="Categorias do cardápio"
                aria-orientation="vertical"
                onKeyDown={onKey}
                className="no-scrollbar -mx-[var(--pad-x)] flex gap-2 overflow-x-auto px-[var(--pad-x)] lg:mx-0 lg:block lg:max-h-[34rem] lg:overflow-y-auto lg:px-0"
                data-lenis-prevent
              >
                {renderGroup("Comida", comida)}
                {renderGroup("Bebidas", bebida)}
              </div>

              <div
                id={`${uid}-panel`}
                role="tabpanel"
                aria-labelledby={`${uid}-tab-${active.id}`}
                className="min-h-[28rem]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", opacity: 0 }}
                    animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
                    exit={reduce ? undefined : { clipPath: "inset(100% 0 0 0)", opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h3 className="display-xl text-[clamp(2.4rem,5vw,4.2rem)] text-madeira">{active.name}</h3>
                    {active.intro && <p className="mt-3 max-w-xl text-madeira/70">{active.intro}</p>}
                    <ul className="mt-8 divide-y divide-madeira/10">
                      {active.items.map((it) => (
                        <li key={it.name} className="py-4">
                          <div className="flex items-baseline gap-3">
                            <span className="font-display text-xl font-medium text-madeira sm:text-2xl">{it.name}</span>
                            <span className="leader" aria-hidden="true" />
                            <span className="tabular whitespace-nowrap text-base font-semibold text-brasa">
                              {it.price === null ? "consultar" : formatBRL(it.price)}
                            </span>
                          </div>
                          {(it.desc || it.note) && (
                            <p className="mt-1.5 max-w-xl text-[0.95rem] leading-relaxed text-madeira/65">
                              {it.desc}
                              {it.note && <span className="italic"> ({it.note})</span>}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                    {active.partial && (
                      <p className="mt-6 text-sm italic text-madeira/60">
                        Lista parcial. A carta completa está no Goomer.
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
