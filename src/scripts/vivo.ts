// Movimento da página: progresso de leitura, revelação ao rolar, frase que se escreve,
// aurora que acompanha o mouse e prévia que inclina. Nada aqui coleta ou envia dados.
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const raiz = document.documentElement;

/* progresso de leitura + deslocamento suave da aurora */
const aura = document.querySelector<HTMLElement>('.aura');
let pendente = false;
function atualizar() {
  pendente = false;
  const max = raiz.scrollHeight - innerHeight;
  raiz.style.setProperty('--p', String(max > 0 ? Math.min(scrollY / max, 1) : 0));
  if (aura && !calmo) aura.style.transform = `translate3d(0, ${scrollY * 0.18}px, 0)`;
}
addEventListener('scroll', () => { if (!pendente) { pendente = true; requestAnimationFrame(atualizar); } }, { passive: true });
atualizar();

/* revelação ao rolar, com atraso escalonado entre irmãos */
if (!calmo && 'IntersectionObserver' in window) {
  raiz.classList.add('js-rev');
  const alvos = document.querySelectorAll<HTMLElement>(
    '.palco-cab, .demo, .guia, .sec h2, .duas-lado p, .passos li, .cta-linha, .compromissos > div, .nome-grid > *, .coluna > *, .faq details, .chamada .wrap > *, .rodape-in > *',
  );
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('entrou'); io.unobserve(e.target); } }),
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  alvos.forEach((el) => {
    const irmaos = [...(el.parentElement?.children ?? [])];
    el.style.setProperty('--atraso', `${Math.min(irmaos.indexOf(el), 5) * 90}ms`);
    el.dataset.rev = '';
    io.observe(el);
  });
}

/* frase que se escreve e se apaga */
const rota = document.querySelector<HTMLElement>('[data-rota]');
if (rota) {
  const frases = (rota.dataset.frases ?? '').split('|').filter(Boolean);
  if (calmo || frases.length === 0) {
    rota.textContent = frases.join(' ');
  } else {
    let f = 0, c = 0, apagando = false;
    const passo = () => {
      const t = frases[f];
      c += apagando ? -1 : 1;
      rota.textContent = t.slice(0, c);
      let espera = apagando ? 28 : 62;
      if (!apagando && c === t.length) { apagando = true; espera = 1500; }
      else if (apagando && c === 0) { apagando = false; f = (f + 1) % frases.length; espera = 350; }
      setTimeout(passo, espera);
    };
    passo();
  }
}

/* aurora e prévia reagem ao mouse (só com mouse de verdade) */
const hero = document.querySelector<HTMLElement>('.hero');
const previa = document.querySelector<HTMLElement>('.previa');
if (hero && !calmo && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    aura?.querySelectorAll<HTMLElement>('i').forEach((b, i) => {
      b.style.translate = `${x * (30 + i * 20)}px ${y * (30 + i * 20)}px`;
    });
    previa?.style.setProperty('--rx', `${x * 8}deg`);
    previa?.style.setProperty('--ry', `${-y * 8}deg`);
  });
  hero.addEventListener('pointerleave', () => { previa?.style.setProperty('--rx', '0deg'); previa?.style.setProperty('--ry', '0deg'); });
}
