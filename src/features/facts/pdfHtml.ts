// Teeb faktidest prinditava HTML-lehe. Sellest saab PDF-i
// (veebis brauseri „Salvesta PDF-ina", telefonis expo-print).
import type { SubjectGroup } from "./group";
import { t } from "@/i18n";

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/\n/g, "<br>");

export function factsHtml(groups: SubjectGroup[], options: { hideAnswers: boolean; date: Date }) {
  const date = options.date.toLocaleDateString("et-EE");
  const total = groups.reduce((n, g) => n + g.count, 0);

  const body = groups
    .map(
      (g) => `
<h2>${esc(g.subject.name)}</h2>
${g.topics
  .map(
    (tg) => `
<h3>${esc(tg.topic.name)}</h3>
<table>
  <tbody>
  ${tg.cards
    .map(
      (c) => `<tr>
    <td class="kind">${esc(t.topic.kinds[c.kind])}</td>
    <td class="front">${esc(c.front)}</td>
    <td class="back">${options.hideAnswers ? "" : esc(c.back)}</td>
  </tr>`,
    )
    .join("")}
  </tbody>
</table>`,
  )
  .join("")}`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="et">
<head>
<meta charset="utf-8">
<title>${esc(t.facts.pdfTitle)}</title>
<style>
  @page { margin: 16mm; }
  * { box-sizing: border-box; }
  body { font-family: -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #1E1B2E; font-size: 11pt; }
  h1 { font-size: 22pt; margin: 0 0 4px; }
  .meta { color: #5B5872; margin-bottom: 18px; }
  h2 { font-size: 16pt; margin: 22px 0 6px; padding-bottom: 4px; border-bottom: 3px solid #6B4EFF; }
  h3 { font-size: 12.5pt; margin: 14px 0 6px; color: #5B5872; }
  table { width: 100%; border-collapse: collapse; }
  tr { page-break-inside: avoid; break-inside: avoid; }
  td { border: 1px solid #E9E4DA; padding: 6px 8px; vertical-align: top; }
  td.kind { width: 70px; font-size: 9pt; text-transform: uppercase; color: #5B5872; }
  td.front { width: 40%; font-weight: 700; }
  td.back { height: 30px; }
</style>
</head>
<body>
<h1>${esc(t.facts.pdfTitle)}</h1>
<div class="meta">${esc(t.facts.pdfMeta(date, total))}${options.hideAnswers ? " · " + esc(t.facts.pdfNoAnswers) : ""}</div>
${body}
</body>
</html>`;
}
