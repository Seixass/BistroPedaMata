"use client";

import { useEffect, useState } from "react";
import { getStatus, type Status } from "@/lib/hours";

/** Calculado no cliente (após hidratar) para evitar divergência servidor/cliente. */
export function useStatus(): Status | null {
  const [status, setStatus] = useState<Status | null>(null);
  useEffect(() => {
    const tick = () => setStatus(getStatus());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}
