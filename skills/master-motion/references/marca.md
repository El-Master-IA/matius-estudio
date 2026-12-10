# Marca

La marca activa es la de **Matius Racing** y no se cambia: `studio/src/marca/marca.json` (colores, fuentes, radios,
logos y reglas) y `marca.ts` (carga de fuentes). Matius no ha entregado un manual de marca: los valores salen de
matiusracing.com (logo oficial, rojo de botones y enlaces `#E0202F`, Montserrat y Lato) y se anotan en
`studio/src/marca/tokens-matius.json`. Si Matius manda un manual, se actualizan `marca.json` y `tokens-matius.json`.

- Fondo negro `#0e0e0f`, texto blanco `#ffffff`, acento rojo `#e0202f`; brillo `#ff4351` solo en titulares grandes o
  destellos; rojo profundo `#a8121e` para sombras y fondos rojos. El rojo sobre negro solo en formas, barras o texto
  de 32 px o más; texto blanco sobre rojo sí.
- Titulares en Montserrat 800-900 en MAYÚSCULAS, en cursiva cuando piden velocidad; texto en Lato.
- Logos en `studio/public/marca/`: `logo-horizontal-negativo.png` (blanco y rojo, sobre fondo o foto oscuros) y
  `simbolo-mr.png` (símbolo MR). No hay versión para fondo claro. No se redibujan, no se recolorean y no se generan con IA.
- La luz de marca es el trazo rojo del logo (`#a8121e → #ff4351`). Nada de degradados morado-azul genéricos.
- Las reglas de edición medidas en su material (ritmo, subtítulos, zoom, sonido) están en la skill `estilo-matius`.

Si el manual llega o cambia: actualiza `tokens-matius.json` y `marca.json` y corre `node scripts/lint-motion.mjs`
(F-01 avisa si una fuente quedó sin cargar).
