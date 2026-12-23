// Veebis saab brauser valemi SVG otse kätte (kiirem kui seda tükkhaaval üles ehitada).
// xml tuleb alati MathJaxist, mis muudab kasutaja teksti ise ohutuks.
import type { MathSvgProps } from "./MathSvg";

export function MathSvg({ xml, width, height, color }: MathSvgProps) {
  return <div aria-hidden style={{ width, height, color, lineHeight: 0, flexShrink: 0 }} dangerouslySetInnerHTML={{ __html: xml }} />;
}
