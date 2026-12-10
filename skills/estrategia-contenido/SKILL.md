---
name: estrategia-contenido
description: >-
  Estrategia de contenido para videos y anuncios que venden, para marcas de
  ropa y protecciones deportivas como Matius Racing. Decide en orden público y
  temperatura, ángulo, nivel de conciencia y objetivo, razón concreta de
  compra, estructura, formato (humano a cámara, objeto, musical, micro-doc),
  gancho y cierre, y cómo armar una serie de piezas que no suenen todas igual.
  Usa esta skill cuando pidan una parrilla, una serie, un lote de guiones,
  "qué ángulo usamos", "qué formato le va", "variantes", "A/B", "por qué todos
  suenan igual", "que venda más", "estrategia de contenido", al planear una
  tanda nueva o al revisar una colección de guiones antes de producir. Usa
  ganchos-y-retencion para elegir el gancho y guiones-ugc-maestro para
  escribir cada guion.
---

# Estrategia de contenido — qué decidir antes de escribir, y cómo armar la serie

## En Matius Estudio

- La marca está en `studio/src/marca/marca.json` y las reglas de edición y tono en la skill `estilo-matius`. Matius Racing (matiusracing.com) vende ropa y protecciones para motocross, BMX, MTB/trial, ruta y kartismo en Colombia, envía a todo el país y cotiza los conjuntos personalizados (nombre, número, logos) por WhatsApp. Tono fuerte y enérgico.
- No se inventan precios, promociones, cifras, testimonios ni pilotos: los confirma Matius. Esta skill entrega texto (plan, reparto, guiones por aprobar), nunca datos de la marca.
- El material de Matius (fotos, videos, chats con clientes, listas de contactos) no sale de su computador.
- Flujo con el repo: estrategia (esta skill) → guion (`guiones-ugc-maestro`, `ganchos-y-retencion`) → animar con `master-motion` o `mm-plantillas` → render y `node scripts/verify.mjs`.

Tres capas trabajan juntas; ésta va primero:

| Capa | Skill | Decide |
|---|---|---|
| Estrategia | **estrategia-contenido** | A quién, por qué compra, en qué formato, cómo encaja en la serie |
| Guion | `guiones-ugc-maestro` | El guion completo, con humanización y variantes |
| Gancho | `ganchos-y-retencion` | El gancho según conciencia y objetivo |
| Redes | `reels-formulas-virales`, `historias-instagram`, `contenido-marca-master` | Cómo se publica y se sostiene |

**El objetivo comercial de cada pieza es una acción concreta** (cotizar por WhatsApp, entrar a la tienda, escoger bien la talla), no «dar a conocer la marca». Todo lo de abajo se subordina a eso. Material de apoyo: `references/formatos-y-series.md`.

---

## Las 8 decisiones, en orden

### 1. Público y temperatura
La temperatura decide cuánto hay que explicar antes de vender. Calientes: ya conocen Matius o ya están comparando conjuntos. Tibios: practican la disciplina y buscan protección. Fríos: no conocen la marca.

Públicos típicos de Matius (hipótesis a confirmar con la marca, no datos):
- Pilotos por disciplina (motocross, BMX, MTB/trial, ruta, kartismo).
- Padres o madres de pilotos jóvenes, que compran talla y protección.
- Equipos, escuelas y clubes que piden conjuntos personalizados por lote.

**Quién compra** se decide aquí: el que usa la prenda o el que la paga. Un mismo guion no habla a los dos.

### 2. Ángulo
Un ángulo es **una posibilidad editorial, no un guion**. Elige uno y nómbralo literalmente en el guion: si el ángulo es «la talla del peto», el guion dice «talla». Ejemplos de ángulos: escoger bien la talla del protector de pecho, qué llevar para el primer entrenamiento, personalizar el conjunto con nombre y número, cuidar el equipo después de la carrera. Declara el ángulo y el dolor que resuelve, y exige el dolor en las dos primeras líneas.

### 3. Nivel de conciencia + objetivo
No se elige el gancho; se elige el nivel de conciencia (Schwartz) y el objetivo, y eso decide el gancho. **Un creativo de conversión nunca lleva curiosidad.** Detalle en `ganchos-y-retencion`.

### 4. Razón concreta de compra — la decisión que más cambia los guiones
Cada pieza da **una** razón para actuar, expresada como tarea:

- ✅ «Mide el pecho y la espalda antes de escoger la talla del protector.»
- ✅ «Cuéntanos tu disciplina y tu número, y te cotizamos el conjunto por WhatsApp.»
- ✅ «Revisa qué protecciones llevar a tu primera carrera.»
- ❌ «Con este equipo no te lesionas.» (promete un resultado de seguridad)
- ❌ Enumerar todo lo que vende la tienda.

Se vende **la ayuda para elegir bien y la facilidad para pedir**. Nada de promesas médicas o de seguridad garantizada, y ningún precio, descuento o plazo sin confirmación escrita de Matius.

### 5. Estructura
Ten un catálogo corto de estructuras (problema → causa → acción, antes y después, mito y verdad, demostración paso a paso, historia en tercera persona…). Ninguna secuencia de beats se repite en dos piezas de la misma tanda. La estructura «diagnóstico lineal» se gasta rápido: úsala solo con motivo.

