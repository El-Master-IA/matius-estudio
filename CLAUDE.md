# Matius Estudio

Estudio de video de **Matius Racing** (matiusracing.com: ropa y protecciones para motocross, BMX, MTB/trial, ruta y
kartismo; tienda en Colombia con envíos nacionales) para Claude Code. Lo construye IA Master Tech y se entrega para que
el equipo de Matius lo use en su propio Claude. Parte de Master Motion (`UPSTREAM.md`).

- **Dónde corre:** todo en el computador de Matius donde está instalado (renders, Whisper, mediciones, lotes de
  imágenes). **Nunca** se manda material de Matius a otros servidores, incluidos los de IA Master Tech.
- **Datos personales:** crudos, podcast, referentes descargados y renders van en `trabajo/` o
  `studio/public/clientes/`, que están fuera de git. No se suben a repos ni a servicios externos sin permiso de Matius.
- **Marca:** `studio/src/marca/` (tomada de matiusracing.com; no hay manual entregado, ver `tokens-matius.json`). No se
  cambia, no se recolorea el logo y no se generan logos con IA. Reglas de edición de Matius: skill `estilo-matius`.
- Toda pieza a medida pasa por la skill `master-motion` (brief → guion → voz → estilo → storyboard → animática →
  animación → crítico → entrega). Para algo que cabe en una plantilla: skill `mm-plantillas`.
- Antes de animar, `kb/10-anti-look-ia.md`. Antes de entregar, `node scripts/verify.mjs` en verde.
- Primer paso en un equipo nuevo: `/matius-doctor` (o `bash scripts/doctor.sh`) y `bash scripts/humo.sh`.
- No se inventan precios, promociones, cifras ni testimonios: los confirma Matius.
- Remotion exige Company License para empresas de más de 3 personas: Matius debe tenerla (`CREDITOS.md`).
- Contenido antes de animar: `estrategia-contenido` (qué decir), `guiones-ugc-maestro` (guion), `ganchos-y-retencion` (gancho), `video-director` (storyboard de pantalla), `ad-creative` y `content-humanizer` (copy); lista completa en el README.
