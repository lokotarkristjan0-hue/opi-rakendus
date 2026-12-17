// Teeb kuupäeva ja kellaaja tekstist Date'i. Lubab mitut kirjaviisi:
// „15.01.2027", „15.1.27", „15/01/2027", „15.01" (aasta arvatakse), „2027-01-15".
// Kellaaeg: „08:15", „8.15", „8" või tühi (siis 08:00). Vigase sisendi korral null.
export function parseDateTime(dateText: string, timeText: string, now = new Date()): Date | null {
  const raw = dateText.trim().replace(/\.$/, "");
  let day: number, month: number, year: number;

  const iso = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  const est = raw.match(/^(\d{1,2})\s*[./\-\s]\s*(\d{1,2})(?:\s*[./\-\s]\s*(\d{2}|\d{4}))?$/);
  if (iso) {
    [year, month, day] = [Number(iso[1]), Number(iso[2]), Number(iso[3])];
  } else if (est) {
    day = Number(est[1]);
    month = Number(est[2]);
    if (est[3]) {
      year = Number(est[3]);
      if (year < 100) year += 2000;
    } else {
      // Aastat pole: võta lähim tulevane kuupäev.
      year = now.getFullYear();
      if (new Date(year, month - 1, day, 23, 59) < now) year += 1;
    }
  } else {
    return null;
  }

  const tm = (timeText.trim() || "08:00").match(/^(\d{1,2})(?:\s*[:.]\s*(\d{2}))?$/);
  if (!tm) return null;
  const hour = Number(tm[1]);
  const minute = Number(tm[2] ?? 0);
  if (hour > 23 || minute > 59) return null;

  const date = new Date(year, month - 1, day, hour, minute);
  if (date.getDate() !== day || date.getMonth() !== month - 1) return null;
  return date;
}

const pad = (n: number) => String(n).padStart(2, "0");

export function toDateText(d: Date) {
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return `${toDateText(d)} kell ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
