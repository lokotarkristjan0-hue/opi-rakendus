// Interaktiivne animatsioon: õpilane muudab suurusi (liugur või lohistamine) ja näeb kohe tulemust.
import type { ReactNode } from "react";

export type Values = Record<string, number>;
export type Point = [x: number, y: number];

export type Param = {
  id: string;
  sym: string; // tähis valemis, nt „v₀"
  name: string; // mida see tähendab
  min: number;
  max: number;
  step: number;
  start: number;
  unit?: string;
  hidden?: boolean; // muudetakse ainult lohistades, liugurit pole
};

// Punkt joonisel, mida saab hiire või sõrmega lohistada.
export type Handle = {
  label: string;
  at: (v: Values) => Point;
  move: (v: Values, p: Point) => Values; // muutunud väärtused; piirid ja sammu paneb paika DemoPlayer
};

export type Demo = {
  title?: string; // vajalik, kui valemil on mitu animatsiooni
  tryThis: string; // mida proovida ja mida tähele panna
  params: Param[];
  handles?: Handle[];
  // Kui kiiresti aeg t kasvab (1 = päris aeg). Puudub, kui midagi ise ei liigu.
  rate?: (v: Values) => number;
  draw: (v: Values, t: number) => ReactNode; // joonis alal W × H
  result: (v: Values, t: number) => string[]; // valem arvudega, uueneb kohe
};
