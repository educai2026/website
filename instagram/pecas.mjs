// Conteúdo das peças do Instagram. O visual fica em gerar.mjs.
// Texto novo: seguir trIA-identidade-visual/07-docs/06-tom-de-voz.md e não afirmar nada que não esteja no site.
const q = (n) => `<span class="bloco">${n}</span>`;
const alt = (letras, certa) => `<ul class="alts">${letras.map((t, i) => `<li><b class="${i === certa ? 'certa' : ''}">${'ABCDE'[i]}</b><span>${t}</span></li>`).join('')}</ul>`;
const lista = (itens) => `<dl class="lista">${itens.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
const ic = {
  verificado: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  pendente: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.4v.6"/>',
  fonte: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7"/>',
};
export const icone = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">${d}</svg>`;
const estado = (k, t, d) => `<div class="estado ${k}"><h3>${icone(ic[k])}${t}</h3><p>${d}</p></div>`;
const fileira = (nome, padrao) => `<div class="fileira"><h3>${nome}</h3><div>${[...padrao].map((c) => `<i class="${c === '1' ? 'ok' : ''}"></i>`).join('')}</div></div>`;
const barras = [[2, '4'], [8, '6'], [9, '8'], [1, '10']];
const grafico = `<figure class="graf"><figcaption>Notas antes da revisão (número de estudantes)</figcaption><div>${barras.map(([n, p]) => `<span><em>${n}</em><i style="height:${n * 17}px"></i><small>${p} pontos</small></span>`).join('')}</div></figure>`;

// desenhos das capas, feitos com os elementos da marca (círculos do cartão-resposta, folha A4)
const circulos = (vals) => `<div class="arte circ">${vals.map((v, i) => `<div><b>${'ABCDE'[i]}</b><span>${v}</span></div>`).join('')}</div>`;
const padrao = (ls) => `<div class="arte pad">${ls.map((l) => `<div>${[...l].map((c) => `<i class="${c === '1' ? 'ok' : ''}"></i>`).join('')}</div>`).join('')}</div>`;
const grande = (d) => `<div class="arte icg">${icone(d)}</div>`;
const folha = `<div class="arte folha"><s style="width:52%"></s><s></s><s></s><s style="width:80%"></s><div>${[...'ABCDE'].map((l) => `<b>${l}</b>`).join('')}</div><p>Assinatura do professor</p></div>`;
const onibus = `<svg class="arte onibus" viewBox="0 0 904 150" fill="none" stroke="#fff" stroke-width="6">${[0, 1, 2, 3].map((n) => `<g transform="translate(${n * 230 + 3} 3)" ${n === 3 ? 'stroke-dasharray="14 12"' : ''}><rect width="205" height="110" rx="12"/><circle cx="50" cy="118" r="20" fill="#13254A"/><circle cx="155" cy="118" r="20" fill="#13254A"/><path d="M0 60H205"/></g>`).join('')}</svg>`;

