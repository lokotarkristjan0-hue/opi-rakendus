// Lihtne valemikirjutus → LaTeX, et õpilane ei peaks LaTeXit oskama.
// Näited: "kiirus" = "tee"/"aeg", E = mc^2, v = sqrt(2gh), F = G*m1*m2/r^2, a_max, pi, alpha, x <= 5
// Kui tekstis on kaldkriips \, loetakse see juba LaTeXiks ja jäetakse muutmata.

const GREEK = "alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu nu xi rho sigma tau phi chi psi omega pi Gamma Delta Theta Lambda Xi Pi Sigma Phi Psi Omega".split(" ");
const WORDS: Record<string, string> = {
  ...Object.fromEntries(GREEK.map((g) => [g, `\\${g}`])),
  phi: "\\varphi", epsilon: "\\varepsilon",
  sin: "\\sin", cos: "\\cos", tan: "\\tan", cot: "\\cot", ln: "\\ln", lg: "\\lg", log: "\\log", exp: "\\exp",
  arcsin: "\\arcsin", arccos: "\\arccos", arctan: "\\arctan", min: "\\min", max: "\\max",
  int: "\\int", sum: "\\sum", inf: "\\infty",
};
const SYMBOLS: [string, string][] = [
  ["<->", "\\leftrightarrow "], ["<=", "\\le "], [">=", "\\ge "], ["!=", "\\neq "], ["->", "\\to "], ["+-", "\\pm "], ["~=", "\\approx "],
  ["±", "\\pm "], ["·", "\\cdot "], ["×", "\\times "], ["*", "\\cdot "], ["≤", "\\le "], ["≥", "\\ge "], ["≠", "\\neq "], ["≈", "\\approx "],
  ["∞", "\\infty "], ["∫", "\\int "], ["∑", "\\sum "], ["→", "\\to "], ["−", "-"], ["–", "-"], ["°", "^\\circ "],
  ["%", "\\%"], ["&", "\\&"], ["#", "\\#"], ["$", "\\$"], ["{", "\\{"], ["}", "\\}"], ["~", "\\sim "],
];
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const SUB = "₀₁₂₃₄₅₆₇₈₉";
const LETTER = /[A-Za-zÀ-ž\u0370-\u03ff]/;
const WORD_NAMES = Object.keys(WORDS).sort((a, b) => b.length - a.length);

