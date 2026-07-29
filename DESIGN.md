# Alianza — Design System

Fuente de verdad de la identidad de Alianza. Alineado al **Manual de Marca 2023** (Bigsur Branding) y espejo de los tokens que usa la web de producto. Formato pensado para que un agente (Claude Design) o una persona construyan siempre on-brand: cada token trae su **regla** y su **por qué**.

Alianza es una consultora de crecimiento y performance para el sector salud en el mundo hispanohablante (+17 años, +15 países). La marca combina tres arquetipos y se comunica desde la autoridad tranquila, no desde el grito.

---

## 1. Personalidad y tono

**Mix de arquetipos:** Sabio 40% · Héroe 30% · Creador 30%. El objetivo es diferenciarse y flexibilizar la marca.

- **Sabio** — experto, seguro, guía. "La educación es el camino a la sabiduría."
- **Héroe** — honesto, sincero, valiente. "Donde hay voluntad hay un camino."
- **Creador** — inspirador, atrevido, provocativo. "If you can imagine it, you can create it."

**El tono ES:** profesional, empático, inspirador, transparente.
**El tono NO ES:** frívolo, pasivo, arrogante, genérico.

Reglas de voz: ser claros (no complicar), auténticos (no pretender), proactivos (anticipar dudas), inspirar confianza (no imponer), comunicar valor (no solo datos), dialogar (no dictar).

**La marca ES:** moderna, dinámica, confiada, sincera, corporativa, osada, líder.
**La marca NO ES:** agresiva, deshonesta, pesimista, insegura, conservadora.

---

## 2. Color

Filosofía de aplicación: **la superficie es blanca — el aire es lujo.** El color se reparte con bisturí; nada de bloques enormes saturados (lo estridente se lee barato). El azul manda siempre.

### Marca

| Token | Hex | Rol | Por qué |
|-------|-----|-----|---------|
| `azul` | `#0033B4` | Ancla, ~45–55% | Azul eléctrico tipo azul Francia: confianza, profesionalismo, seguridad. Manda siempre. |
| `azul-deep` | `#002A92` | Hover sobre azul | — |
| `azul-soft` | `#E6EBF8` | Fondo de acento, badges | — |
| `negro` | `#000000` | Titulares, ~5–25% | Elegancia, formalidad, autoridad. |
| `naranja` | `#E55F1C` | CTA, uso quirúrgico ~10% | Energía, entusiasmo, optimismo. Es el color de acción. |
| `naranja-deep` | `#C44E13` | Hover sobre naranja | — |
| `violeta` | `#6719DF` | Acento mínimo ~7% | Creatividad, innovación, visión. Toque, no protagonista. |
| `gris` | `#DBDBDB` | Líneas, bordes ~3–5% | Neutralidad, estructura, equilibrio. |

### Neutrales

`blanco #FFFFFF` (superficie dominante) · `casi-blanco #FAFAFB` (secciones) · `humo #F4F5F7` (superficies elevadas) · `gris-linea #ECECEE` (bordes sutiles) · `gris-texto #6B7280` (texto muted) · `tinta #1A1A1F` (cuerpo).

### Feedback

`exito #128A5E` · `atencion #E55F1C` (= naranja) · `error #C0392B`.

### Reparto de color (Manual de Marca)

En piezas gráficas de 5 colores: **Azul 45% · Violeta 22,5% · Naranja 22,5% · Negro 5% · Gris 5%.** El azul siempre preponderante. (En la web, con blanco dominante, la proporción de color aplicado es aún más contenida: azul ~55, negro ~25, naranja ~10, violeta ~7, gris ~3.)

**Prohibido:** usar colores fuera de esta paleta.

---

## 3. Tipografía

**Mulish** (Natanael Gama) en toda la familia — sans serif, moderna, legible en pantalla. Es la tipografía de marca; el logotipo usa un trazo custom y el tagline va en Mulish mayúsculas. **Nunca** condensar, estirar, cambiar ni recrear la tipografía.

**Pesos:** ExtraLight 200 · Light 300 · Regular 400 · Medium 500 · SemiBold 600 · Bold 700 · ExtraBold 800 · Black 900.

Jerarquía por contraste de peso: **Light/Regular para display grande; Black solo para énfasis puntual.** Roles: display → light (300), heading → bold (700), body → regular (400), emphasis → black (900), overline → semibold (600) en mayúsculas con tracking amplio.

**Escala** (`rem`): 2xs .6875 · xs .75 · sm .875 · base 1 · md 1.125 · lg 1.375 · xl 1.75 · 2xl 2.25 · 3xl 3 · 4xl 4 · 5xl 5.5.

**Interlínea:** tight 1.04 (display) · snug 1.18 (headings) · normal 1.5 (cuerpo) · relaxed 1.65.
**Tracking:** display grande ligeramente negativo (−0.02em); overline +0.08em.

Jerarquía de impresión (Manual): Títulos Mulish Medium 24pt · Bajadas Regular 14pt · Destacados Bold 12pt · Párrafos Regular 9pt · Legales Regular 6pt.

**Prohibido:** cambiar el justificado, justificar todas las líneas, usar contornos ilegibles.

---

## 4. Layout y espaciado

Aire generoso — el espacio en blanco es lujo. Base de 4px, ritmo consistente: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160.

- Gutter de página: `clamp(24px, 6vw, 120px)`
- Aire vertical de sección: `clamp(64px, 9vw, 160px)`
- Medida de lectura: `68ch`
- Contenedor: `1200px` (ancho: `1440px`)

---

## 5. Efectos

Detalle fino, nada dramático.

- **Radios (contenidos):** xs 4 · sm 8 · md 12 · lg 18 · xl 28 · pill 999px. Lo muy redondeado se lee informal.
- **Sombras (bajas, frías sobre azul-negro):** de `0 1px 2px rgba(0,18,64,.05)` a `0 30px 80px rgba(0,18,64,.14)`.
- **Foco accesible:** anillo `0 0 0 3px rgba(0,51,180,.28)`.
- **Movimiento:** `ease-out cubic-bezier(.22,1,.36,1)`, duraciones 120/200/320ms. Microinteracciones sutiles.

---

## 6. Logo

Custom logotype + isotipo (la "A" de Alianza como acrónimo de crecimiento y fluidez). Mantener zona de exclusión; no aplicar sobre texturas/fotos donde se diluya.

**No permitido:** condensar/estirar · cambiar la tipografía o su estilo · outlines, sombras o inclinación · usar colores fuera de la paleta · alterar la composición.

---

## 7. Estilo fotográfico

Conceptos: innovación, confianza, visión, energía, profesionalidad. Alta resolución, filtros sutiles, espacio negativo para texto, diversidad real, autenticidad (no "stock"), interacción humana-tecnológica, luz y sombra con profundidad.

**Evitar:** baja calidad, exceso de filtros, imágenes genéricas/"stock", clichés literales, marcas de agua, composiciones recargadas, conflicto o negatividad, estética no actual.

---

## Uso

- Web / código: importar `tokens/*.css` (o el `styles.css` de la web). Variables tipo `var(--color-azul)`, `var(--font-sans)`.
- Tailwind: `presets: [require('./tailwind/preset')]` → `bg-azul`, `text-negro`, `bg-naranja`.
- Fuente de verdad legible por máquina: `tokens/tokens.json`.
