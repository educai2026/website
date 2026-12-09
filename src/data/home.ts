// Textos da home que são listas. Os textos de seção ficam em src/pages/index.astro.

export const passos = [
  { t: 'Você define', d: 'Habilidade, assunto e nível. As sugestões partem do que você pediu.' },
  { t: 'Você revisa', d: 'Gabarito, resolução e fonte ficam à vista. O que ainda não foi verificado aparece como pendente.' },
  { t: 'Você decide', d: 'Ajusta o texto, escolhe o que entra, monta a prova e imprime. O material é seu.' },
];

// Andamento do projeto. Só o que existe nos repositórios; nada aqui está aberto ao público.
export const andamento: { t: string; estado: string; d: string; mais?: string }[] = [
  {
    t: 'Questões oficiais como referência',
    estado: 'Em conferência',
    d: 'Lemos as provas oficiais do 2º dia do ENEM, de 2017 a 2025, direto do PDF do INEP. Cada questão guarda a prova e a página de onde veio, e o que a leitura não garante vai para uma pessoa conferir.',
    mais: 'De cada questão lemos enunciado, alternativas, figuras e gabarito, com a habilidade da Matriz de Referência e a alternativa errada mais marcada pelos candidatos, segundo os dados públicos do INEP.',
  },
  {
    t: 'Química e Física em funcionamento',
    estado: 'Em piloto',
    d: 'As sugestões já funcionam em Química e Física, com o formato medido em questões reais do ENEM. Cada uma chega com o estado de verificação à vista, e a revisão final é sempre do professor.',
  },
  {
    t: 'Conferência antes de chegar a você',
    estado: 'Em teste interno',
    d: 'Antes de uma sugestão aparecer, conferências automáticas olham as contas e as unidades, se as alternativas não são a mesma frase com uma palavra trocada, se o enunciado não entrega a resposta e se cada afirmação aponta a fonte. O que não passa chega como pendente. Nada disso substitui a sua revisão.',
  },
  {
    t: 'Onde você vai montar o simulado',
    estado: 'Em piloto',
    d: 'A plataforma em que você vai entrar, revisar e guardar seus simulados já está em uso, em piloto fechado, com professores de uma instituição de ensino. O cadastro aberto ainda não existe.',
  },
];

export const compromissos = [
  { t: 'Autonomia', d: 'O professor conduz as escolhas pedagógicas. A trIA fica em segundo plano; o protagonista é o seu material.' },
  { t: 'Rigor', d: 'Conteúdo, gabaritos e resoluções precisam de evidências e verificações. O que já foi feito e o que falta está em “Em que ponto estamos”.' },
  { t: 'Transparência', d: 'Fontes, limitações e pendências aparecem na tela.' },
  { t: 'Acesso', d: 'Leitura fácil, alto contraste e folha em preto para a copiadora, para que mais professores produzam material próprio.' },
];