export function toTex(input: string): string {
  if (input.includes("\\")) return input;
  const s = input.trim();
  let i = 0;

  const skip = () => {
    while (s[i] === " ") i += 1;
  };

  // Sulgude sisu. Kui lõpusulg puudub, loeme lõpuni (õpilane alles kirjutab).
  function group(close: string): string {
    i += 1;
    const inner = sequence(close);
    if (s[i] === close) i += 1;
    return inner;
  }

  const wordTex = (w: string) => (w.length === 1 && !/[À-ž]/.test(w) ? w : (WORDS[w] ?? `\\text{${w}}`));

  function script(isSub: boolean): string {
    skip();
    if (s[i] === "(") return group(")");
    if (s[i] === "{") return group("}");
    let out = "";
    if (s[i] === "-" || s[i] === "+") out = s[i++];
    const rest = s.slice(i);
    const number = /^\d+([.,]\d+)?/.exec(rest);
    // Alaindeks on terve sõna (v_max), astendaja ainult üks täht (e^x).
    const word = isSub ? /^[A-Za-zÀ-ž\u0370-\u03ff0-9]+/.exec(rest) : /^(?:pi|[A-Za-z\u0370-\u03ff])/.exec(rest);
    const m = (isSub ? word : null) ?? number ?? word;
    if (!m) return out;
    i += m[0].length;
    return out + (LETTER.test(m[0]) ? wordTex(m[0]) : m[0].replace(",", "{,}"));
  }

  // Üks tegur koos indeksite ja astmetega; null, kui siin tegurit pole (nt märk +).
  function factor(): string | null {
    const c = s[i];
    if (c === undefined) return null;
    let base: string;
    const rest = s.slice(i);
    const number = /^\d+([.,]\d+)?/.exec(rest);
    if (number) {
      base = number[0].replace(",", "{,}");
      i += number[0].length;
    } else if (c === '"') {
      // "tee" on sõna, mitte tähtede korrutis
      const end = s.indexOf('"', i + 1);
      const stop = end < 0 ? s.length : end;
      base = `\\text{${s.slice(i + 1, stop).replace(/[{}$%&#_^~]/g, "")}}`;
      i = stop + 1;
    } else if (c === "(") base = `\\left(${group(")")}\\right)`;
    else if (c === "[") base = `\\left[${group("]")}\\right]`;
    else if (c === "√" || rest.startsWith("sqrt")) {
      i += c === "√" ? 1 : 4;
      skip();
      base = `\\sqrt{${s[i] === "(" ? group(")") : (factor() ?? "")}}`;
    } else if (LETTER.test(c)) {
      const run = /^[A-Za-zÀ-ž\u0370-\u03ff]+/.exec(rest)![0];
      const known = WORD_NAMES.find((w) => run.startsWith(w));
      if (known) {
        base = `${WORDS[known]} `;
        i += known.length;
      } else if (/[À-ž]/.test(run)) {
        base = `\\text{${run}}`;
        i += run.length;
      } else {
        base = c;
        i += 1;
      }
    } else return null;

    for (;;) {
      if (s[i] === "^") {
        i += 1;
        base += `^{${script(false)}}`;
      } else if (s[i] === "_") {
        i += 1;
        base += `_{${script(true)}}`;
      } else if (s[i] !== undefined && (SUP.includes(s[i]) || SUB.includes(s[i]))) {
        const table = SUP.includes(s[i]) ? SUP : SUB;
        let digits = "";
        while (s[i] !== undefined && table.includes(s[i])) digits += table.indexOf(s[i++]);
        base += `${table === SUP ? "^" : "_"}{${digits}}`;
      } else if (/\d/.test(s[i] ?? "") && /^[A-Za-z]$/.test(base)) {
        // m1 → m₁
        const digits = /^\d+/.exec(s.slice(i))![0];
        i += digits.length;
        base += `_{${digits}}`;
      } else if (s[i] === "'") {
        base += "'";
        i += 1;
      } else return base;
    }
  }

  // Murru lugejas või nimetajas pole ümbritsevaid sulge vaja.
  const bare = (t: string) => {
    if (!t.startsWith("\\left(") || !t.endsWith("\\right)")) return t;
    let depth = 0;
    for (let k = 0; k < t.length; k++) {
      if (t.startsWith("\\left", k)) depth += 1;
      if (t.startsWith("\\right", k) && !t.startsWith("\\rightarrow", k) && --depth === 0 && k + 7 < t.length) return t;
    }
    return t.slice(6, -7);
  };

  function sequence(close: string | null): string {
    let out = "";
    let left: string[] = []; // järjestikused tegurid, millest võib saada murru lugeja
    const flush = () => {
      out += left.join("");
      left = [];
    };
    while (i < s.length && s[i] !== close) {
      if (s[i] === " ") {
        i += 1;
        continue;
      }
      if (s[i] === "/") {
        i += 1;
        skip();
        const down = factor() ?? "";
        left = [`\\frac{${bare(left.join(""))}}{${bare(down)}}`];
        continue;
      }
      const x = factor();
      if (x !== null) {
        left.push(x);
        continue;
      }
      const symbol = SYMBOLS.find(([from]) => s.startsWith(from, i));
      const text = symbol ? symbol[1] : s[i];
      i += symbol ? symbol[0].length : 1;
      // m1*m2/r^2: korrutusmärk ei katkesta lugejat.
      if (text === "\\cdot " || text === "\\times ") left.push(text);
      else {
        flush();
        out += text;
      }
    }
    flush();
    return out;
  }

  return sequence(null);
}
