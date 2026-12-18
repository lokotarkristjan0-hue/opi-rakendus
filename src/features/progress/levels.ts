// Tasemed (levelid) punktide põhjal, nagu mängus.
// Iga järgmine tase vajab natuke rohkem punkte: tase 2 = 100, tase 3 = 300, tase 4 = 600 ...
// Üks hea kordamispäev (~15 kaarti) annab umbes 150 punkti.

export function pointsForLevel(level: number): number {
  return 50 * level * (level - 1);
}

export type LevelInfo = {
  level: number;
  current: number; // punkte selle taseme sees
  needed: number; // mitu punkti on selle taseme ja järgmise vahel
  toNext: number; // mitu punkti on veel puudu
  pct: number; // 0..100 edenemine järgmise tasemeni
};

export function levelInfo(points: number): LevelInfo {
  let level = 1;
  while (pointsForLevel(level + 1) <= points) level += 1;
  const start = pointsForLevel(level);
  const needed = pointsForLevel(level + 1) - start;
  const current = points - start;
  return { level, current, needed, toNext: needed - current, pct: Math.round((current / needed) * 100) };
}

// Teema tase 0..3 tähte selle järgi, kui hästi selle kaardid meeles on.
export function topicStars(mastery: number | null, cardCount: number): number {
  if (mastery == null || cardCount === 0) return 0;
  if (mastery >= 90 && cardCount >= 5) return 3;
  if (mastery >= 70) return 2;
  if (mastery >= 40) return 1;
  return 0;
}
