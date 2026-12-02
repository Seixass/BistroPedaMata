import { hours } from "@/data/site";

export type Status = { open: boolean; label: string; todayIdx: number };

const toMin = (t: string): number => {
  const [h = "0", m = "0"] = t.split(":");
  return Number(h) * 60 + Number(m);
};

/** Maceió é UTC-3 o ano todo; usamos Intl para não depender do fuso do visitante. */
function nowInMaceio(date: Date): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Maceio",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const dayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const hour = Number(get("hour")) % 24;
  return { day: dayMap[get("weekday")] ?? 0, minutes: hour * 60 + Number(get("minute")) };
}

const pad = (n: number) => String(n).padStart(2, "0");
const fmt = (t: string) => {
  const m = toMin(t);
  return `${pad(Math.floor(m / 60) % 24)}h${m % 60 ? pad(m % 60) : ""}`;
};

export function getStatus(date: Date = new Date()): Status {
  const { day, minutes } = nowInMaceio(date);
  const today = hours.find((r) => r.days.includes(day));

  if (today && minutes >= toMin(today.open) && minutes < toMin(today.close)) {
    return { open: true, label: `Aberto agora · até ${fmt(today.close)}`, todayIdx: day };
  }
  if (today && minutes < toMin(today.open)) {
    return { open: false, label: `Abre hoje às ${fmt(today.open)}`, todayIdx: day };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const next = hours.find((r) => r.days.includes(d));
    if (next) {
      const names = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
      const when = i === 1 ? "amanhã" : names[d];
      return { open: false, label: `Fechado · abre ${when} às ${fmt(next.open)}`, todayIdx: day };
    }
  }
  return { open: false, label: "Fechado", todayIdx: day };
}
