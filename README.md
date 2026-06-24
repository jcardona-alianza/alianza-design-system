# Alianza Design System

Fuente única de verdad de la identidad visual de Alianza (colores, tipografía, radios, sombras, espaciado). Cualquier web nueva toma la marca desde acá; si un color cambia, se cambia en un solo lugar.

## Estructura

```
alianza-design-system/
├── tokens/tokens.json     ← FUENTE DE VERDAD. Editar solo acá.
├── css/alianza.css        ← variables CSS + botones de marca listos
├── tailwind/preset.js     ← preset para proyectos con Tailwind
├── build.js               ← regenera el CSS de variables desde el JSON
├── preview.html           ← muestra visual de toda la paleta
└── package.json
```

## Cómo usarlo según el proyecto

**Web en HTML/CSS plano**
```html
<link rel="stylesheet" href="ruta/alianza.css">
```
```css
.hero { background: var(--color-navy); color: var(--color-white); }
.cta  { color: var(--color-accent); }
```

**Proyecto con Tailwind (React, Next, Astro, etc.)**
```js
// tailwind.config.js
module.exports = {
  presets: [require('./alianza-design-system/tailwind/preset')],
  content: ['./src/**/*.{html,js,jsx,ts,tsx}'],
};
```
```html
<button class="bg-accent text-white rounded-md shadow-md">Agendar</button>
```

**Como paquete compartido entre varias webs**
Publicalo en el registro privado de tu org (o instalalo desde el repo de GitHub):
```bash
npm install github:TU_ORG/alianza-design-system
```

## Cargar la tipografía (Mulish)

El sistema define `Mulish` como familia de marca, pero la web tiene que **cargar la fuente**. Agregá esto en el `<head>` (o el equivalente en tu framework):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Mulish:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

En Next.js conviene usar `next/font/google` con `Mulish` para mejor performance.

## Editar la marca

1. Cambiá el valor en `tokens/tokens.json`.
2. Corré `node build.js` para regenerar `css/alianza.vars.css`.
3. Actualizá el preset de Tailwind si agregaste/quitaste colores.
4. Commit + push. Las webs que apuntan al repo heredan el cambio.

## Paleta

| Token            | Hex       | Uso                          |
|------------------|-----------|------------------------------|
| navy             | `#0D1B2A` | Fondos dominantes, sidebar   |
| navy-dark        | `#08111C` | Hover / headers              |
| navy-mid         | `#1B263B` | Superficies elevadas         |
| accent           | `#3A86FF` | CTAs, links, foco            |
| accent-soft      | `#B5D4F4` | Fondos de acento, badges     |
| bg-soft          | `#F4F6FA` | Secciones                    |
| border           | `#E1E5EC` | Bordes sutiles               |
| text / ink       | `#0D1B2A` | Texto principal              |
| text-mute        | `#5A6678` | Texto secundario             |
| success          | `#1D9E75` | Éxito / ganado               |
| warning          | `#F2A623` | Atención                     |
| danger           | `#D85A30` | Error / perdido              |

## Primer push a GitHub

```bash
cd alianza-design-system
git init
git add .
git commit -m "Alianza design system v1.0.0"
git branch -M main
git remote add origin git@github.com:TU_ORG/alianza-design-system.git
git push -u origin main
```
