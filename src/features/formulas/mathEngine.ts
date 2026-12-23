// Teeb LaTeX-valemist SVG pildi (MathJax). Töötab ühtemoodi veebis ja telefonis, internetti pole vaja.
// Seda faili laetakse alles siis, kui esimest valemit näidatakse (vt mathLoader.ts), sest MathJax on suur.
import { liteAdaptor } from "mathjax-full/js/adaptors/liteAdaptor.js";
import { RegisterHTMLHandler } from "mathjax-full/js/handlers/html.js";
import { TeX } from "mathjax-full/js/input/tex.js";
import "mathjax-full/js/input/tex/ams/AmsConfiguration.js";
import "mathjax-full/js/input/tex/base/BaseConfiguration.js";
import "mathjax-full/js/input/tex/mhchem/MhchemConfiguration.js";
import { mathjax } from "mathjax-full/js/mathjax.js";
import { SVG } from "mathjax-full/js/output/svg.js";

export type MathImage = { xml: string; width: number; height: number; error: string | null };

const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);
const doc = mathjax.document("", {
  InputJax: new TeX({ packages: ["base", "ams", "mhchem"] }),
  OutputJax: new SVG({ fontCache: "none" }),
});

// MathJaxi kirjatüübis pole täpitähti: \text{lõdvendav} → \text{l}\tilde{\text{o}}\text{dvendav}
const ACCENTS: Record<string, [string, string]> = {
  õ: ["tilde", "o"], ä: ["ddot", "a"], ö: ["ddot", "o"], ü: ["ddot", "u"], š: ["check", "s"], ž: ["check", "z"],
  Õ: ["tilde", "O"], Ä: ["ddot", "A"], Ö: ["ddot", "O"], Ü: ["ddot", "U"], Š: ["check", "S"], Ž: ["check", "Z"],
};
export function fixAccents(tex: string): string {
  return tex.replace(/\\text\{([^{}]*)\}/g, (whole, inner: string) => {
    if (!/[õäöüšž]/i.test(inner)) return whole;
    const parts = inner.split(/([õäöüšž])/i).filter(Boolean);
    return parts.map((p) => (ACCENTS[p] ? `\\${ACCENTS[p][0]}{\\text{${ACCENTS[p][1]}}}` : `\\text{${p}}`)).join("");
  });
}

const PAD = 60;
const cache = new Map<string, MathImage>();

// Laius ja kõrgus on 1/1000 kirjasuurusest: korruta kirjasuurusega ja jaga 1000-ga.
export function renderMath(tex: string, display: boolean): MathImage {
  const key = (display ? "D" : "I") + tex;
  const hit = cache.get(key);
  if (hit) return hit;
  let image: MathImage;
  try {
    const svg = adaptor.innerHTML(doc.convert(fixAccents(tex), { display }) as Parameters<typeof adaptor.innerHTML>[0]);
    const box = /viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/.exec(svg);
    // Tähtede servad ulatuvad kohati kastist natuke välja, seepärast jätame ümber veidi ruumi.
    const [x, y, w, h] = (box?.slice(1) ?? ["0", "0", "0", "0"]).map(Number);
    const view = [x - PAD, y - PAD, w + 2 * PAD, h + 2 * PAD];
    const error = /data-mjx-error="([^"]*)"/.exec(svg);
    image = {
      xml: svg.replace(/^<svg[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view.join(" ")}" width="100%" height="100%">`),
      width: view[2],
      height: view[3],
      error: error ? error[1] : null,
    };
  } catch (e) {
    image = { xml: "", width: 0, height: 0, error: String(e) };
  }
  if (cache.size > 1500) cache.clear();
  cache.set(key, image);
  return image;
}
