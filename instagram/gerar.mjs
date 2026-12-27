// Gera as imagens do Instagram em instagram/saida/. Uso: node instagram/gerar.mjs [--video]
// --video refaz também o Reel (cerca de 40 s); sem ele, o Reel que já existe é mantido.
// Precisa do Playwright com Chromium (e do ffmpeg, com --video).
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { posts, stories, destaques, perfil, mensagens, icone } from './pecas.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const raiz = new URL('..', import.meta.url).pathname;
const saida = `${raiz}instagram/saida`;
const ler = (p) => readFileSync(raiz + p);
const logo = (v) => ler(`trIA-identidade-visual/02-logo/svg/trIA-${v}.svg`).toString();
const fonte = (nome, pacote, peso) => ['latin', 'latin-ext'].map((s) =>
  `@font-face{font-family:'${nome}';font-weight:${peso};src:url(data:font/woff2;base64,${ler(`node_modules/@fontsource/${pacote}/files/${pacote}-${s}-${peso}-normal.woff2`).toString('base64')}) format('woff2');${s === 'latin' ? '' : 'unicode-range:U+0100-02FF;'}}`).join('');

const css = `${fonte('Archivo', 'archivo', 800)}${fonte('Atkinson', 'atkinson-hyperlegible', 400)}${fonte('Atkinson', 'atkinson-hyperlegible', 700)}${fonte('Prova', 'source-serif-4', 400)}${fonte('Prova', 'source-serif-4', 600)}
${ler('trIA-identidade-visual/04-cores/cores.css')}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;height:var(--h);position:relative;overflow:hidden;font:400 38px/1.4 Atkinson;--sec:var(--tria-texto-2);--fio:var(--tria-linha);background:var(--tria-papel);color:var(--tria-marinho)}
body.marinho{background:var(--tria-marinho);color:#fff;--sec:#D9DCE3;--fio:#55606A}
.logo{position:absolute;left:88px;top:72px;width:140px}.logo svg{display:block;width:100%}
.tema{position:absolute;right:88px;top:90px;font-size:30px;font-weight:700;color:var(--sec)}
.linha{position:absolute;top:180px;height:6px;background:var(--tria-azul);left:0;right:0}
.linha.ini{left:88px}.linha.fim{right:430px}
main{position:absolute;left:88px;right:88px;top:244px;bottom:88px;display:flex;flex-direction:column}
.capa main,.fim main{justify-content:flex-end}
h1{font:800 104px/1.06 Archivo;letter-spacing:-.02em;text-wrap:balance}.fim h1{font-size:84px}
h2{font:800 62px/1.1 Archivo;letter-spacing:-.015em;margin-bottom:36px;text-wrap:balance}
.sub{font-size:44px;line-height:1.35;margin-top:40px;color:var(--sec);max-width:860px;text-wrap:pretty}
.bloco{background:var(--tria-vermelho);color:#fff;padding:0 .14em .02em;display:inline-block;line-height:1.08}.junto{white-space:nowrap}
.corpo{font-size:40px;margin:0 0 28px}
.lista div{padding:28px 0;border-top:2px solid var(--fio)}.lista{margin-bottom:28px}
dt{font-weight:700;font-size:44px;line-height:1.2}dd{font-size:40px;line-height:1.35;color:var(--sec);margin-top:6px}
.div{border-collapse:collapse;width:100%;font-size:40px;line-height:1.3;table-layout:fixed}
.div th{text-align:left;font-size:44px;padding-bottom:22px}.div td{border-top:2px solid var(--fio);padding:32px 28px 32px 0;vertical-align:top}.div td+td{color:var(--sec)}
.questao{font:400 34px/1.36 Prova}.questao p{margin-bottom:14px}
.tab{width:100%;border-collapse:collapse;margin:14px 0 0;text-align:center}.tab th{font-weight:600}.tab td,.tab th{border:2px solid var(--tria-marinho);padding:8px}
.alts{list-style:none;display:flex;justify-content:space-between;margin-top:36px;font:400 40px/1 Prova}
.alts li{display:flex;align-items:center;gap:14px}.alts b{width:56px;height:56px;border:4px solid var(--tria-marinho);border-radius:50%;display:grid;place-items:center;font:700 28px/1 Atkinson}.alts .certa{background:var(--tria-vermelho);border-color:var(--tria-vermelho);color:#fff}
.graf{margin-top:18px}.graf figcaption{font-size:30px;font-weight:600}.graf>div{display:flex;gap:44px;align-items:flex-end;border-bottom:3px solid;height:196px;margin:0 60px 44px}
.graf span{flex:1;text-align:center;position:relative;display:block}.graf em{font-style:normal;font-size:30px;line-height:1.1;display:block}.graf i{display:block;background:var(--tria-azul)}.graf small{position:absolute;top:100%;left:-20px;right:-20px;font-size:30px;margin-top:6px}
.estado{border-top:2px solid var(--fio);padding:38px 0}.estado h3{display:flex;gap:20px;align-items:center;font-size:50px}.estado svg{width:58px}.estado p{font-size:42px;margin-top:12px}
.verificado h3{color:var(--tria-verificado)}.pendente h3{color:var(--tria-pendente)}.fonte h3{color:var(--tria-fonte)}
.fileira{border-top:2px solid var(--fio);padding:30px 0 34px}.fileira h3{font-size:42px;margin-bottom:22px}.fileira div{display:flex;justify-content:space-between}
.fileira i,.chave i{width:70px;height:70px;border:5px solid var(--tria-marinho);border-radius:50%;display:inline-block}i.ok{background:var(--tria-marinho)}
.chave{font-size:36px;margin-bottom:30px;display:flex;align-items:center;gap:14px}.chave i{width:36px;height:36px;border-width:4px}.chave i+i,.chave i:nth-of-type(2){margin-left:30px}
.num{list-style:none;counter-reset:n var(--n,0)}.num[start="5"]{--n:4}.num li{counter-increment:n;border-top:2px solid var(--fio);padding:34px 0 34px 110px;position:relative;font-size:46px;line-height:1.3}.num li::before{content:counter(n);position:absolute;left:0;top:22px;font:800 72px/1 Archivo;color:var(--tria-azul)}
.logo-g{margin-bottom:auto}.logo-g svg{width:904px;display:block}
.miolo .lista{flex:1;display:flex;flex-direction:column;margin:0}.miolo .lista div{flex:1;max-height:235px;display:flex;flex-direction:column;justify-content:center;padding:14px 0}
.miolo .lista+.corpo{margin:24px 0 0}.miolo .alts{margin-top:30px}.estado{flex:1;max-height:310px;display:flex;flex-direction:column;justify-content:center;padding:0}
.miolo .num{flex:1;display:flex;flex-direction:column}.miolo .num li{flex:1;max-height:255px;display:flex;align-items:center;padding:0 0 0 110px}.miolo .num li::before{top:50%;transform:translateY(-50%)}
.miolo .div{flex:1;max-height:960px}.miolo .div td{vertical-align:middle;padding:0 28px 0 0}
.questao{flex:1;display:flex;flex-direction:column;justify-content:space-between}
.arte{margin-bottom:auto;margin-top:36px}.reel .arte{margin:0 0 70px}
.circ{display:flex;justify-content:space-between}.circ div{text-align:center}.circ b{width:146px;height:146px;border:8px solid;border-radius:50%;display:grid;place-items:center;font:700 72px/1 Atkinson}.circ span{display:block;margin-top:22px;font:400 46px/1 Prova}
.pad div{display:flex;justify-content:space-between;margin-bottom:34px}.pad i{width:72px;height:72px;border:6px solid var(--tria-marinho);border-radius:50%}
.icg svg{width:300px;display:block;margin-left:-24px}
.folha{background:#fff;color:var(--tria-marinho);width:470px;height:440px;padding:44px 44px 0;align-self:flex-end}.folha s{display:block;height:12px;background:var(--tria-linha);margin-bottom:20px}.folha div{display:flex;justify-content:space-between;margin:34px 0 84px}.folha b{width:58px;height:58px;border:4px solid;border-radius:50%;display:grid;place-items:center;font-size:28px}.folha p{border-top:4px solid;padding-top:8px;font-size:28px}
.reel main,.story main{top:300px;bottom:420px}.reel main{justify-content:center}.reel h1{font-size:88px}.reel .logo,.story .logo{top:300px;width:180px}.story main{top:460px}.story h1{font-size:92px}
`;
const pagina = (classe, h, corpo) => `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><style>${css}</style><body class="${classe}" style="--h:${h}px">${corpo}</body></html>`;

