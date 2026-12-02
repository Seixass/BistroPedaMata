/**
 * Selo de proposta: aparece só quando o build é feito com NEXT_PUBLIC_DEMO=1
 * (versão para apresentar ao cliente). Evita que a demo seja confundida com o site oficial.
 */
export function DemoBadge({ lift = false }: { lift?: boolean }) {
  if (process.env.NEXT_PUBLIC_DEMO !== "1") return null;
  return (
    <p
      className={`pointer-events-none fixed left-3 z-[60] rounded-sm border border-flor/20 bg-folha/85 px-2.5 py-1 text-[0.68rem] font-medium tracking-wide text-flor/85 backdrop-blur ${
        lift ? "bottom-[5.25rem] md:bottom-3" : "bottom-3"
      }`}
    >
      Proposta de design · não é o site oficial
    </p>
  );
}