// fundo: 'marinho' | 'papel'. Cada lâmina: { fundo, tipo: 'capa' | 'miolo' | 'fim', html }
export const posts = [
  {
    id: '01-apresentacao', data: '2026-12-28', tema: 'A trIA', titulo: 'A prova é sua', formato: 'Carrossel', fixar: true,
    porque: 'Primeira coisa que um professor lê no perfil: quem decide é ele. Fixar no topo.',
    laminas: [
      { fundo: 'marinho', tipo: 'capa', html: `${folha}<h1>A prova é ${q('sua')}.<br>A trIA ajuda você a montar.</h1><p class="sub">Questões e simulados no padrão ENEM, criados com o professor.</p>` },
      { fundo: 'papel', tipo: 'miolo', html: `<h2>Quem faz o quê</h2><table class="div"><tr><th>Você</th><th>A trIA</th></tr><tr><td>Escolhe o que entra na prova</td><td>Sugere questões do que você pediu</td></tr><tr><td>Confere o gabarito antes de usar</td><td>Mostra gabarito, resolução e fonte</td></tr><tr><td>Decide quando está pronta</td><td>Marca como pendente o que falta verificar</td></tr><tr><td>Ajusta o texto, assina e imprime</td><td>Monta a folha A4 em preto</td></tr></table>` },
      { fundo: 'papel', tipo: 'miolo', html: `<h2>Em que ponto estamos</h2>${lista([['Plataforma', 'Em piloto fechado, com professores de uma instituição de ensino.'], ['Química e Física', 'As sugestões já funcionam.'], ['Conferências automáticas', 'Em teste. Não substituem a sua revisão.'], ['Cadastro aberto', 'Ainda não existe. Avisamos quando abrir.']])}` },
      { fundo: 'marinho', tipo: 'fim', html: `<h1>Você ensina Matemática ou Ciências da Natureza?</h1><p class="sub">Conte para a gente onde você dá aula. O WhatsApp está no link da bio.</p>` },
    ],
    legenda: `A prova é sua. Você escolhe a habilidade, revisa cada questão e decide o que entra. A trIA sugere, mostra gabarito, resolução e fonte, e avisa o que ainda falta conferir.

Estamos em piloto fechado, com professores de uma instituição de ensino. O cadastro aberto ainda não existe, e vamos contar cada passo por aqui.

Você dá aula de quê? Responda nos comentários ou chame no WhatsApp, pelo link da bio.`,
    tags: ['professores', 'simuladoenem', 'enem', 'coordenacaopedagogica'],
  },
  {
    id: '02-por-que-tria', data: '2026-12-29', tema: 'A trIA', titulo: 'Por que trIA', formato: 'Carrossel', fixar: true,
    porque: 'Ensina a ler e a falar o nome, e já apresenta a TRI, assunto do dia 19 de janeiro.',
    laminas: [
      { fundo: 'papel', tipo: 'capa', semTopo: true, html: `<div class="logo-g">%ROTULOS%</div><h1>Por que esse nome?</h1><p class="sub">Lê-se “TRÍ-a”.</p>` },
      { fundo: 'papel', tipo: 'miolo', html: `<h2>Duas siglas que dividem o “I”</h2>${lista([['TRI', 'Teoria de Resposta ao Item, o método de nota do ENEM.'], ['IA', 'Inteligência artificial, a serviço de quem ensina.']])}<p class="corpo">O “I” fecha uma e abre a outra.</p>` },
      { fundo: 'marinho', tipo: 'fim', html: `<h1>Também lembra triar: escolher o que entra na prova.</h1><p class="sub">E quem escolhe é você.</p>` },
    ],
    legenda: `trIA se lê “TRÍ-a”. O nome junta TRI, a Teoria de Resposta ao Item, método de nota do ENEM, e IA, a inteligência artificial.

E lembra triar: selecionar o que entra na prova. É o que você já faz toda vez que monta um simulado.

Marque aquele colega que passa o domingo escolhendo questão.`,
    tags: ['professores', 'enem', 'tri', 'educacao'],
  },
  {
    id: '03-video', data: '2027-01-05', tema: 'A trIA', titulo: '3,25 ônibus', formato: 'Reel', reel: true, fixar: true,
    porque: 'Mostra o produto inteiro em 90 segundos com o vídeo que já existe. Reel costuma alcançar quem ainda não segue.',
    laminas: [
      { fundo: 'marinho', tipo: 'reel', html: `${onibus}<h1>130 alunos.<br>40 por ônibus.<br>${q('3,25')} ônibus?</h1><p class="sub">Do pedido à sua aprovação, em 90 segundos.</p>` },
    ],
    legenda: `130 alunos, ônibus de 40 lugares. A conta dá 3,25, mas não existe 0,25 ônibus.

É esse tipo de erro que precisa aparecer antes de a questão chegar à turma. No vídeo, você informa o que quer avaliar, a conta é refeita por código quando dá para conferir, o que não deu para conferir fica avisado, e a aprovação é sua.

A questão foi simplificada para o vídeo e as fontes mostradas são ilustrativas.

Que resposta absurda você já viu num gabarito?`,
    tags: ['professores', 'matematica', 'simuladoenem', 'enem'],
  },
  {
    id: '04-pendente', data: '2027-01-12', tema: 'Por dentro da trIA', titulo: 'Quando falta conferir, está escrito', formato: 'Carrossel',
    porque: 'É a diferença do produto: a dúvida fica à vista. Responde à objeção “e se a IA errar?”.',
    laminas: [
      { fundo: 'marinho', tipo: 'capa', html: `${grande(ic.pendente)}<h1>E se a questão estiver ${q('errada')}?</h1><p class="sub">Pode acontecer. Por isso, o que ainda não foi verificado aparece como pendente.</p>` },
      { fundo: 'papel', tipo: 'miolo', html: `<h2>Três estados, sempre à vista</h2>${estado('verificado', 'Verificado', 'Conteúdo checado: gabarito, fonte ou cálculo.')}${estado('pendente', 'Pendente', 'Precisa da sua revisão antes de ir para a prova.')}${estado('fonte', 'Fonte citada', 'Você vê de onde a informação saiu.')}` },
      { fundo: 'papel', tipo: 'miolo', html: `<h2>O que é olhado antes de chegar a você</h2>${lista([['Contas e unidades', 'Fecham?'], ['Alternativas', 'São a mesma frase com uma palavra trocada?'], ['Enunciado', 'Entrega a resposta?'], ['Afirmações', 'Cada uma aponta a fonte?']])}<p class="corpo">Essas conferências estão em teste e não substituem a sua revisão.</p>` },
      { fundo: 'marinho', tipo: 'fim', html: `<h1>Mudou o texto? A questão volta para pendente.</h1><p class="sub">Até você conferir o gabarito de novo. A palavra final é sua.</p>` },
    ],
    legenda: `Toda ferramenta erra. O problema é errar calada.

Na trIA, cada questão traz um estado: verificado, pendente ou fonte citada. Se você muda o enunciado, ela volta para pendente até o gabarito ser conferido de novo.

As conferências automáticas ainda estão em teste e não substituem a sua revisão.

O que você confere primeiro quando pega uma questão pronta?`,
    tags: ['professores', 'inteligenciaartificial', 'educacao', 'simuladoenem'],
  },
  {
    id: '05-tri', data: '2027-01-19', revisar: true, tema: 'Ofício de fazer prova', titulo: 'Mesmos acertos, notas diferentes', formato: 'Carrossel',
    porque: 'O resultado do ENEM está previsto para 18/01. No dia seguinte, a pergunta chega à sala dos professores.',
    laminas: [
      { fundo: 'papel', tipo: 'capa', html: `${padrao(['1111100000', '0010100111'])}<h1>Mesmo número de acertos, notas ${q('diferentes')}.</h1><p class="sub">Como explicar a TRI do ENEM para a turma.</p>` },
      { fundo: 'papel', tipo: 'miolo', html: `<h2>A TRI olha quais questões foram acertadas, não só quantas</h2><p class="corpo">Cada questão tem três características:</p>${lista([['Dificuldade', 'Quanto conhecimento ela exige.'], ['Discriminação', 'Quanto ela separa quem domina de quem não domina.'], ['Acerto ao acaso', 'A chance de acertar no chute.']])}` },
      { fundo: 'papel', tipo: 'miolo', html: `<h2>Cinco acertos em dez, dois caminhos</h2><p class="corpo">Questões da mais fácil para a mais difícil.</p>${fileira('Acertou as cinco mais fáceis', '1111100000')}${fileira('Errou fáceis e acertou difíceis', '0010100111')}<p class="chave"><i class="ok"></i>acertou <i></i>errou</p><p class="corpo">O primeiro padrão é mais coerente e tende a receber nota maior. Exemplo ilustrativo.</p>` },
      { fundo: 'marinho', tipo: 'fim', html: `<h1>E a trIA calcula a TRI?</h1><p class="sub">Não. O nível de cada questão é uma estimativa. Para calibrar uma questão na TRI, é preciso aplicá-la a muitos alunos.</p>` },
    ],
    legenda: `“Professor, acertei o mesmo que ele. Por que a minha nota é menor?”

A TRI considera quais questões foram acertadas. Acertar as difíceis e errar as fáceis é um padrão pouco coerente, e a nota tende a ficar menor.

E sendo transparentes: a trIA não calcula TRI. O nível que aparece em cada questão é uma estimativa.

Salve para mostrar à turma. A trIA não é afiliada ao INEP.`,
    tags: ['tri', 'enem', 'notadoenem', 'professores', 'educacao'],
  },
  {
    id: '06-questao-probabilidade', data: '2027-01-21', revisar: true, tema: 'Questão da semana', titulo: 'Qual erro leva a 52/81?', formato: 'Carrossel',
    porque: 'O professor recebe algo que pode usar em aula: a questão e o raciocínio por trás de cada erro.',
    laminas: [
      { fundo: 'papel', tipo: 'capa', html: `${circulos(['5/18', '13/36', '52/81', '2/3', '13/18'])}<h1>Qual erro leva o aluno a marcar <span class="junto">${q('52/81')}?</span></h1><p class="sub">Uma questão de probabilidade e o motivo de cada alternativa errada.</p>` },
      { fundo: 'papel', tipo: 'miolo', html: `<div class="questao"><p>Uma ficha da barraca de brindes de uma festa junina dá direito a duas retiradas de uma urna opaca. A tabela da figura mostra as quantidades de bolas por cor e os brindes correspondentes. Em cada retirada, todas as bolas presentes têm a mesma chance de sair. A primeira bola fica fora da urna durante a segunda retirada. A probabilidade de um visitante receber dois tipos diferentes de brinde, expressa como fração irredutível,&nbsp;é</p><table class="tab"><tr><th>Cor da bola</th><th>Quantidade de bolas</th><th>Brinde</th></tr><tr><td>Vermelha</td><td>4</td><td>Caneca</td></tr><tr><td>Azul</td><td>3</td><td>Chaveiro</td></tr><tr><td>Branca</td><td>2</td><td>Ímã</td></tr></table>${alt(['5/18', '13/36', '52/81', '2/3', '13/18'])}</div>` },
      { fundo: 'papel', tipo: 'miolo', html: `<h2>Resposta: 13/18</h2>${lista([['Todos os pares', 'São 9 bolas e a primeira não volta: 9 × 8 = 72 pares ordenados.'], ['Brindes diferentes', '2 × (4 × 3 + 4 × 2 + 3 × 2) = 52 pares.'], ['Probabilidade', '52/72 = 13/18.']])}${alt(['5/18', '13/36', '52/81', '2/3', '13/18'], 4)}` },
      { fundo: 'marinho', tipo: 'miolo', html: `<h2>De onde vem cada erro</h2>${lista([['52/81', 'Devolveu a primeira bola à urna: 1 − 29/81.'], ['5/18', 'Calculou o contrário: brindes iguais, 20/72.'], ['13/36', 'Contou 26 pares sem ordem e dividiu por 72, que tem ordem.'], ['2/3', 'Tratou as três cores como igualmente prováveis.']])}` },
    ],
    legenda: `Quem marca 52/81 fez uma conta que daria certo em outra situação: a de devolver a primeira bola à urna.

Quando cada alternativa errada nasce de um raciocínio, a correção mostra o que retomar com a turma. Arraste para ver o motivo das quatro.

Questão da trIA, de Matemática, nível médio (estimado). Confira a conta antes de usar.

Qual dessas a sua turma marcaria mais?`,
    tags: ['probabilidade', 'professordematematica', 'matematica', 'simuladoenem', 'enem'],
  },
  {
    id: '07-alternativa-errada', data: '2027-01-26', revisar: true, tema: 'Ofício de fazer prova', titulo: 'Alternativa errada boa tem motivo', formato: 'Carrossel',
    porque: 'Conteúdo para salvar e mandar a um colega. Mostra domínio do assunto sem falar do produto.',
    laminas: [
      { fundo: 'marinho', tipo: 'capa', html: `${circulos(['?', '?', '?', '?', '?'])}<h1>Alternativa errada boa tem ${q('motivo')}.</h1><p class="sub">Um teste de um minuto para a sua próxima prova.</p>` },
      { fundo: 'papel', tipo: 'miolo', html: `<h2>Ela nasce de um erro que o aluno cometeria</h2><p class="corpo">Uma piscina cilíndrica tem raio de 5 m e 1 m de profundidade. Qual é o volume, com π = 3?</p>${lista([['75 m³', 'É a resposta: 3 × 5² × 1.'], ['30 m³', 'Usou 2 × π × r no lugar de π × r².'], ['300 m³', 'Usou o diâmetro no lugar do raio.'], ['25 m³', 'Esqueceu de multiplicar por π.']])}` },
      { fundo: 'papel', tipo: 'miolo', html: `<h2>Sinais de alternativa fraca</h2>${lista([['Ninguém marcaria', 'O valor é absurdo e sai de cara.'], ['Só muda uma palavra', 'Vira caça ao detalhe, não ao conceito.'], ['A certa é a mais longa', 'O tamanho entrega a resposta.']])}` },
      { fundo: 'marinho', tipo: 'fim', html: `<h1>Escreva ao lado de cada errada o raciocínio que leva até ela.</h1><p class="sub">Ficou em branco? Troque a alternativa. Salve para a próxima prova.</p>` },
    ],
    legenda: `Se ninguém marcaria, a alternativa não ajuda você a descobrir nada sobre a turma.

O teste é simples: ao lado de cada alternativa errada, escreva o raciocínio que leva até ela. Se ficou em branco, vale trocar.

Salve para quando for montar a próxima prova e mande para quem divide a disciplina com você.`,
    tags: ['professores', 'avaliacao', 'elaboracaodequestoes', 'professordematematica', 'enem'],
  },
  {
    id: '08-questao-media', data: '2027-01-28', revisar: true, tema: 'Questão da semana', titulo: 'Por que alguém marcaria 4,9?', formato: 'Carrossel',
    porque: 'Repete o formato do dia 21 para criar hábito, com um tema que toda turma vê.',
    laminas: [
      { fundo: 'papel', tipo: 'capa', html: `${circulos(['4,9', '6,8', '6,9', '7,0', '8,0'])}<h1>A média era 6,9. Por que alguém marcaria <span class="junto">${q('4,9')}?</span></h1><p class="sub">Uma questão de estatística e o motivo de cada alternativa errada.</p>` },
      { fundo: 'papel', tipo: 'miolo', html: `<div class="questao"><p>Uma professora revisa as notas de uma turma em uma atividade sobre manifestações culturais. O gráfico apresenta a distribuição das notas antes da revisão: cada estudante recebeu uma única nota, e cada barra indica quantos estudantes receberam a pontuação indicada.</p><p>Ao conferir as avaliações, a professora identificou um erro de correção na única atividade que havia recebido 10 pontos. Essa nota foi reduzida em 2 pontos, e as demais permaneceram inalteradas.</p><p>Após essa revisão, a média aritmética das notas da turma, em pontos, passou a ser</p>${grafico}${alt(['4,9', '6,8', '6,9', '7,0', '8,0'])}</div>` },
      { fundo: 'papel', tipo: 'miolo', html: `<h2>Resposta: 6,8</h2>${lista([['Antes', '20 estudantes somam 138 pontos: 138/20 = 6,9.'], ['A correção', 'Tira 2 pontos da soma. Na média, 2/20 = 0,1.'], ['Depois', '6,9 − 0,1 = 6,8.']])}${alt(['4,9', '6,8', '6,9', '7,0', '8,0'], 1)}` },
      { fundo: 'marinho', tipo: 'miolo', html: `<h2>De onde vem cada erro</h2>${lista([['4,9', 'Tirou os 2 pontos direto da média.'], ['6,9', 'Parou na média de antes da revisão.'], ['7,0', 'Respondeu com a mediana.'], ['8,0', 'Respondeu com a moda.']])}` },
    ],
    legenda: `Um único aluno perdeu 2 pontos. Quanto cai a média da turma?

Quem marca 4,9 tira os 2 pontos da média, e não da soma. As outras três erradas também dizem algo: parou no meio, trocou por mediana, trocou por moda.

Questão da trIA, de Matemática, nível médio (estimado). Confira a conta antes de usar.

Média, mediana ou moda: qual confunde mais a sua turma?`,
    tags: ['estatistica', 'professordematematica', 'matematica', 'simuladoenem', 'enem'],
  },
  {
    id: '09-antes-da-copiadora', data: '2027-02-02', tema: 'Ofício de fazer prova', titulo: '7 conferências antes da copiadora', formato: 'Carrossel',
    porque: 'Guardado para a volta às aulas e o planejamento: útil para o professor e para a coordenação. Fecha com o convite ao piloto.',
    laminas: [
      { fundo: 'marinho', tipo: 'capa', html: `${grande('<path d="M7 8V3h10v5M7 17H4V8h16v9h-3"/><path d="M7 14h10v7H7z"/>')}<h1>${q('7')} conferências antes de mandar a prova para a copiadora.</h1><p class="sub">Para salvar e usar na próxima.</p>` },
      { fundo: 'papel', tipo: 'miolo', html: `<h2>Na questão</h2><ol class="num"><li>Refaça cada conta sem olhar o gabarito.</li><li>Só uma alternativa responde ao que foi pedido?</li><li>As unidades batem no texto, na figura e nas alternativas?</li><li>O enunciado entrega a resposta?</li></ol>` },
      { fundo: 'papel', tipo: 'miolo', html: `<h2>Na prova</h2><ol class="num" start="5"><li>Cada alternativa errada vem de um erro possível?</li><li>Dados e figuras têm fonte?</li><li>Dá para ler tudo em preto e branco? Imprima uma folha de teste.</li></ol>` },
      { fundo: 'marinho', tipo: 'fim', html: `<h1>Quer conhecer a trIA na sua escola ou curso?</h1><p class="sub">Estamos em piloto fechado. Conte onde você ensina pelo WhatsApp, no link da bio.</p>` },
    ],
    legenda: `Ninguém quer achar o erro depois de 40 cópias prontas. Sete conferências para fazer antes:

1. Refaça cada conta sem olhar o gabarito.
2. Só uma alternativa responde ao que foi pedido?
3. As unidades batem?
4. O enunciado entrega a resposta?
5. Cada alternativa errada vem de um erro possível?
6. Dados e figuras têm fonte?
7. Dá para ler em preto e branco?

O que você acrescentaria? Coordenação: mande para a equipe antes da primeira prova do ano.`,
    tags: ['professores', 'coordenacaopedagogica', 'jornadapedagogica', 'avaliacao', 'simuladoenem'],
  },
];

