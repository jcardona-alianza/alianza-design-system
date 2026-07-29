# Alianza Design System

Identidad de Alianza como sistema portable. Alineado al **Manual de Marca 2023** (Bigsur Branding) y espejo de los tokens que usa la web de producto (`prototipo-web-alianza/_ds`). Una sola fuente de verdad para cualquier web nueva.

## Estructura

```
alianza-design-system/
├── DESIGN.md              ← fuente de verdad (marca + tokens + por qué). Para Claude Design y humanos.
├── tokens/
│   ├── tokens.json        ← tokens legibles por máquina
│   ├── colors.css         ← variables CSS de color (espejo de la web)
│   ├── typography.css     ← familia, pesos, escala, interlínea, tracking
│   ├── fonts.css          ← Mulish (Google Fonts; ver nota de self-host)
│   ├── spacing.css        ← escala de 4px, gutters, contenedores
│   ├── effects.css        ← radios, sombras, foco, transiciones
│   └── base.css           ← reset mínimo + defaults de marca
├── tailwind/preset.js     ← preset de Tailwind
├── preview.html           ← muestra visual de la paleta
└── package.json
```

## Paleta (oficial)

Azul `#0033B4` (ancla) · Violeta `#6719DF` · Naranja `#E55F1C` (CTA) · Negro `#000000` · Gris `#DBDBDB`. Superficie blanca dominante; color aplicado con bisturí. Tipografía **Mulish** (200–900).

## Uso

**HTML/CSS plano** — importá los tokens (en este orden) y usá las variables:
```html
<link rel="stylesheet" href="tokens/fonts.css">
<link rel="stylesheet" href="tokens/colors.css">
<link rel="stylesheet" href="tokens/typography.css">
<link rel="stylesheet" href="tokens/spacing.css">
<link rel="stylesheet" href="tokens/effects.css">
<link rel="stylesheet" href="tokens/base.css">
```
```css
.hero { background: var(--surface-brand); color: var(--text-on-brand); }
.cta  { background: var(--action-primary); }   /* naranja */
```

**Tailwind**
```js
// tailwind.config.js
module.exports = {
  presets: [require('./alianza-design-system/tailwind/preset')],
  content: ['./src/**/*.{html,js,jsx,ts,tsx}'],
};
```

**Claude Design** — importá el repo (Import → From GitHub) o subí el `DESIGN.md`. Con eso construye on-brand y autocorrige contra el sistema.

## Tipografía: Google Fonts vs self-host

`tokens/fonts.css` trae Mulish desde Google Fonts (portable, funciona en cualquier lado). La web self-hostea los `.ttf` en `assets/fonts/`. Si querés replicar eso exactamente, reemplazá el `@import` de `fonts.css` por los `@font-face` apuntando a tus archivos.

## Nota de alineación

La v1 de este repo usaba por error la paleta de la interfaz del CRM (navy + azul suave). La v2 corrige a la paleta **oficial** del manual y a los tokens reales de la web.
