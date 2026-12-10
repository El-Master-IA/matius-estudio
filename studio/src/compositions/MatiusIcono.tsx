import { AbsoluteFill, Img, staticFile } from "remotion";
import { marca } from "../marca/marca";

/**
 * Ícono del plugin (.claude-plugin/icon.png): el símbolo MR oficial sobre el negro de marca, sin redibujarlo (reglas de marca.json).
 * Se genera con: cd studio && npx remotion still src/index.ts Matius-Icono-cuadrado ../.claude-plugin/icon.png
 * No es una pieza: un solo cuadro quieto.
 */
export const MatiusIcono: React.FC = () => (
  // #000000: el mismo negro del PNG del símbolo, para que no se note su recuadro.
  <AbsoluteFill style={{ background: "#000000", alignItems: "center", justifyContent: "center" }}>
    <Img src={staticFile(marca.logos.simbolo)} style={{ width: "70%" }} />
  </AbsoluteFill>
);