export const stories = [
  { id: 'caixinha-tempo', html: `<h1>O que mais toma o seu tempo quando você monta uma prova?</h1>`, uso: 'Colar a figurinha “Perguntas” no espaço vazio. As respostas viram pauta e ajudam o produto.' },
  { id: 'enquete-alternativas', html: `<h1>O que é mais difícil de escrever?</h1><p class="sub">O enunciado ou as alternativas erradas?</p>`, uso: 'Colar a figurinha “Enquete”: Enunciado / Alternativas.' },
  { id: 'convite-piloto', html: `<h1>Ensina Química ou Física?</h1><p class="sub">As sugestões da trIA já funcionam nessas duas. Conte onde você dá aula.</p>`, uso: 'Colar a figurinha “Link” com o endereço do WhatsApp.' },
];

export const destaques = [
  { id: 'como-funciona', nome: 'Como funciona', d: '<path d="M6 3h12v18H6z"/><path d="M9 8h6M9 12h6M9 16h4"/>' },
  { id: 'questoes', nome: 'Questões', d: ic.verificado },
  { id: 'duvidas', nome: 'Dúvidas', d: '<path d="M4 5h16v11H9l-5 4z"/>' },
  { id: 'piloto', nome: 'Piloto', d: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>' },
];

export const perfil = {
  usuario: 'triaedu.tech',
  nome: 'trIA | Simulados padrão ENEM',
  categoria: 'Educação',
  bio: `Questões e simulados no padrão ENEM, criados com o professor.
Matemática e Ciências da Natureza, em piloto.
Fale com a gente:`,
  links: [
    ['Falar no WhatsApp', `https://wa.me/5582987580789?text=${encodeURIComponent('Olá! Vim pelo Instagram da trIA. Dou aula de ')}`],
    ['Conhecer a trIA', 'https://triaedu.com.br'],
  ],
};

// Mensagens para usar no WhatsApp e no direct. Trocar o que está em MAIÚSCULAS.
export const mensagens = [
  ['Para um professor que vocês conhecem', `Oi, NOME! Estamos começando o Instagram da trIA, feito para quem monta a própria prova: @triaedu.tech. Este post é sobre TEMA e lembrei de você. Se puder, me diga com sinceridade: isso ajuda no seu dia a dia? O que faltou?`],
  ['Quando alguém chamar pelo Instagram', `Oi! Que bom que você chamou. A trIA ajuda professores a montar questões e simulados no padrão ENEM. Você escolhe, revisa e decide o que entra.

Estamos em piloto fechado, então ainda não há cadastro aberto. Para eu entender melhor:
1. Qual matéria você ensina, e em que escola ou curso?
2. Como você monta suas provas hoje?
3. O que mais toma o seu tempo?`],
  ['Depois da resposta', `Obrigado por contar! Posso colocar você na lista do piloto? Guardo só seu nome, matéria, escola e este número, para avisar quando houver vaga. Se quiser sair, é só me dizer.

Enquanto isso, dá para testar a demonstração: https://triaedu.com.br/#demo`],
];
