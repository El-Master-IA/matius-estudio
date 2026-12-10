import { loadFont as cargarTitulo } from "@remotion/google-fonts/Montserrat";
import { loadFont as cargarTexto } from "@remotion/google-fonts/Lato";
import { loadFont as cargarMono } from "@remotion/google-fonts/JetBrainsMono";
import datos from "./marca.json";

/**
 * Marca de Matius Racing. Los valores salen de matiusracing.com (ver `origen` en marca.json) y de
 * `tokens-matius.json`; si Matius entrega un manual, se actualizan los dos archivos.
 * Montserrat se carga también en cursiva: los titulares de velocidad la usan (fontStyle: "italic").
 */
const titulo = cargarTitulo("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
cargarTitulo("italic", { weights: ["800", "900"], subsets: ["latin", "latin-ext"] });
const texto = cargarTexto("normal", { weights: ["400", "700", "900"], subsets: ["latin", "latin-ext"] });
const mono = cargarMono("normal", { weights: ["400", "600"], subsets: ["latin"] });

export const marca = {
  ...datos,
  fuenteTitulo: titulo.fontFamily,
  fuenteTexto: texto.fontFamily,
  fuenteMono: mono.fontFamily,
};

export type Marca = typeof marca;
