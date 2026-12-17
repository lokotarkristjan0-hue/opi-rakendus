import type { Card as FsrsCard } from "ts-fsrs";

export type Id = string;

export type Subject = {
  id: Id;
  name: string;
  colorIndex: number;
  createdAt: string;
};

export type Topic = {
  id: Id;
  subjectId: Id;
  name: string;
  notes: string; // konspekt
  createdAt: string;
  updatedAt: string;
};

export type CardKind = "fakt" | "moiste" | "valem" | "sona";

// Salvestamisel muutuvad kuupäevad tekstiks, seepärast see tüüp.
export type StoredFsrsCard = Omit<FsrsCard, "due" | "last_review"> & {
  due: string;
  last_review?: string;
};

export type StudyCard = {
  id: Id;
  topicId: Id;
  kind: CardKind;
  front: string; // küsimus või mõiste
  back: string; // vastus või selgitus
  createdAt: string;
  fsrs: StoredFsrsCard;
};

export type Exam = {
  id: Id;
  subjectId: Id;
  title: string;
  date: string; // ISO kuupäev ja kellaaeg
  topicIds: Id[];
  createdAt: string;
};

export type Progress = {
  points: number;
  activeDays: string[]; // "2026-12-17" kujul päevad, mil õpiti
  reviewsToday: { day: string; count: number };
};

// Üks kordamise vastus. Selle põhjal näitame aine ülevaadet.
export type ReviewEntry = {
  id: Id;
  at: string; // ISO aeg
  day: string; // "2026-12-17"
  cardId: Id;
  topicId: Id;
  subjectId: Id;
  grade: number; // 1 unustasin, 2 raske, 3 hea, 4 lihtne
};

// Aine „meeles %" ühe päeva lõpu seisuga (viimane väärtus päeval).
export type MasterySnapshot = { subjectId: Id; day: string; mastery: number; cards: number };

// Õppematerjal (fail). Fail ise on pilves (Supabase Storage), siin on selle info.
export type Material = {
  id: Id;
  topicId: Id;
  name: string;
  path: string;
  mime: string;
  size: number;
  createdAt: string;
};

// AI loodud harjutustesti küsimus.
export type QuestionType = "valik" | "lyhike" | "ylesanne";
export type TestQuestion = {
  tyyp: QuestionType;
  kysimus: string;
  valikud: string[]; // ainult valikvastusel
  oige: string;
  vihje: string;
  selgitus: string;
};

export type PracticeTest = {
  id: Id;
  topicId: Id;
  title: string;
  data: { kysimused: TestQuestion[]; kokkuvote: string[]; basis?: "faktid" | "ylesanded" };
  createdAt: string;
};

// AI ülevaade teema materjalist.
export type AiReview = {
  kokkuvote: string;
  tugevused: string[];
  soovitused: string[];
  puudu: string[];
  faktid: { kind: CardKind; front: string; back: string }[];
};
