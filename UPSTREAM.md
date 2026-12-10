# Origen

Matius Estudio deriva de **Bodega Estudio v0.1**, que a su vez parte de una copia de **Master Motion** (MIT, a nombre
de Alexander Cast; v0.2.1, commit `6505cae278d262fae0830345776b94bb61459613`, 2026-11-17). No es un fork vivo: las
mejoras de Master Motion se traen a mano, revisando que no reintroduzcan rutas o marca de otros proyectos.

Qué se quitó de la copia:
- Blender, After Effects, ComfyUI (`scripts/assets/`), ACE-Step (`scripts/musica/`), Pinterest, datamosh y la voz
  temporal con Kokoro: dependían del servidor de IA Master Tech y no se entregan a Matius.
- Las demos, referentes, voces y marca de El Master IA, y la plantilla `glosario-hibrido`.
- El pipeline de videos de apps (skills `video-director`, `kinetic-type`, `video-assembly` y
  `tutorial-voice-captions`) se quitó de la copia porque dependía de Blender y de la grabación de apps y traía material
  de otro cliente. Después se reincorporó adaptado a Matius, sin Blender, sin demos ni material de terceros y con los
  efectos de sonido de `studio/public/sfx-db` en lugar de los audios originales (ver `skills/` y `CREDITOS.md`).
- Los videos y miniaturas del catálogo (se regeneran con la marca de Matius: `node scripts/catalogo.mjs --miniaturas --videos`).
- El modo de ejecución remota por VPS (`scripts/host.sh`, `ops/` con Docker y la opción `--vps`): en Matius Estudio todo
  corre en el computador de Matius.

Qué cambió:
- Todo corre en el equipo donde está instalado, sin servidor intermedio.
- Whisper corre con faster-whisper en el equipo (`scripts/voz/whisper_local.py`), en CPU si no hay GPU.
- La marca es la de Matius Racing (`studio/src/marca/`).
- Se conservan las mismas plantillas, comandos y presets de Bodega Estudio v0.1.

Para traer un cambio de Master Motion: aplicar a mano archivo por archivo desde un clon de Master Motion (a partir del
commit `6505cae`); después `node scripts/verify.mjs` y `git grep -n -i "servidor-casa\|/srv/data\|el master ia\|effix\|bodega"`
sin resultados (salvo este archivo y `CREDITOS.md`).