### 6. Formato — **después** del argumento, nunca antes
| Formato | Sirve cuando | Cuidado |
|---|---|---|
| **Humano a cámara** (piloto, vendedor, mecánico) | La razón de compra es una conversación | Sin anécdotas inventadas: «imagina esta situación» o demostración |
| **Objeto que habla** (casco, peto, guantes) | Un punto de vista útil que el cliente no ve | El objeto **observa**; no da discurso corporativo ni cura instantánea. Coherente con el ángulo |
| **Musical** | La repetición ayuda a recordar | Escribir primero en conversación, luego adaptar a canción. Dolor y disciplina en el primer verso |
| **Micro-doc / UGC** | Público frío que desconfía del anuncio | Actuar la micro-situación, no describirla |
| **Producto en movimiento** (motion graphics sobre el producto) | Hay que enseñar detalle, costuras, tallas | Es la salida natural en este repo: plantillas de `mm-plantillas` |

El detalle del formato musical está en `references/formatos-y-series.md`.

### 7. Gancho
Lo dicta el nivel de conciencia. Máx. 14 palabras, 2 gatillos, texto en pantalla ≤ 7 palabras que repite una palabra de la voz. Nombra dolor y disciplina. Ejemplo para Matius: «¿Cómo sabes si el protector de pecho te queda bien?». Banco completo: `ganchos-y-retencion`.

### 8. Cierre — obligatorio en todas, igual en ninguna
El mensaje comercial (envíos nacionales, cotizar por WhatsApp, CTA) va en todas las piezas, **pero su redacción no se repite**. Una serie donde todos cierran con la misma frase se lee como plantilla.

- La información comercial **entra dentro de la historia**, dicha por alguien: una decisión en voz alta, una cuenta regresiva, alguien que da la instrucción.
- **El punto donde entra el cierre se mueve**: al 40 % en una pieza, al 60–70 % en otra.
- El CTA retoma el objeto de la micro-situación («escríbenos con tu talla y tu número»).
- Verbo de acción (cotiza, pide, escríbenos, mide). El personaje **señala hacia abajo**; nunca un botón dibujado dentro del cuadro.
- Sin descuentos, códigos ni plazos de entrega a menos que Matius los entregue por escrito.

---

## Armar una serie (una tanda de varias piezas)

Una serie se lee como **plantilla** si comparte cualquiera de estas cosas. Antes de escribir el lote, reparte:

1. **Estructura** — ninguna secuencia de beats repetida; ninguna estructura en más de ~3 guiones.
2. **Formato** — varía entre humano, objeto, musical y producto en movimiento; en un mismo lote no repitas el par estilo visual + formato.
3. **Cierre** — redacción propia; el CTA entra en un segundo distinto.
4. **Personaje** — coherente con el ángulo, no reciclado de otra disciplina.
5. **Disciplina** — que ninguna disciplina (motocross, BMX, MTB, ruta, karting) acapare toda la tanda sin motivo.

Deja la **tabla de reparto escrita antes del primer guion** (pieza, público, ángulo, estructura, formato, personaje, segundo en que entra el CTA).

Lo único que se repite en toda la serie: los datos verificables que Matius confirme (envíos nacionales, cotización por WhatsApp, disciplinas) y el logo, que es marca en pantalla.

---

## Variantes y pruebas

- Una variante declara de qué pieza viene. Las hermanas no se comparan entre sí (cuentan la misma historia a propósito).
- Para comparar dos piezas, **deja fijos público, oferta y formato** y cambia una sola cosa (gancho, estructura o formato).
- Una micro-situación potente admite varias entradas al mismo momento: eso es lo que se prueba en pruebas A/B de ganchos.
- Se mide con **acciones reales** (cotizaciones por WhatsApp, visitas a la tienda, compras atribuidas y costo por acción), además de retención. **No concluir que una pieza vende mejor porque entretiene más.**
- No elegir la versión con el número más alto por defecto: musical, humano y animado pueden ser adaptaciones válidas del mismo tema.

---

## Costo: la estrategia también cuesta

- Antes de proponer una serie, estima el costo de producirla y fija un tope por pieza con Matius. Si se usan servicios de pago (voz, video con IA), **nada se produce sin el OK explícito de Matius**.
- Los planos extra no cuestan video: la dinámica se compra en el montaje (reencuadres, ritmo), no con más clips. En este repo, las plantillas de `mm-plantillas` y los presets de `master-motion` dan movimiento sin generar material nuevo.
- Musical: la canción necesita duración suficiente para llegar al CTA; el coro repetido hace que algunos modelos corten antes. Versos que avanzan > estribillo.
- Palabras que los modelos de canto no cantan bien (siglas, anglicismos): cambia la palabra. El nombre de la marca se canta al principio o a mitad del verso, nunca al final.
- Esta skill entrega texto: plan, reparto y guiones por aprobar.

---

## Flujo para una tanda nueva

1. Revisa qué estructuras, formatos y cierres ya se usaron en piezas anteriores (carpeta de trabajo o brief del cliente).
2. Por público: temperatura → ángulo → conciencia/objetivo → razón de compra.
3. Tabla de reparto de la tanda (estructura, formato, personaje, segundo en que entra el CTA). Muéstrala a Matius antes de escribir.
4. Cada guion con `guiones-ugc-maestro` y su gancho con `ganchos-y-retencion`.
5. Estimación de costo y verificación de datos: todo lo comercial marcado `[CONFIRMAR con Matius]`.
6. Entrega: documento de la tanda + guiones por aprobar + tabla de verificación (ángulo nombrado, estructura, cierre distinto).
7. Anota lo decidido en el brief de la pieza.

## Para otras marcas o clientes

El método es el mismo; cambian los datos. Reemplaza los públicos por los de la marca, la «razón de compra» por la acción que vende esa marca y las cifras por las verificables de ella. Tono y voz por marca: sección *Voz por marca* de `ganchos-y-retencion`. Adapta siempre al español de Colombia (tuteo) si la herramienta devuelve voseo.
