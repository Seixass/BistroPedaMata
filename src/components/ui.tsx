import { cx } from "@/lib/wa";
import { ArrowIcon } from "./Icons";
import { Magnetic } from "./Magnetic";

type Variant = "primary" | "ghost" | "ghost-dark";

const base =
  "group/btn relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden px-6 text-[0.92rem] font-semibold tracking-wide transition-colors duration-300";

const variants: Record<Variant, string> = {
  primary: "bg-lustre text-folha hover:bg-[#f2bd6b] shadow-[0_10px_40px_-10px_rgb(232_169_75/0.7)]",
  ghost: "border border-flor/30 text-flor hover:border-lustre hover:text-lustre",
  "ghost-dark": "border border-madeira/35 text-madeira hover:border-brasa hover:text-brasa",
};

export function Button({
  href,
  children,
  variant = "primary",
  cursor,
  external = true,
  icon,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  cursor?: string;
  external?: boolean;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <Magnetic>
      <a
        href={href}
        data-cursor={cursor}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={cx(base, variants[variant], className)}
        style={{ borderRadius: "999px" }}
      >
        {icon}
        <span>{children}</span>
        <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
      </a>
    </Magnetic>
  );
}

/** Marca visual de pendência de confirmação do cliente. Só aparece fora de produção. */
export function ConfirmBadge({ children = "a confirmar" }: { children?: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <span className="ml-2 inline-block rounded-sm border border-dashed border-brasa/70 bg-brasa/10 px-1.5 py-0.5 align-middle text-[0.6rem] font-bold uppercase tracking-widest text-brasa">
      {children}
    </span>
  );
}
