# Matius Estudio

El estudio de video de **Matius Racing** dentro de Claude Code. Junta el director de motion y las plantillas
de Master Motion con un editor de grabaciones, con la marca de Matius y las reglas aprendidas de su material.

Corre en el computador de Matius donde se instala. El material de Matius no sale de ese equipo.

## Comandos

| Comando | Para qué |
|---|---|
| `/matius-doctor` | Revisa que el equipo tenga todo; dice qué instalar |
| `/mm-catalogo` | Muestra las plantillas y presets |
| `/mm-plantilla` | Hace un video con una plantilla y tu contenido |
| `/master-motion` | Dirige una pieza a medida: brief → guion → voz → storyboard → animática → animación → crítico |
| `/mm-render` | Render y master de una pieza aprobada |
| `/replicar <url>` | Convierte la edición de un Reel o TikTok en plantilla propia |
| `/editar-crudo` | _Próximo (F4):_ edita grabaciones crudas con cortes, subtítulos y marca |
| `/podcast` | _Próximo (F5):_ corte largo y clips verticales del podcast |
| `/video-producto` | _Próximo (F6):_ producto + descripción + referente → video |

## Presets

La tabla la genera `node scripts/catalogo.mjs`; el catálogo visual está en `catalogo/index.html`.

Las miniaturas y los videos de ejemplo del catálogo (`catalogo/miniaturas/` y `catalogo/videos/`) todavía no están
generados con la marca de Matius: la página muestra un recuadro «sin vista previa» donde faltan. Se generan en el
computador con `node scripts/catalogo.mjs --miniaturas --videos` (también acepta ids de plantillas o presets).

<!-- catalogo:presets -->
| Grupo | Presets |
|---|---|
| Tipografía | MaskTitle · CharCascade · WordRotator · MarkerHighlight · ScrambleResolve · StretchRepeater · VariableAxisType · TextOnPath · TextWarp · TextTunnel · MarqueeRows · BlurStack · TypeSandwich |
| Datos | LineDraw · CountUp · MapTrace · BarRace · UnitGrid |
| Retención y captions | LowerThird · KaraokeCaption · WordWindowCaption · PunchIn · SpeedLines · ImpactFrame · ChipCaption · Pill |
| Forma, cámara y 3D | CameraRig · Parallax · DepthCards · LogoSting · BlenderLayer · ShapeMorph · GooeyMerge · IsoScene · CutoutObject |
| Transiciones | SplitReveal · Whip · ZoomThrough · MaskWipe · NoiseBlocks · ClockWipe · LightLeak |
| Texturas y estilos | GlitchHit · LottieLayer · Look · BoilLine · RisoLayer · BayerDither · PaperTear · SliceDisplace · GradientFlow |
| Renders de servidor | DeviceOrbit · ClayRebote · Datamosh |
| Interfaz y producto | Cursor · ScreenFrame · BentoGrid · CardMorph · CardCarousel · BeforeAfter · SplitStack |
| Anotación | Trazo · Circulo · Recuadro · Flecha · Subrayado · Tachado · Callout · Nodo · AnilloPunteado · Llave · DatoCallout · PasoTracker · Lupa |
<!-- /catalogo:presets -->

## Estructura

```
estudio.config.json   modelo de Whisper, render, carpeta de trabajo
scripts/doctor.sh     revisión del entorno
scripts/humo.sh       prueba de render de 5 s
studio/               Remotion: marca de Matius, kit de movimiento, presets, plantillas
kb/                   criterio de motion (anti-look-IA, tiempos, tipografía, sonido…)
skills/               director de motion, plantillas y estilo-matius
agents/               analista-referencias y critico-motion
referentes/matius/    fichas medidas del material de Matius y de la categoría
trabajo/              material del cliente y temporales (fuera de git)
estudio.local.json    ajustes de este computador: carpetas del Escritorio, Whisper (fuera de git)
```

En el computador del equipo, el material y las entregas van en `Escritorio\Matius Estudio\` (01 Crudos … 05 Entregas).

## Instalar

Lo más fácil: pega en Claude Code el prompt de [PROMPT-INSTALACION.md](PROMPT-INSTALACION.md). Clona el estudio,
instala lo que falte, conecta el plugin y hace la prueba de render.

A mano:

```
/plugin marketplace add El-Master-IA/matius-estudio
/plugin install matius-estudio@matius-estudio
```

Antes hay que clonar el estudio y sus programas: paso a paso en [INSTALAR.md](INSTALAR.md).

## Fases

| Fase | Entrega | Estado |
|---|---|---|
| F1 | Esqueleto, ejecución local, doctor | hecha |
| F2 | Marca de Matius en el studio | hecha (las miniaturas y videos de ejemplo del catálogo se regeneran, ver abajo) |
| F3 | Entrenamiento con videos publicados, crudos, referentes y podcast | espera material |
| F4 | `/editar-crudo` | pendiente |
| F5 | `/podcast` | pendiente |
| F6 | `/video-producto` | pendiente |
| F7 | Instalación en el equipo de Matius | pendiente |

Origen y licencias: `UPSTREAM.md` y `CREDITOS.md`.

## Licencia y marca

El código es MIT (ver `LICENSE`). La marca de Matius Racing (logos de `studio/public/marca/`, `studio/src/marca/` y
el nombre) es de Matius Racing y **no** entra en la licencia MIT: no se usa fuera de piezas de Matius.
El material de Matius (crudos, podcast, conversaciones) nunca se sube a este repositorio.
