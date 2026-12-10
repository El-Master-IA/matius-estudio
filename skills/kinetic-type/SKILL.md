---
name: kinetic-type
description: Tipografía cinética 3D al ritmo de la música y cierre con el logo de Matius, hechos en HTML+GSAP y renderizados a MP4 con HyperFrames (1080×1920, 30 fps). Úsala para el acto 2 (frases y lista que golpean con el beat) y el acto 3 (logo, datos, CTA) de un reel de Matius, o para cualquier video corto de textos animados con la marca.
---

# Tipografía cinética y cierre (HyperFrames)

## En Matius Estudio

- Marca en `studio/src/marca/marca.json` (negro `#0e0e0f`, rojo `#e0202f`, Montserrat) y reglas en la skill `estilo-matius`. Las plantillas de esta skill ya traen esos valores; el logo es siempre el PNG de `studio/public/marca/`, sin redibujar ni recolorear.
- No se inventan precios, promociones, cifras, testimonios ni pilotos: los confirma Matius. Los textos de las tarjetas son **ejemplos** con datos públicos (ropa y protecciones, disciplinas, envíos nacionales, conjuntos personalizados); los definitivos los aprueba Matius.
- El material de Matius no sale de su computador: el render corre aquí y las carpetas de trabajo van en `trabajo/`.
- Flujo: guion (`video-director`) → **esta skill** → montaje con música y efectos (`video-assembly`) → master (`scripts/master.sh`). Para animar con Remotion en lugar de HyperFrames, los presets equivalentes son `MaskTitle`, `CharCascade`, `WordRotator`, `TextWarp` (ver `kb/03-tipografia-cinetica.md` y `kb/traduccion-hyperframes.md`) y la skill `master-motion`.
- Requiere Node 20+ y los paquetes npm `hyperframes` y `gsap` (se instalan en la carpeta de trabajo, no en el repo). Si no están o no se quieren instalar, usa los presets de Remotion de arriba.

Motor: [kinetic.js](assets/kinetic.js). Plantillas: [kinetic-15.html](assets/kinetic-15.html) (6 s), [kinetic-30.html](assets/kinetic-30.html) (14 s), [outro.html](assets/outro.html) (3 s). Armado: [build.mjs](scripts/build.mjs). Fuente: Montserrat variable local (OFL, ver `assets/OFL.txt`).

## Preparar (una vez por pieza)

```bash
mkdir -p trabajo/<pieza>/hf trabajo/<pieza>/kinetic && cd trabajo/<pieza>/hf && npm init -y && npm i -D hyperframes gsap && cd -
cp skills/kinetic-type/assets/kinetic-15.html skills/kinetic-type/assets/kinetic-30.html skills/kinetic-type/assets/outro.html trabajo/<pieza>/kinetic/
```

Editar las copias en `trabajo/<pieza>/kinetic/` (nunca las de la skill):
- `:root` y `const ROJO` → colores de marca (ya son los de Matius; no cambiarlos).
- `window.REEL.cards` → los textos del guion aprobado (ver abajo).
- `outro.html` → los tres `.info` (dato 1, dato 2, CTA) y los chips (`.badge`); borrar los chips que Matius no confirme.

## Armar, revisar y renderizar

```bash
SK=skills/kinetic-type/scripts
node $SK/build.mjs trabajo/<pieza>/hf trabajo/<pieza>/kinetic/kinetic-15.html:reel-k15 trabajo/<pieza>/kinetic/kinetic-30.html:reel-k30 trabajo/<pieza>/kinetic/outro.html:reel-outro
cp studio/public/marca/logo-horizontal-negativo.png trabajo/<pieza>/hf/reel-outro/assets/logo.png
cd trabajo/<pieza>/hf
npx hyperframes lint reel-k15
npx hyperframes check reel-k15                                   # runtime + layout + contraste
npx hyperframes snapshot reel-k15 --at 0.3,1.3,2.6,4.4,5.6 -o out/k15snap
npx hyperframes render reel-k15 -o out/reel-k15.mp4 -f 30 -q high --crf 10
```

Repetir para `reel-k30` y `reel-outro`. Ver los snapshots con Read antes de renderizar. `npx hyperframes preview <id>` abre el Studio para ajustar a mano. El logo horizontal es blanco y rojo: va sobre fondo oscuro (el outro ya es negro).

## Cómo se escribe una tarjeta (`window.REEL.cards`)

Tiempo local 0 = el drop de la música en el reel (segundo 6 en la de 15 s, 13 en la de 30 s). Pulso de 0,5 s.

```js
{ t: 2, d: 2, bg: "dark", flash: true, replace: true,          // plano de 2 s, fondo negro, flash al entrar
  cam: { from: { rotationZ: -4, scale: 1 }, to: { rotationZ: 3, scale: 1.12 } },  // deriva de cámara
  lines: [
    { text: "Motocross", size: 104, enter: "zoom", at: 0 },
    { text: "BMX", size: 168, enter: "slam", color: ROJO, at: 0.5 },
  ] }
```

- `bg`: `light` (gris claro radial, texto negro con extrusión) o `dark` (negro con luz roja profunda muy baja).
- `enter`: `swingR`, `swingL`, `slam` (golpe + sacudida de cámara), `flip`, `rise`, `drop`, `zoom`.
- Por línea: `box` (bloque sólido, texto blanco sobre rojo), `split` (letra por letra), `chroma` (separación RGB que se cierra), `color`, `size`, `at` (segundos dentro del plano). `glow` existe en el motor pero **no se usa**: `kb/10-anti-look-ia.md` descarta el neón.
- `replace: true` = cada línea nueva apaga la anterior (lista a un golpe cada una).
- Ancho útil: ~900 px. Una línea en mayúsculas ocupa ≈ 0,72 × tamaño × número de letras; si pasa de 900 px, baja el tamaño o parte la línea.

## Reglas de estilo que funcionaron

- Mayúsculas, peso 900, interletrado −0,035 em, máx. 2 líneas por plano y ≤ 3 palabras por línea.
- Alternar claro/oscuro solo en los drops; el resto del acto en oscuro.
- Una entrada por golpe; nunca dos líneas en el mismo golpe.
- Palabras clave en rojo `#e0202f` (solo texto de 32 px o más sobre negro); el resto en blanco o negro.

## Gotchas

- En Git Bash pasar a `build.mjs` rutas `C:/...` o relativas, no `/c/...`: el par `ruta:id` lleva dos puntos y MSYS no lo convierte.
- El lint de HyperFrames exige que `window.__timelines[id]` se registre **dentro** del `index.html`: por eso `build.mjs` incrusta `kinetic.js` en vez de enlazarlo.
- `data-composition-id`, `data-duration` y el `id` del timeline deben coincidir (las plantillas usan `__ID__` y `build.mjs` lo reemplaza).
- GSAP y fuentes van locales (`vendor/`, `fonts/`): el render no tiene red.
- Para `textShadow` animado, mismo número de sombras en el inicio y el final o GSAP no interpola.
