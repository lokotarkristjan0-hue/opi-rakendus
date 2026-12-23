// Telefonis joonistab valemi react-native-svg. Veebis kasutatakse faili MathSvg.web.tsx.
import { SvgXml } from "react-native-svg";

export type MathSvgProps = { xml: string; width: number; height: number; color: string };

export function MathSvg({ xml, width, height, color }: MathSvgProps) {
  return <SvgXml xml={xml} width={width} height={height} color={color} />;
}
