// Monta a página do plano (grade, calendário, legendas) em <pasta>. Uso: node instagram/pagina.mjs <pasta>
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const raiz = new URL('.', import.meta.url).pathname;
const dest = process.argv[2];
if (!dest) { console.error('Informe a pasta de destino.'); process.exit(1); }
const m = JSON.parse(readFileSync(`${raiz}saida/manifesto.json`));
mkdirSync(dest, { recursive: true });
cpSync(`${raiz}saida`, `${dest}/img`, { recursive: true, filter: (f) => !/\.(txt|json)$/.test(f) });
const e = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const dia = (d) => new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(d));
const capa = (p) => `img/${p.imagens[0].arq}`;
const fixos = m.posts.filter((p) => p.fixar).reverse();
const grade = [...fixos, ...m.posts.filter((p) => !p.fixar).reverse()];
const copiar = (id, t) => `<button type="button" data-copia="${id}">${t}</button>`;
const html = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Instagram da trIA: plano de lançamento</title>
<meta name="claude:search" content="Plano de lançamento do Instagram da trIA (@triaedu.tech): prévia da grade do perfil, calendário de 28 de dezembro a 2 de fevereiro com nove posts, imagens prontas, legendas para copiar, stories, bio e como medir. Página em azul-marinho e branco-papel.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@800&family=Atkinson+Hyperlegible:wght@400;700&display=swap">
<style>
:root{color-scheme:light dark;--bg:light-dark(#FBFAF7,#0d1a35);--ink:light-dark(#13254A,#fff);--sec:light-dark(#55606A,#D9DCE3);--fio:light-dark(#D9DCE3,#35466b);--link:light-dark(#1D4E9E,#b9cdf2)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}html{scroll-padding-top:16px}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.55 'Atkinson Hyperlegible',Arial,sans-serif;overflow-x:clip}
.w{max-width:1160px;margin:auto;padding:0 20px}a{color:var(--link)}
h1,h2{font-family:Archivo,Arial,sans-serif;font-weight:800;line-height:1.08;letter-spacing:-.015em;text-wrap:balance;margin:0}
h1{font-size:clamp(34px,5vw,52px)}h2{font-size:32px;margin-bottom:20px}h3{font-size:22px;line-height:1.25;margin:0}
header{background:#13254A;color:#fff;padding:48px 0}header .w{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,440px);gap:56px;align-items:center}
header p{font-size:19px;color:#D9DCE3;max-width:34em}header a{color:#fff}
.perfil{background:#fff;color:#13254A;padding:18px}.pf{display:flex;gap:16px;align-items:center;margin-bottom:12px}.pf img{width:76px;border-radius:50%}.pf b{display:block}
.perfil .bio{white-space:pre-line;font-size:15px;line-height:1.4;color:#13254A;margin:0 0 14px}
.grade{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px}.grade a{display:block;aspect-ratio:3/4}.grade img{width:100%;height:100%;object-fit:cover;display:block}
section{padding:56px 0;border-bottom:1px solid var(--fio)}
.duas{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 48px}.duas p,.post p{margin:6px 0 0;color:var(--sec);max-width:62ch}
.post{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px 40px;padding:36px 0;border-top:1px solid var(--fio)}
.post .data{font-weight:700;color:var(--link);margin:0 0 4px}
.rolo{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;grid-column:1/-1;padding-bottom:10px}.rolo img,.rolo video{flex:none;width:min(270px,72vw);height:auto;scroll-snap-align:start;border:1px solid var(--fio);display:block}
.leg{white-space:pre-wrap;font:inherit;font-size:16px;margin:0 0 14px;overflow-wrap:anywhere}
button{font:inherit;font-weight:700;line-height:1;min-height:44px;padding:0 18px;border:2px solid var(--ink);background:none;color:var(--ink);cursor:pointer}button:hover{background:var(--ink);color:var(--bg)}:focus-visible{outline:3px solid #1D4E9E;outline-offset:3px}
ul,ol{padding-left:1.2em;margin:0}li{margin:8px 0}
.campo{padding:16px 0;border-top:1px solid var(--fio)}.campo pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;margin:4px 0 12px}
@media(max-width:760px){header .w,.duas,.post{grid-template-columns:minmax(0,1fr)}header .w{gap:32px}section{padding:40px 0}}
</style></head><body>
<header><div class="w"><div><h1>O Instagram da trIA começa com nove posts prontos</h1>
<p>O perfil ganha uma base agora, segue leve nas férias e acelera em 19 de janeiro, com o resultado do ENEM e a volta às aulas. O objetivo é abrir conversa no WhatsApp com quem ensina Matemática e Ciências da Natureza.</p>
<p>A prévia mostra como o perfil fica em 2 de fevereiro. Toque numa capa para ver o post.</p></div>
<div class="perfil"><div class="pf"><img src="perfil.png" alt="Foto de perfil: logo da trIA em fundo marinho"><div><b>${m.perfil.usuario}</b>${e(m.perfil.nome)}</div></div><p class="bio">${e(m.perfil.bio)}</p>
<div class="grade">${grade.map((p) => `<a href="#${p.id}"><img src="${capa(p)}" alt="${e(p.titulo)}"></a>`).join('')}</div></div></div></header>
<main><section><div class="w"><h2>Antes do primeiro post</h2><div class="duas">
<div><h3>Um professor confere quatro posts</h3><p>Os dos dias 19, 21, 26 e 28 de janeiro, marcados no calendário. Peça até o dia 15, para dar tempo de corrigir. As contas foram refeitas ao montar as peças, mas quem aprova é um professor da área.</p></div>
<div><h3>Redirecione o domínio</h3><p>O @ parece um endereço de site, e o triaedu.tech é de vocês. Aponte para triaedu.com.br no painel de quem vendeu o domínio.</p></div>
<div><h3>Ajuste o perfil</h3><p>Primeiro o link do WhatsApp, depois o nome com a grafia trIA e a foto marinho. Os textos estão logo abaixo.</p></div>
<div><h3>Data do resultado do ENEM</h3><p>O post da TRI está no dia 19 porque o resultado está previsto para 18 de janeiro. Confirme no site do INEP e mova o post se a data mudar.</p></div>
</div></div></section>
<section><div class="w"><h2>Perfil</h2>
${[['Nome', m.perfil.nome], ['Bio', m.perfil.bio], ...m.perfil.links.map(([a, b]) => [`Link: ${a}`, b])].map(([t, v], i) => `<div class="campo"><h3>${e(t)}</h3><pre id="pf${i}">${e(v)}</pre>${copiar(`pf${i}`, 'Copiar')}</div>`).join('')}
<p>O link do WhatsApp já abre com “Vim pelo Instagram”. É assim que vocês vão saber quais conversas nasceram aqui.</p>
<h3>Capas dos destaques</h3><div class="rolo" tabindex="0" aria-label="Capas dos destaques">${m.destaques.map((d) => `<img loading="lazy" style="width:130px" src="img/destaques/${d.id}.png" alt="Destaque ${e(d.nome)}">`).join('')}</div><p>Na ordem: ${m.destaques.map((d) => d.nome).join(', ')}.</p></div></section>
<section><div class="w"><h2>Calendário</h2><p>No celular, segure a imagem para salvar no tamanho original. Publique na ordem em que aparecem.</p>
${m.posts.map((p) => `<article class="post" id="${p.id}"><div><p class="data">${dia(p.data)}</p><h3>${e(p.titulo)}</h3><p>${p.formato}, ${e(p.tema)}${p.fixar ? '. Fixar no topo do perfil.' : ''}</p>${p.revisar ? '<p><b>! Pendente:</b> publicar só depois da aprovação de um professor.</p>' : ''}</div><p>${e(p.porque)}</p>
<div class="rolo" tabindex="0" aria-label="Imagens do post ${e(p.titulo)}">${p.imagens.map((i) => `<img loading="lazy" src="img/${i.arq}" alt="${e(i.texto)}">`).join('')}${p.reel ? '<video controls playsinline preload="none" poster="img/03-video/capa.png" src="img/03-video/reel.mp4"></video>' : ''}</div>
<div style="grid-column:1/-1"><pre class="leg" id="l-${p.id}">${e(p.legenda)}</pre>${copiar(`l-${p.id}`, 'Copiar legenda')}</div></article>`).join('')}</div></section>
<section><div class="w"><h2>Como o post chega ao professor</h2><p>Com 60 seguidores, publicar não basta. A cada post, façam estes três passos no mesmo dia.</p><div class="duas">
<div><h3>1. Enviem a quem já conhecem</h3><p>Mandem o post, um a um, a professores conhecidos e peçam opinião sincera. Mensagem pessoal, nunca lista de transmissão para quem não pediu.</p></div>
<div><h3>2. Convidem um professor para assinar junto</h3><p>Quem revisar uma questão pode ser convidado como colaborador do post, se quiser aparecer. O post sai também no perfil dele.</p></div>
<div><h3>3. Conversem onde o professor está</h3><p>Comentem com conteúdo em perfis de professores, escolas e cursos da região. Sem propaganda no comentário.</p></div>
<div><h3>Impulsionar, por enquanto não</h3><p>Primeiro descubram qual post gera conversa. Depois, se fizer sentido, coloquem dinheiro só nele.</p></div></div>
<h3 style="margin:36px 0 12px">Mensagens prontas</h3>${m.mensagens.map(([t, v], i) => `<div class="campo"><h3>${e(t)}</h3><pre id="ms${i}">${e(v)}</pre>${copiar(`ms${i}`, 'Copiar')}</div>`).join('')}</div></section>
<section><div class="w"><h2>Stories</h2><p>O espaço vazio é para a figurinha. As respostas viram pauta e mostram ao produto o que dói.</p><div class="rolo" tabindex="0" aria-label="Stories">${m.stories.map((s) => `<img loading="lazy" src="img/stories/${s.id}.png" alt="Story: ${e(s.uso)}">`).join('')}</div><ol>${m.stories.map((s) => `<li>${e(s.uso)}</li>`).join('')}</ol></div></section>
<section><div class="w"><h2>De fevereiro em diante</h2><div class="duas">
<div><h3>Terça: questão da semana</h3><p>A questão, a resposta e o motivo de cada erro. Próximas, já no site: lucro da oficina, volume das piscinas, redução de 8% para 6%, sensor e plataforma.</p></div>
<div><h3>Quinta: ofício ou bastidor</h3><p>Dois de ofício para cada um sobre a trIA. Próximos: como escrever o comando, quando a figura atrapalha, de onde vêm as questões de referência.</p></div>
<div><h3>Toda sexta, anotem</h3><p>Conversas que começaram com “Vim pelo Instagram”, quantas são de professor ou coordenação, salvamentos e envios por post, visitas ao perfil.</p></div>
<div><h3>Em 12 de fevereiro, decidam</h3><p>Repetir a linha que trouxe mais conversas, salvamentos e envios. Trocar a mais fraca. Meta numérica só depois desse primeiro ciclo, com dado de vocês.</p></div>
</div></div></section>
<section><div class="w"><h2>O que não publicar</h2><ul><li>Depoimento, número de usuários, preço ou nome de escola e de pessoa sem autorização.</li><li>Promessa de nota ou de tempo economizado.</li><li>Que Matemática e Biologia já têm sugestões: hoje são Química e Física.</li><li>“Questão do ENEM” para questão nossa. É “padrão ENEM”, e a trIA não é afiliada ao INEP.</li><li>Dica de estudo para aluno. O perfil fala com quem ensina.</li></ul></div></section></main>
<script>{document.addEventListener('click',async(ev)=>{const b=ev.target.closest('[data-copia]');if(!b)return;const alvo=document.getElementById(b.dataset.copia),t=b.textContent;try{await navigator.clipboard.writeText(alvo.textContent);b.textContent='Copiado'}catch{getSelection().selectAllChildren(alvo);b.textContent='Selecionado, copie'}setTimeout(()=>{b.textContent=t},1800)})}</script>
</body></html>`;
writeFileSync(`${dest}/index.html`, html);
cpSync(`${raiz}../trIA-identidade-visual/06-aplicacoes/instagram-foto-de-perfil-1080.png`, `${dest}/perfil.png`);
