/**
 * Regenera css/alianza.css desde tokens/tokens.json.
 * Correr:  node build.js
 * Asi el JSON es la unica fuente de verdad de los COLORES.
 * (La parte de utilidades/botones del CSS se conserva manual.)
 */
const fs = require('fs');
const path = require('path');

const tokens = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'tokens', 'tokens.json'), 'utf8')
);

const lines = [];
const pushGroup = (group, prefix) => {
  for (const [key, val] of Object.entries(group)) {
    lines.push(`  --color-${prefix}${key}: ${val.value};`);
  }
};

lines.push(':root {');
lines.push('  /* Brand */');
pushGroup(tokens.color.brand, '');
lines.push('  /* Neutral */');
pushGroup(tokens.color.neutral, '');
lines.push('  /* Feedback */');
pushGroup(tokens.color.feedback, '');
lines.push('}');

const header = `/* AUTO-GENERADO desde tokens/tokens.json — no editar a mano */\n`;
const outPath = path.join(__dirname, 'css', 'alianza.vars.css');
fs.writeFileSync(outPath, header + lines.join('\n') + '\n');
console.log('OK -> css/alianza.vars.css');
