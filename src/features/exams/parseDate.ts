// Teeb tekstidest „15.01.2027" ja „08:15" kuupäeva. Vigase sisendi korral null.
export function parseDateTime(dateText: string, timeText: string): Date | null {
  const d = dateText.trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  if (!d) return null;
  const tm = (timeText.trim() || "08:00").match(/^(\d{1,2})[:.](\d{2})$/);
  if (!tm) return null;
  const [day, month, year] = [Number(d[1]), Number(d[2]), Number(d[3])];
  const [hour, minute] = [Number(tm[1]), Number(tm[2])];
  if (hour > 23 || minute > 59) return null;
  const date = new Date(year, month - 1, day, hour, minute);
  if (date.getDate() !== day || date.getMonth() !== month - 1) return null;
  return date;
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} kell ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
