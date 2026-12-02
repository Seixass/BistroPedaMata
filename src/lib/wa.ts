export const REDUCED_MQ = "(prefers-reduced-motion: reduce)";
export const FINE_POINTER_MQ = "(hover: hover) and (pointer: fine)";

export const cx = (...parts: Array<string | false | null | undefined>): string =>
  parts.filter(Boolean).join(" ");
