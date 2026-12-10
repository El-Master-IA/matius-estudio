---
name: contenido-marca-master
description: >-
  Sistema maestro de contenido para una marca (marca personal, agencia/plataforma B2B o tienda ecommerce, como Matius Racing) — define identidad, voz, posicionamiento, pilares, audiencias, sistema visual y CTAs, y orquesta qué skill especializada usar según el formato. Usa esta skill SIEMPRE que se pida contenido para una marca — reels, carruseles, historias, posts, captions, guiones UGC, ideas, calendarios de contenido, LinkedIn, campañas de engagement o lanzamientos — incluso si solo se dice "hazme contenido para mi cuenta", "necesito un post", "ideas para esta semana" o se menciona el @ de la marca. Es la skill de entrada: consulta aquí la identidad de marca ANTES de ejecutar cualquier skill de formato específico (reels, historias, guiones picantes, visuales).
---

# Contenido de Marca — Master

## En Matius Estudio

- Esta skill es la entrada para cualquier pedido de contenido de Matius Racing: la marca está en `studio/src/marca/marca.json` y las reglas de tono y edición en la skill `estilo-matius`. La ficha de identidad de abajo se llena con lo que Matius entrega; al final hay un perfil de ejemplo de Matius.
- No se inventan precios, promociones, cifras, testimonios ni pilotos: los confirma Matius. Las credenciales se usan tal como Matius las entrega.
- El material de Matius (fotos, videos, chats, listas de clientes) no sale de su computador.
- Flujo con el repo: **ficha de marca (esta skill) → skill de formato (guion, historias, ganchos…) → animar con `master-motion` o `mm-plantillas` → render**. La tabla de orquestación (sección 7) dice qué skill usar según el pedido.

Esta skill es la **fuente de verdad de identidad, voz y estrategia** de una marca. Las skills de formato (reels, historias, guiones, visuales) ejecutan; esta define. Primero se completa la ficha de la marca (sección «Perfil de ejemplo»), luego se aplica el método común.

## 1. Ficha de identidad (completar una vez por marca)

```
Marca: [Tu marca]                 Handle: [@tu_handle]
Tipo: [marca personal | agencia/plataforma B2B | tienda ecommerce]
Quién/qué es: [1-2 líneas]
Credenciales verificables: [años, títulos, logros reales — NUNCA inflar]
Mensaje central / promesa: "[frase]"
Posicionamiento: la intersección de [A] + [B] + [C]
Enemigo narrativo: [el problema, miedo o práctica contra la que luchas]
Historia que respalda la narrativa: [caso propio o de la industria]
```

**Regla de credenciales:** se usan exactamente como están en la ficha. Si alguien pide "10+ años" y son 8, se escribe 8. Títulos que no se tienen no se usan.

## 2. Define la voz de tu marca

Plantilla:

```
Registro: [cercano / profesional / juguetón] — [variante de español: neutro, colombiano, mexicano...]
Muletillas permitidas: [3-5]
Prohibido: [vulgaridad, jerga X, hype de gurú, promesas médicas...]
Actitud: [directa y honesta / aspiracional / técnica]
Vulnerabilidad: [¿se comparten fracasos? ¿en qué proporción?]
Valores/propósito: [fe, familia, sostenibilidad...] → proporción explícita vs implícita (ej. 20-30% explícito / 70-80% implícito)
Ritmo y recursos: [pausado con analogías / rápido con datos / storytelling]
```

Principios comunes que funcionan en LATAM/español:
- **Coloquial pero elegante**: cercano sin ser vulgar.
- **Honestidad radical**: compartir fracasos igual que éxitos; la vulnerabilidad controlada construye confianza.
- **Autoridad suave**: explicar el "por qué" detrás de cada consejo, sin tecnicismos fríos.
- **Valores integrados, no predicados**: si la marca tiene fe/propósito, vive mayormente en metáforas (siembra y cosecha, construcción, propósito mayor), no en sermones.
- **La marca habla como un equipo/persona que sabe del tema, no como un software frío.**

## 3. Pilares de contenido (3-5)

Plantilla: `[N]. [Nombre del pilar] — [qué temas cubre] — [objetivo: alcance / autoridad / conversión / comunidad]`.

Reglas: todo contenido pertenece a un pilar; al menos un pilar humaniza (vida personal/detrás de cámaras); al menos uno es de **opinión/tendencias** (ahí viven el newsjacking y los guiones picantes); uno es el **diferenciador** de posicionamiento actual.

## 4. Audiencias y CTAs

