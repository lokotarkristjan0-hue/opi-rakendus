// Faktide rühmitamine ja filtreerimine „Minu faktid" vaate ja PDF-i jaoks.
import type { CardKind, Id, StudyCard, Subject, Topic } from "@/data/types";

export type FactFilter = {
  subjectId: Id | null; // null = kõik ained
  kind: CardKind | null; // null = kõik liigid
  query: string;
};

export type TopicGroup = { topic: Topic; cards: StudyCard[] };
export type SubjectGroup = { subject: Subject; topics: TopicGroup[]; count: number };

// Tagastab ained → teemad → kaardid, ainult need, mis filtrile vastavad.
export function groupFacts(
  subjects: Subject[],
  topics: Topic[],
  cards: StudyCard[],
  filter: FactFilter,
): SubjectGroup[] {
  const q = filter.query.trim().toLowerCase();
  const matches = (c: StudyCard) =>
    (!filter.kind || c.kind === filter.kind) &&
    (!q || c.front.toLowerCase().includes(q) || c.back.toLowerCase().includes(q));

  const result: SubjectGroup[] = [];
  for (const subject of subjects) {
    if (filter.subjectId && subject.id !== filter.subjectId) continue;
    const topicGroups: TopicGroup[] = [];
    for (const topic of topics) {
      if (topic.subjectId !== subject.id) continue;
      const topicCards = cards
        .filter((c) => c.topicId === topic.id && matches(c))
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      if (topicCards.length > 0) topicGroups.push({ topic, cards: topicCards });
    }
    const count = topicGroups.reduce((n, g) => n + g.cards.length, 0);
    if (count > 0) result.push({ subject, topics: topicGroups, count });
  }
  return result;
}
