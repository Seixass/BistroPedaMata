import Image from "next/image";
import { cx } from "@/lib/wa";

export type Tone = "wood" | "garden" | "flowers" | "light" | "table" | "bamboo" | "hall";

const tones: Record<Tone, string> = {
  wood: "bg-[repeating-linear-gradient(97deg,#4a2e1d_0_14px,#3a2417_14px_30px),linear-gradient(#3a2417,#28170d)]",
  garden:
    "bg-[radial-gradient(30rem_22rem_at_30%_20%,#6e8b3d_0%,transparent_60%),radial-gradient(26rem_30rem_at_80%_90%,#2f4a22_0%,transparent_65%),linear-gradient(#1f2a17,#14190f)]",
  flowers:
    "bg-[radial-gradient(9rem_9rem_at_30%_60%,#fbf6ea_0%,transparent_65%),radial-gradient(11rem_11rem_at_65%_45%,#f3ead7_0%,transparent_65%),radial-gradient(8rem_8rem_at_50%_85%,#e9dfc6_0%,transparent_65%),linear-gradient(#2a3a1f,#14190f)]",
  light:
    "bg-[radial-gradient(5rem_5rem_at_22%_28%,#ffd58a_0%,transparent_60%),radial-gradient(7rem_7rem_at_68%_20%,#e8a94b_0%,transparent_62%),radial-gradient(4rem_4rem_at_45%_62%,#ffd58a_0%,transparent_60%),radial-gradient(6rem_6rem_at_82%_70%,#e8a94b_0%,transparent_62%),linear-gradient(#2a1a0e,#14100a)]",
  table:
    "bg-[linear-gradient(90deg,transparent_0_46%,rgb(255_255_255/0.18)_46%_54%,transparent_54%),repeating-linear-gradient(0deg,#f3ead7_0_38px,#eadfc6_38px_40px)]",
  bamboo:
    "bg-[repeating-linear-gradient(90deg,#8aa352_0_18px,#5d7632_18px_22px,#a3bd6c_22px_40px),linear-gradient(#5d7632,#2f4a22)]",
  hall: "bg-[radial-gradient(18rem_18rem_at_50%_30%,#e8a94b_0%,transparent_60%),repeating-linear-gradient(97deg,#4a2e1d_0_16px,#3a2417_16px_34px)]",
};

/**
 * Espaço claramente identificável para fotos reais do restaurante.
 * Não finge ser foto: é uma textura de atmosfera + etiqueta "foto real · substituir".
 * Para trocar: passe `src` (use next/image no projeto final).
 */
export function PhotoSlot({
  tone,
  label,
  className = "",
  dark = true,
  src,
  alt,
  sizes = "(min-width: 1024px) 28rem, 80vw",
  priority = false,
  position = "center",
}: {
  tone: Tone;
  label: string;
  className?: string;
  dark?: boolean;
  /** Foto real em /public/images. Sem `src`, mostra o placeholder identificável. */
  src?: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
}) {
  if (src) {
    return (
      <div className={cx("relative isolate overflow-hidden bg-folha", className)}>
        <Image
          src={src}
          alt={alt ?? label}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: position }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(8_10_5/0.45)_100%)]" />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Espaço reservado: ${label}`}
      className={cx("relative isolate overflow-hidden", tones[tone], className)}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(8_10_5/0.55)_100%)]" />
      <span
        className={cx(
          "eyebrow absolute bottom-3 left-3 rounded-sm px-2 py-1 text-[0.58rem] backdrop-blur-sm",
          dark ? "bg-black/35 text-flor/80" : "bg-white/50 text-madeira",
        )}
      >
        Foto real · substituir — {label}
      </span>
    </div>
  );
}