1. Lista las audiencias (1-3). Para cada una: perfil, deseo, dolor, errores que comete, dónde consume contenido.
2. **Regla de audiencia primaria:** antes de crear cualquier pieza, definir a cuál audiencia habla → eso decide tono, CTA y (si hay sistema dual) el color dominante.
3. **Doble CTA** cuando la marca sirve a dos lados (ej. marcas que compran contenido vs creadores que lo producen): definir cuál es el primario y cerrar acorde; en contenido picante/newsjacking se pueden combinar.

Tipos de CTA por objetivo:
- **Conversión**: producto, mentoría, paquetes, demo, tienda.
- **Lead magnets**: comentario con palabra clave → DM automatizado (opcional; requiere una herramienta de automatización conectada, y si no hay, el CTA es el WhatsApp de la marca) o descargable en el sitio → fábrica de lead magnets en `reels-formulas-virales`.
- **Comunidad**: unirse al grupo, marketplace, campaña.
- **Autoridad**: menciones de eventos y carreras (por invitación o canje, nunca patrocinio pagado sin confirmar).

## 5. Sistema visual

- Tokens en `studio/src/marca/marca.json` (fuentes, colores hex, logos) y reglas visuales en la skill `estilo-matius`. Para animar con la marca → `master-motion` / `mm-plantillas`.
- **Sistema dual de color (opcional)**: un color para contenido de comunidad/creadores y otro para contenido de marca/IA/estrategia. Piezas de comunidad general pueden combinar (gradiente del primario profundo + acentos del secundario).
- Cada marca de un mismo ecosistema debe tener su estética propia y no invadir la de otra (ej. si la marca personal es dark luxury, la marca wellness nunca lo es).
- Logos y mascotas nunca generados con IA; si el logo no está consolidado → placeholder.

## 6. Formatos y flujos validados

### Carrusel de Instagram (7 slides)
1. **Ángulo estratégico**: gancho de actualidad o historia (ej. un deportista o marca del momento) → extraer 5 lecciones de negocio/mentalidad mapeadas a datos concretos (tabla lección ↔ dato).
2. **7 slides**: portada gancho → 5 lecciones (1 por slide) → cierre con CTA.
3. **Prompts de imagen** (solo si se usan imágenes generadas; el material real de la marca va primero) con un bloque maestro de consistencia en el color dominante de la marca, según `estilo-matius`.
4. **Caption** lista para publicar con hashtags.
5. **Nota de proyecto** con ángulo, tabla de lecciones, checklist de producción y nota de reciclaje (cada lección puede ser un reel o historia independiente).
6. Ensamblaje final de textos en la herramienta de diseño que use la marca; la programación la hace Matius o su programador de redes (no se publica nada sin su aprobación).

### Guion UGC / reel hablado
- Estructura base: **Hook → Desarrollo → Cierre (CTA)**, con dirección de grabación *movement-first* (caminando, mostrando, haciendo — nunca solo hablando a cámara estática).
- Hooks en primera persona con experiencia propia ("Llevo X años probando...", "Como [profesión], esto es lo que nadie te dice de...").
- La credencial se menciona cuando aporta autoridad al tema, no en cada video.
- Autenticidad sobre producción: debe poder grabarse con celular por una sola persona.
- Entrega: hook A/B/C, texto por escena, dirección de cámara, CTA definido.

### Campañas de engagement (patrón "predicciones / polla deportiva")
1. Post de predicción → comentarios con pronóstico.
2. Historia 9:16 de ganador: gradiente de marca, **tarjeta de comentario** con el username y su predicción (solo con permiso de la persona), trofeo, marcador final. Se puede animar con `mm-plantillas`.
3. Mensaje al ganador en dos variantes: cercana y de marca. El premio lo define y confirma Matius; no se inventan premios ni descuentos.
4. **El premio SIEMPRE conecta con el producto** y lo aprueba la marca por escrito, nunca un premio genérico.
5. Se celebra a la comunidad por su nombre solo con permiso explícito de la persona.

### Contenido de producto / features
Mostrar el producto real (detalle de costuras, tallas, personalización) con material de Matius. Ángulo: el beneficio concreto (ajuste, comodidad, identidad del equipo), no la lista de características.

### Newsjacking
Subirse a tendencias (deporte motor, carreras, plataformas, cultura) siempre aterrizando al tema de la marca. Guiones polémicos → `guiones-picantes-generico`.

### LinkedIn
Posicionamiento experto: tono más profesional, misma honestidad, cero slang denso. Formatos: caso real (con cifras solo si Matius las confirma), lección de fracaso, opinión de industria.

