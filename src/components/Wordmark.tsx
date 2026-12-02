/**
 * Marca tipográfica PROVISÓRIA: ipê estilizado + "Ipê da Mata".
 * CONFIRMAR / substituir pelo arquivo oficial do logo (SVG/PNG) quando o cliente enviar.
 */
export function Wordmark({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "md" | "lg";
}) {
  const lg = size === "lg";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 40 44"
        className={lg ? "h-12 w-11" : "h-8 w-7"}
        fill="none"
        aria-hidden="true"
      >
        <path d="M20 43V22M20 30c-4-2-7-5-8-9M20 26c4-2 7-6 8-11M20 22c-1-5-1-9 0-13" stroke="#a3bd6c" strokeWidth="2" strokeLinecap="round" />
        {[
          [20, 7, 4.2],
          [11, 16, 3.6],
          [29, 12, 3.8],
          [14, 9, 3],
          [26, 5, 3],
          [31, 20, 3.2],
          [9, 23, 2.8],
          [20, 15, 3.4],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? "#e8a94b" : "#fbf6ea"} opacity={0.92} />
        ))}
      </svg>
      <span className="leading-none">
        <span className={`font-display block font-semibold tracking-tight ${lg ? "text-4xl" : "text-xl"}`}>
          Ipê da Mata
        </span>
        <span className="eyebrow block pt-1 text-[0.55rem] opacity-70">Bistrô</span>
      </span>
    </span>
  );
}
