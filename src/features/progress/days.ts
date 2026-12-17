// Kuupäevad kujul "2026-12-17" kohaliku aja järgi.
export function dayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(date: Date, days: number): Date {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

// Mitu järjestikust päeva on õpitud. Kui täna veel pole, loeb eilsest.
export function currentStreak(activeDays: string[], now = new Date()): number {
  const set = new Set(activeDays);
  let cursor = set.has(dayKey(now)) ? now : addDays(now, -1);
  let streak = 0;
  while (set.has(dayKey(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

// Viimase 7 päeva aktiivsus (vanim enne) seeria-ribale.
export function lastWeek(activeDays: string[], now = new Date()) {
  const set = new Set(activeDays);
  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(now, i - 6);
    return { key: dayKey(date), date, active: set.has(dayKey(date)) };
  });
}