## 7. Orquestación — qué skill ejecutar según el pedido

| Pedido | Skill a usar |
|---|---|
| Qué decir, a quién y en qué formato (parrilla, serie, ángulos) | `estrategia-contenido` |
| Reel de valor, tutorial, reel con lead magnet | `reels-formulas-virales` |
| Historias del día, secuencia de 5, stories de venta | `historias-instagram` |
| Guion sobre noticia/tendencia, contenido polémico | `guiones-picantes-generico` |
| Guion UGC, lote de guiones, variantes de gancho | `guiones-ugc-maestro` |
| Gancho (nivel de conciencia y objetivo) | `ganchos-y-retencion` |
| Lead magnet / entregable prometido en un video | fábrica de lead magnets de `reels-formulas-virales` |
| Carrusel | Flujo de carrusel (arriba) + `estilo-matius` |
| Visual con la marca, tokens, logos | `estilo-matius` y `studio/src/marca/marca.json` |
| Pasar un guion a video animado | `video-director`, `kinetic-type`, `mm-plantillas`, `master-motion` |
| Copy de anuncios y validación de textos de pauta | `ad-creative` |
| Revisar que un texto no suene escrito por IA | `content-humanizer` |
| Investigar un referente antes de crear | `analizar-reel-ugc` (el scraping con Apify es opcional) |

Siempre carga la ficha de identidad de esta skill primero y pásala como contexto al ejecutar la skill de formato.

## 8. Reglas duras (comunes)

1. Credenciales exactas, nunca infladas.
2. Definir audiencia ANTES de crear → determina color, tono y CTA.
3. Formaciones/talleres: define si son pagos o gratuitos y respétalo siempre (recomendado: formación siempre paga, el valor gratis va en el contenido).
4. Declara los temas que la marca enseña y los que **nunca** toca (ej. "nunca: afirmar que un equipo evita lesiones").
5. Sin afirmaciones médicas ni promesas de resultados garantizados de productos.
6. Pensamiento crítico activo: si una idea es floja, el ángulo está quemado o suena a cliché del nicho, decirlo directo y proponer el ángulo que solo esta marca puede dar.
7. Entregables siempre listos para producción: guion con tiempos, textos por slide, caption, hashtags — no conceptos a medias.
8. Si la marca tiene mascota o personaje, siempre consistente (bloque maestro + referencia); si no, no se inventa una.

---

## Perfil de ejemplo: Matius Racing

Punto de partida para llenar la ficha. Lo que está entre corchetes lo confirma Matius; nada se inventa.

- **Identidad**: tienda de ropa y protecciones para motocross, BMX, MTB/trial, ruta y kartismo en Colombia (matiusracing.com). Envíos a todo el país; los conjuntos personalizados (nombre, número, logos) se cotizan por WhatsApp.
- **Mensaje central**: [CONFIRMAR con Matius]. Idea de trabajo: equipo hecho para quien acelera, con la talla y la identidad correctas.
- **Credenciales verificables**: solo las que Matius entregue por escrito (años, pilotos que visten la marca, eventos). Nunca inflar.
- **Voz**: fuerte y enérgica, tuteo colombiano, directa; sin groserías ni promesas de seguridad garantizada.
- **Pilares**: (1) Producto y uso (talla, ajuste, cuidado) · (2) Personalización y conjuntos de equipo · (3) Pista y comunidad (carreras, pilotos, detrás de cámaras, con permiso) · (4) Educación por disciplina · (5) Novedades y envíos (dosificados, sin precios inventados).
- **Audiencias**: pilotos por disciplina (compra y uso), padres y madres de pilotos jóvenes (talla y protección), equipos y escuelas (lotes personalizados).
- **CTAs**: cotizar por WhatsApp (conjuntos personalizados), entrar a la tienda, escribir con la talla y la disciplina para recibir ayuda.
- **Visual**: la de `studio/src/marca/marca.json` (fondo `#0e0e0f`, acento rojo `#e0202f`, Montserrat para titulares, Lato para cuerpo); el logo es el de `studio/public/marca/`, nunca redibujado.
- **Formatos estrella**: reel de un conjunto de motocross (detalle y personalización), tutorial de talla del protector de pecho, historia «personaliza tu conjunto», carrusel «errores al escoger la talla», contenido por disciplina.
- **Reglas extra**: nada de afirmaciones de seguridad o médicas sin respaldo escrito; precios, promociones, plazos y stock siempre verificados con Matius antes de publicar.

Para otra marca, copia esta estructura, reemplaza el contenido por el de la marca y no mezcles datos entre marcas.
