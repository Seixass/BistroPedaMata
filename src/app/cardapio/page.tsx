import type { Metadata } from "next";
import { MenuApp } from "@/components/menu/MenuApp";
import { DemoBadge } from "@/components/DemoBadge";

export const metadata: Metadata = {
  title: "Cardápio · Bistrô Ipê da Mata",
  description: "Cardápio digital do Bistrô Ipê da Mata: entradas, massas, frutos do mar, grelhados, pizzas, drinks e vinhos.",
  robots: { index: false },
};

/**
 * Tela feita para QR code / NFC na mesa. Opcional: /cardapio?mesa=12 mostra "Mesa 12" no topo.
 */
export default async function CardapioPage({
  searchParams,
}: {
  searchParams: Promise<{ mesa?: string | string[] }>;
}) {
  const { mesa } = await searchParams;
  const raw = Array.isArray(mesa) ? mesa[0] : mesa;
  const table = raw && /^[A-Za-z0-9-]{1,6}$/.test(raw) ? raw : undefined;
  return (
    <>
      <MenuApp table={table} />
      <DemoBadge />
    </>
  );
}
