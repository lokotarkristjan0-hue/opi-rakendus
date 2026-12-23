// Vastuse kontroll. Arvu võib kirjutada mitmel kujul: 2,5 · 2.5 · 5/2 · 1,8e-9 · 1,8·10^-9
import type { Answer } from "./types";

const SUP: Record<string, string> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-" };
const SUB = "₀₁₂₃₄₅₆₇₈₉";

function parsePlain(text: string): number | null {
  return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(text) ? Number(text) : null;
}

export function parseNumber(input: string): number | null {
  let s = input
    .trim()
    .replace(/[−–]/g, "-")
    .replace(/[\s\u00a0]/g, "")
    .replace(/,/g, ".");
  // 1.8·10⁻⁹, 1.8*10^-9, 1.8x10^-9 → 1.8e-9
  s = s.replace(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, p: string) => `10^${[...p].map((c) => SUP[c]).join("")}`);
  s = s.replace(/[·*×x]10\^\(?([+-]?\d+)\)?/gi, "e$1").replace(/^([+-]?)10\^\(?([+-]?\d+)\)?$/, "$11e$2");
  const parts = s.split("/");
  if (parts.length > 2) return null;
  const top = parsePlain(parts[0]);
  if (parts.length === 1 || top == null) return top;
  const bottom = parsePlain(parts[1]);
  return bottom == null || bottom === 0 ? null : top / bottom;
}

// Tähesuurus loeb: Co on koobalt, CO vingugaas. Indeksid võib kirjutada tavaliste numbritega.
const normalizeText = (s: string) =>
  s
    .replace(/[\s_]/g, "")
    .replace(/[₀-₉]/g, (c) => String(SUB.indexOf(c)));

export type CheckResult = "oige" | "vale" | "arusaamatu";

// `input` on valikvastuse korral valiku järjekorranumber tekstina.
export function checkAnswer(answer: Answer, input: string): CheckResult {
  switch (answer.kind) {
    case "arv": {
      const n = parseNumber(input);
      if (n == null) return "arusaamatu";
      const allowed = Math.abs(answer.value) * (answer.tol ?? 0.01) + Math.abs(answer.value) * 1e-9;
      return Math.abs(n - answer.value) <= allowed ? "oige" : "vale";
    }
    case "tekst": {
      const given = normalizeText(input);
      if (!given) return "arusaamatu";
      const ok = answer.accept.some((a) => normalizeText(a) === given || (a.length > 3 && !/\d/.test(a) && a.toLowerCase() === given.toLowerCase()));
      return ok ? "oige" : "vale";
    }
    case "valik":
      return input === String(answer.correct) ? "oige" : "vale";
    case "toestus":
      return "arusaamatu";
  }
}

// Õige vastus loetaval kujul.
export function answerText(answer: Answer): string | null {
  switch (answer.kind) {
    case "arv": {
      const n = answer.show ?? String(answer.value).replace("-", "−").replace(".", ",");
      return answer.unit ? `${n} ${answer.unit}` : n;
    }
    case "tekst":
      return answer.show;
    case "valik":
      return answer.options[answer.correct];
    case "toestus":
      return null;
  }
}