const nav = await chromium.launch();
const aba = await nav.newPage();
let falhas = 0;
async function foto(arq, classe, h, corpo) {
  await aba.setViewportSize({ width: 1080, height: h });
  await aba.setContent(pagina(classe, h, corpo));
  await aba.evaluate(() => document.fonts.ready);
  // nada pode passar da área útil
  const sobra = await aba.evaluate(() => {
    const m = document.querySelector('main'); if (!m) return 0;
    const r = m.getBoundingClientRect();
    return Math.max(0, ...[...m.querySelectorAll('*:not(svg *)')].map((e) => { const b = e.getBoundingClientRect(); return Math.max(b.bottom - r.bottom, r.top - b.top, b.right - r.right); }));
  });
  if (sobra > 2) { falhas++; console.error(`passou ${Math.round(sobra)}px: ${arq}`); }
  await aba.screenshot({ path: `${saida}/${arq}` });
  return aba.evaluate(() => (document.querySelector('main')?.innerText ?? '').replace(/\s*\n\s*/g, ' / ').trim());
}

const manifesto = [];
for (const p of posts) {
  mkdirSync(`${saida}/${p.id}`, { recursive: true });
  const alts = [];
  for (const [i, l] of p.laminas.entries()) {
    const reel = l.tipo === 'reel';
    const linha = reel ? '' : `<div class="linha ${i === 0 ? 'ini' : ''} ${i === p.laminas.length - 1 ? 'fim' : ''}"></div>`;
    const arq = `${p.id}/${reel ? 'capa' : i + 1}.png`;
    const texto = await foto(arq, `${l.fundo} ${l.tipo}`, reel ? 1920 : 1350,
      `${l.semTopo ? '' : `<div class="logo">${logo(l.fundo === 'marinho' ? 'principal-negativo' : 'principal-positivo')}</div>`}${reel ? '' : `<div class="tema">${p.tema}</div>`}${l.semTopo ? '' : linha}<main>${l.html.replace('%ROTULOS%', logo('conceitual-com-rotulos'))}</main>`);
    alts.push({ arq, texto });
  }
  const legenda = `${p.legenda}\n\n${p.tags.map((t) => `#${t}`).join(' ')}`;
  if (p.tags.length > 5) { falhas++; console.error(`mais de 5 hashtags: ${p.id}`); }
  writeFileSync(`${saida}/${p.id}/legenda.txt`, legenda + '\n');
  writeFileSync(`${saida}/${p.id}/texto-alternativo.txt`, alts.map((a) => `${a.arq.split('/')[1]}: ${a.texto}`).join('\n\n') + '\n');
  const { laminas, legenda: _, ...resto } = p;
  manifesto.push({ ...resto, legenda, imagens: alts });
}
mkdirSync(`${saida}/stories`, { recursive: true }); mkdirSync(`${saida}/destaques`, { recursive: true });
for (const s of stories) await foto(`stories/${s.id}.png`, 'marinho story', 1920, `<div class="logo">${logo('principal-negativo')}</div><main>${s.html}</main>`);
for (const d of destaques) await foto(`destaques/${d.id}.png`, 'marinho', 1920, `<div style="position:absolute;left:340px;top:760px;width:400px">${icone(d.d)}</div>`);
// moldura do Reel: o vídeo 16:9 entra em y=656
await foto('03-video/moldura.png', 'marinho reel', 1920, `<div class="logo">${logo('principal-negativo')}</div><div style="position:absolute;left:88px;right:88px;top:440px;font:800 60px/1.1 Archivo">130 alunos, ônibus de 40 lugares. Quantos ônibus?</div><div style="position:absolute;left:88px;top:1310px;font-size:40px;color:#D9DCE3">Questão e fontes ilustrativas, simplificadas<br>para este vídeo.</div>`);
await nav.close();
if (perfil.bio.length > 150) { falhas++; console.error(`bio com ${perfil.bio.length} caracteres`); }
writeFileSync(`${saida}/manifesto.json`, JSON.stringify({ perfil, mensagens, posts: manifesto, stories: stories.map(({ html, ...s }) => s), destaques: destaques.map(({ d, ...x }) => x) }, null, 1));
if (process.argv.includes('--video')) execFileSync('ffmpeg', ['-v', 'error', '-y', '-loop', '1', '-framerate', '30', '-i', `${saida}/03-video/moldura.png`, '-i', `${raiz}public/video/tria-comercial.mp4`, '-filter_complex', '[1:v]scale=1080:-2[v];[0:v][v]overlay=0:656:shortest=1,format=yuv420p[o]', '-map', '[o]', '-map', '1:a', '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', `${saida}/03-video/reel.mp4`]);
rmSync(`${saida}/03-video/moldura.png`);
console.log(`bio: ${perfil.bio.length} caracteres · falhas: ${falhas}`);
process.exit(falhas ? 1 : 0);
