// Gera src/styles/katex.css a partir do CSS do KaTeX: só woff2 e font-display: swap.
// As fórmulas são renderizadas no build; woff e ttf eram fallback para navegadores antigos
// e dobravam o peso do dist. Rode `npm run katex:css` ao atualizar o KaTeX.
import { readFileSync, writeFileSync } from 'node:fs';

const origem = new URL('../node_modules/katex/dist/katex.min.css', import.meta.url);
const destino = new URL('../src/styles/katex.css', import.meta.url);

const css = readFileSync(origem, 'utf8')
  .replace(/,url\([^)]*\.woff\) format\("woff"\)/g, '')
  .replace(/,url\([^)]*\.ttf\) format\("truetype"\)/g, '')
  .replace(/url\(fonts\//g, 'url(../../node_modules/katex/dist/fonts/')
  .replace(/font-display:block/g, 'font-display:swap');

writeFileSync(destino, `/* Gerado por scripts/katex-css.mjs. Não edite à mão. */\n${css}`);
console.log('src/styles/katex.css gerado,', css.length, 'bytes');
