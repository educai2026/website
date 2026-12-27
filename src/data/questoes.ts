// Questões da trIA: as dos simulados Curado e Phil, na ordem da curadoria, e a de Biologia, elaborada pela equipe.
export type Nivel = 'facil' | 'medio' | 'dificil';
export type Area = 'mat' | 'cn';

type BlocoQuestao =
  | { tipo: 'texto'; texto: string }
  | { tipo: 'tabela'; cabecalho: string[]; linhas: string[][] }
  | { tipo: 'figura'; arquivo: string; descricao: string; largura: number; altura: number; legenda?: string };

export interface Questao {
  id: string;
  area: Area;
  disciplina: string;
  assunto: string;
  nivel: Nivel;
  origem: string;
  blocos: BlocoQuestao[];
  alternativas: string[];
  gabarito: number;
  resolucao: string[];
  distratores: Record<string, string>;
  nota?: string; // procedência mostrada ao professor, abaixo da resolução
}

export const AREAS: Record<Area, string> = {
  mat: 'Matemática',
  cn: 'Ciências da Natureza',
};

export const NIVEIS: Record<Nivel, string> = {
  facil: 'Fácil',
  medio: 'Médio',
  dificil: 'Difícil',
};

export const LETRAS = ['A', 'B', 'C', 'D', 'E'];

export const questoes: Questao[] = [
  {
    "id": "curado-17",
    "area": "mat",
    "disciplina": "Matemática",
    "assunto": "Geometria espacial",
    "nivel": "medio",
    "origem": "Simulado trIA Curado · questão 17",
    "blocos": [
      {
        "tipo": "texto",
        "texto": "A compra de água para o primeiro enchimento da piscina de um hotel está limitada a 60 m³. O hotel escolherá, entre os cinco modelos da figura, aquele que comporta o maior volume de água sem ultrapassar esse limite. As piscinas têm formato de cilindro circular reto, e as medidas internas indicadas correspondem ao raio da base e à profundidade de enchimento. Todas serão avaliadas com a água atingindo essa profundidade. Use 3 como aproximação para π. O número do modelo que atende ao critério de compra é"
      },
      {
        "tipo": "figura",
        "arquivo": "curado-17.webp",
        "descricao": "Cinco piscinas cilíndricas. Modelo 1: raio 5 m, profundidade 1 m. Modelo 2: raio 2 m, profundidade 1,8 m. Modelo 3: raio 3 m, profundidade 2,1 m. Modelo 4: raio 4 m, profundidade 1,2 m. Modelo 5: raio 3,5 m, profundidade 1,6 m.",
        "largura": 661,
        "altura": 574
      }
    ],
    "alternativas": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "resolucao": [
      "Calcular as capacidades: cada piscina é um cilindro, com volume V = π x r² x h. Os raios e as profundidades da figura estão em m, portanto os volumes ficam em m³. Usando π = 3: modelo 1, V₁ = 3 x 5² x 1 = 75 m³; modelo 2, V₂ = 3 x 2² x 1,8 = 21,6 m³; modelo 3, V₃ = 3 x 3² x 2,1 = 56,7 m³; modelo 4, V₄ = 3 x 4² x 1,2 = 57,6 m³; modelo 5, V₅ = 3 x 3,5² x 1,6 = 3 x 12,25 x 1,6 = 58,8 m³.",
      "Aplicar o critério de compra: o modelo 1 exige 75 m³ e ultrapassa os 60 m³ disponíveis. Entre os demais, a maior capacidade é 58,8 m³, do modelo 5. Portanto, a escolha é o número 5."
    ],
    "distratores": {
      "A": "Maximizar a capacidade sem verificar a restrição: Escolhe o modelo 1 por apresentar a maior capacidade, 75 m³, mas ignora que o enchimento ultrapassa o limite de compra de 60 m³.",
      "B": "Inverter o objetivo da compra: Escolhe o modelo 2, de menor capacidade, 21,6 m³, para comprar menos água, embora o comando peça a maior capacidade que respeite o limite.",
      "C": "Comparar apenas a profundidade: Escolhe o modelo 3 por ter a maior profundidade, 2,1 m, desconsiderando que a capacidade também depende da área da base.",
      "D": "Arredondar uma medida antes de calcular: Arredonda indevidamente o raio de 3,5 m do modelo 5 para 4 m, obtendo 3 x 4² x 1,6 = 76,8 m³ e excluindo esse modelo. Entre os restantes que respeitam o limite, escolhe o modelo 4, com 57,6 m³."
    },
    "gabarito": 4
  },
  {
    "id": "biologia-01",
    "area": "cn",
    "disciplina": "Biologia",
    "assunto": "Evolução e resistência a antibióticos",
    "nivel": "medio",
    "origem": "Elaborada pela equipe da trIA a partir de Baym et al., Science, 2016",
    "blocos": [
      {
        "tipo": "texto",
        "texto": "Para observar a evolução acontecendo, cientistas construíram uma placa de cultivo com 1,2 metro de comprimento, dividida em faixas com concentrações crescentes de um antibiótico, das bordas para o centro. Bactérias Escherichia coli, capazes de se locomover, foram colocadas nas faixas sem antibiótico, nas duas extremidades. A figura representa a placa em dois momentos; as regiões claras são as ocupadas por bactérias."
      },
      {
        "tipo": "figura",
        "arquivo": "biologia-01.webp",
        "descricao": "Placa retangular com nove faixas. Concentrações da esquerda para a direita, em múltiplos da dose que impede o crescimento da linhagem original: 0, 3, 30, 300, 3000, 300, 30, 3 e 0. No dia 4, as bactérias ocupam as faixas 0 e avançam em leques, a partir de poucos pontos, sobre as faixas 3. No dia 12, novos leques nascem em cada fronteira e as bactérias chegam à faixa central, de 3000.",
        "largura": 1300,
        "altura": 1039,
        "legenda": "Representação esquemática da placa em dois momentos."
      },
      {
        "tipo": "texto",
        "texto": "Em outra montagem, na qual as bactérias passavam diretamente da faixa sem antibiótico para uma faixa com a concentração 3 000, nenhuma linhagem conseguiu avançar."
      },
      {
        "tipo": "texto",
        "texto": "A diferença entre os resultados das duas montagens ocorre porque, na placa representada, as faixas intermediárias"
      }
    ],
    "alternativas": [
      "induziram, com pequenas doses, exatamente as mutações necessárias para resistir às doses maiores.",
      "permitiram que cada bactéria se habituasse ao antibiótico e transmitisse essa tolerância às descendentes.",
      "possibilitaram que mutantes pouco resistentes se multiplicassem e acumulassem novas mutações.",
      "reduziram a ação do antibiótico, o que permitiu às bactérias originais alcançar o centro da placa.",
      "deram às raras bactérias já resistentes à dose máxima o tempo necessário para chegar ao centro."
    ],
    "resolucao": [
      "Na primeira fronteira, só avançam as poucas bactérias que, por mutação ao acaso, já toleram a dose seguinte: por isso cada avanço começa em um ponto e se abre em leque.",
      "Essas mutantes se multiplicam muito, e entre as suas numerosas descendentes aumenta a chance de surgir uma nova mutação, somada à anterior. Repetindo-se o processo, a seleção acumula resistência até a faixa central.",
      "No salto direto de 0 para 3 000, nenhuma bactéria reunia de uma vez as mutações necessárias."
    ],
    "distratores": {
      "A": "Supõe que o antibiótico dirige a mutação. A mutação ocorre ao acaso; o antibiótico seleciona.",
      "B": "Raciocínio lamarckista: a tolerância adquirida pelo uso seria herdada.",
      "D": "Ignora que os avanços partem de poucos pontos, sinal de que só algumas variantes passam.",
      "E": "Aplica de memória a ideia de resistência preexistente; a montagem sem faixas intermediárias mostra que não havia bactérias resistentes à dose máxima."
    },
    "nota": "Elaborada pela equipe da trIA, fora do sistema de sugestões, a partir de Baym, M. et al. Science, v. 353, p. 1147, 2016. Dados conferidos no artigo; figura esquemática desenhada por código. As sugestões da trIA ainda não cobrem Biologia.",
    "gabarito": 2
  },
  {
    "id": "curado-13",
    "area": "mat",
    "disciplina": "Matemática",
    "assunto": "Probabilidade",
    "nivel": "medio",
    "origem": "Simulado trIA Curado · questão 13",
    "blocos": [
      {
        "tipo": "texto",
        "texto": "Uma ficha da barraca de brindes de uma festa junina dá direito a duas retiradas de uma urna opaca. A tabela da figura mostra as quantidades de bolas por cor e os brindes correspondentes. Em cada retirada, todas as bolas presentes têm a mesma chance de sair. A primeira bola fica fora da urna durante a segunda retirada. A probabilidade de um visitante receber dois tipos diferentes de brinde, expressa como fração irredutível, é"
      },
      {
        "tipo": "figura",
        "arquivo": "curado-13.webp",
        "descricao": "Tabela de brindes por cor da bola: 4 vermelhas, caneca; 3 azuis, chaveiro; 2 brancas, ímã.",
        "largura": 669,
        "altura": 230
      }
    ],
    "alternativas": [
      "5/18",
      "13/36",
      "52/81",
      "2/3",
      "13/18"
    ],
    "resolucao": [
      "Modelar e contar os resultados: a tabela informa 4 bolas vermelhas, 3 azuis e 2 brancas, totalizando 9 bolas. Como a primeira fica fora da urna, existem 9 x 8 = 72 pares ordenados de bolas individuais, todos equiprováveis. Para receber brindes diferentes, as cores devem ser diferentes. As combinações de cores são vermelha e azul, vermelha e branca, ou azul e branca. Considerando as duas ordens de retirada, há 2 x (4 x 3 + 4 x 2 + 3 x 2) = 2 x 26 = 52 resultados favoráveis.",
      "Calcular a probabilidade: a razão entre resultados favoráveis e possíveis é 52/72 = 13/18. Essa fração é irredutível e representa a probabilidade de receber dois tipos diferentes de brinde."
    ],
    "distratores": {
      "A": "Calcular o evento complementar: Conta as retiradas de bolas da mesma cor: 4 x 3 + 3 x 2 + 2 x 1 = 20 pares ordenados. Obtém 20/72 = 5/18, que corresponde a receber brindes iguais, não diferentes.",
      "B": "Misturar contagem sem ordem com espaço amostral ordenado: Conta apenas 4 x 3 + 4 x 2 + 3 x 2 = 26 pares favoráveis, sem considerar as ordens inversas, mas divide pelos 72 pares ordenados possíveis. Assim, chega a 26/72 = 13/36.",
      "C": "Tratar retiradas dependentes como independentes: Mantém as proporções iniciais na segunda retirada e calcula 1 - [(4/9)² + (3/9)² + (2/9)²] = 1 - 29/81 = 52/81. Essa conta corresponderia a devolver a primeira bola à urna.",
      "D": "Supor equiprobabilidade entre cores: Trata cada uma das três cores como igualmente provável e conclui que, depois da primeira retirada, duas das três cores dariam outro brinde, obtendo 2/3. As quantidades de bolas por cor são diferentes."
    },
    "gabarito": 4
  },
  {
    "id": "curado-20",
    "area": "mat",
    "disciplina": "Matemática",
    "assunto": "Raciocínio proporcional",
    "nivel": "medio",
    "origem": "Simulado trIA Curado · questão 20",
    "blocos": [
      {
        "tipo": "texto",
        "texto": "Uma auditoria de qualidade compara o desempenho de duas linhas de produção de uma fábrica. A figura mostra os registros do total de peças produzidas e das peças rejeitadas em cada linha durante o mesmo turno. Tomando a taxa de rejeição da linha A como referência, qual é a redução relativa dessa taxa na linha B, em %?"
      },
      {
        "tipo": "figura",
        "arquivo": "curado-20.webp",
        "descricao": "Linha A: 1.000 peças produzidas e 80 rejeitadas. Linha B: 500 peças produzidas e 30 rejeitadas.",
        "largura": 1300,
        "altura": 1300
      }
    ],
    "alternativas": [
      "2%",
      "6%",
      "25%",
      "62,5%",
      "75%"
    ],
    "resolucao": [
      "Colocar as rejeições na mesma referência: na linha A, 80 peças rejeitadas entre 1.000 peças produzidas correspondem a 80 / 1.000 x 100% = 8%. Na linha B, 30 peças rejeitadas entre 500 peças produzidas correspondem a 30 / 500 x 100% = 6%. Os totais produzidos são as bases de cada taxa.",
      "Comparar as taxas usando a linha A como referência: a taxa da linha B corresponde a 6 / 8 = 0,75, ou 75% da taxa da linha A. Portanto, a redução relativa é 100% - 75% = 25%. A diferença de 2 pontos percentuais corresponde, assim, a uma redução de 25% em relação à taxa inicial de 8%."
    ],
    "distratores": {},
    "gabarito": 2
  },
  {
    "id": "curado-05",
    "area": "mat",
    "disciplina": "Matemática",
    "assunto": "Função quadrática",
    "nivel": "dificil",
    "origem": "Simulado trIA Curado · questão 05",
    "blocos": [
      {
        "tipo": "texto",
        "texto": "A responsável por uma oficina artesanal de cerâmica vai escolher o tamanho de um lote de canecas para venda a um comprador. O preço pago por caneca diminui de forma afim com a quantidade encomendada, conforme os dados da tabela."
      },
      {
        "tipo": "tabela",
        "cabecalho": [
          "Quantidade no lote",
          "Preço por caneca"
        ],
        "linhas": [
          [
            "20 canecas",
            "80 reais"
          ],
          [
            "40 canecas",
            "60 reais"
          ]
        ]
      },
      {
        "tipo": "texto",
        "texto": "O custo de fabricação de cada lote inclui uma parcela fixa de 300 reais e mais 20 reais por caneca produzida. O comprador aceita lotes de 20 a 80 canecas e compra todas as canecas do lote pelo preço unitário correspondente à quantidade encomendada."
      },
      {
        "tipo": "texto",
        "texto": "Qual quantidade, em número de canecas, proporciona o maior lucro à oficina?"
      }
    ],
    "alternativas": [
      "30",
      "40",
      "50",
      "60",
      "100"
    ],
    "resolucao": [
      "Seja q o número de canecas do lote, com q inteiro entre 20 e 80. Quando a quantidade passa de 20 para 40 canecas, o preço cai de 80 para 60 reais. A taxa de variação é (60 - 80)/(40 - 20) = -1 real por caneca acrescentada ao lote. Escrevendo p(q) = -q + b e usando o primeiro registro, 80 = -20 + b, de modo que b = 100. Portanto, o preço unitário, em reais, é p(q) = 100 - q.",
      "Como todas as canecas são vendidas, a receita, em reais, é R(q) = q x (100 - q). O custo inclui os 300 reais fixos e os 20 reais por caneca: C(q) = 300 + 20q. Assim, o lucro é L(q) = q x (100 - q) - (300 + 20q) = -q² + 80q - 300.",
      "O coeficiente de q² é negativo, então o lucro máximo ocorre no vértice: q = -80/(2 x (-1)) = 40. Essa quantidade é inteira e está no intervalo aceito pelo comprador. Logo, o lote de maior lucro contém 40 canecas."
    ],
    "distratores": {
      "A": "Contar duas vezes o custo variável: Usa 40 reais por caneca no lugar de 20 reais. Obtém L(q) = -q² + 60q - 300 e escolhe q = -60/(2 x (-1)) = 30.",
      "C": "Omitir o custo variável: Desconsidera os 20 reais por caneca e maximiza -q² + 100q - 300, obtendo q = 50. Essa quantidade também maximiza a receita, mas não o lucro completo.",
      "D": "Tratar o custo variável como crédito: Inverte o sinal dos 20 reais por caneca, tratando esse custo como um crédito. Assim, usa C(q) = 300 - 20q e obtém L(q) = q x (100 - q) - (300 - 20q) = -q² + 120q - 300. O vértice ocorre em q = -120/(2 x (-1)) = 60.",
      "E": "Confundir o intercepto do preço com a quantidade ótima: Para no valor 100, calculado ao obter o termo independente da função preço, e o interpreta como quantidade de canecas. Esse valor representa um preço extrapolado, não o argumento que maximiza o lucro, e ainda está fora da faixa aceita pelo comprador."
    },
    "gabarito": 1
  },
  {
    "id": "curado-10",
    "area": "mat",
    "disciplina": "Matemática",
    "assunto": "Estatística",
    "nivel": "medio",
    "origem": "Simulado trIA Curado · questão 10",
    "blocos": [
      {
        "tipo": "texto",
        "texto": "Uma professora revisa as notas de uma turma em uma atividade sobre manifestações culturais. O gráfico apresenta a distribuição das notas antes da revisão: cada estudante recebeu uma única nota, e cada barra indica quantos estudantes receberam a pontuação indicada."
      },
      {
        "tipo": "texto",
        "texto": "Ao conferir as avaliações, a professora identificou um erro de correção na única atividade que havia recebido 10 pontos. Essa nota foi reduzida em 2 pontos, e as demais permaneceram inalteradas."
      },
      {
        "tipo": "texto",
        "texto": "Após essa revisão, a média aritmética das notas da turma, em pontos, passou a ser"
      },
      {
        "tipo": "figura",
        "arquivo": "curado-10.webp",
        "descricao": "Notas antes da revisão: 2 estudantes com 4 pontos, 8 com 6 pontos, 9 com 8 pontos e 1 com 10 pontos.",
        "largura": 537,
        "altura": 556
      }
    ],
    "alternativas": [
      "4,9",
      "6,8",
      "6,9",
      "7,0",
      "8,0"
    ],
    "resolucao": [
      "Ler as notas e suas frequências no gráfico e recuperar os totais: há 2 + 8 + 9 + 1 = 20 estudantes. A soma das notas é 4 x 2 + 6 x 8 + 8 x 9 + 10 x 1 = 8 + 48 + 72 + 10 = 138 pontos. Cada frequência informa quantas vezes a respectiva nota entra na soma.",
      "Calcular a média anterior à revisão: 138 / 20 = 6,9 pontos. O divisor é o número de estudantes, e não o número de notas distintas.",
      "Atualizar a média: a redução de 2 pontos em uma única avaliação diminui a soma das notas em 2 pontos e a média em 2 / 20 = 0,1 ponto. Portanto, a nova média é 6,9 - 0,1 = 6,8 pontos. A nota corrigida é 10 - 2 = 8 pontos, dentro da faixa de notas apresentada."
    ],
    "distratores": {
      "A": "Descontar da média a redução total: Subtrai diretamente os 2 pontos da média anterior: 6,9 - 2 = 4,9. Isso equivale a multiplicar a redução individual por 20 antes de dividir a soma pelo número de estudantes: (138 - 2 x 20) / 20 = 4,9.",
      "C": "Parar na média anterior à revisão: Calcula corretamente 138 / 20 = 6,9, mas esquece de descontar os 2 pontos retirados na revisão.",
      "D": "Responder com a mediana: Depois da revisão, as posições 10 e 11 da lista ordenada são ocupadas por notas 6 e 8. Calcula a mediana, (6 + 8) / 2 = 7,0, em vez da média solicitada.",
      "E": "Responder com a moda: Após a revisão, a nota 8 passa a aparecer 10 vezes e é a mais frequente. Responde com a moda, 8,0, em vez da média aritmética."
    },
    "gabarito": 1
  },
  {
    "id": "phil-02",
    "area": "cn",
    "disciplina": "Física",
    "assunto": "Óptica ondulatória",
    "nivel": "dificil",
    "origem": "Simulado Phil · questão 02",
    "blocos": [
      {
        "tipo": "texto",
        "texto": "Um drone ilumina uma plantação com três canais de luz linearmente polarizada e registra a potência refletida pelas folhas. O gráfico apresenta as leituras com o polarizador receptor paralelo ou perpendicular à polarização emitida. O brilho superficial indesejado mantém a polarização emitida; a parcela usada na análise das folhas apresenta ambas as polarizações. O operador selecionará a maior potência recebida fora da faixa visível, de 400 nm a 700 nm, após bloquear esse brilho com um polarizador ideal. Os canais utilizam a mesma abertura óptica e a mesma distância de observação, com resolução limitada pela difração."
      },
      {
        "tipo": "texto",
        "texto": "O canal selecionado, a orientação do polarizador receptor e o espalhamento por difração em comparação ao canal P serão, respectivamente,"
      },
      {
        "tipo": "figura",
        "arquivo": "phil-02.webp",
        "descricao": "Potência em watts, nos modos paralelo e perpendicular, respectivamente: P (650 nm): 0,008 e 0,003; Q (800 nm): 0,010 e 0,006; R (950 nm): 0,012 e 0,004.",
        "largura": 1300,
        "altura": 1300,
        "legenda": "Em cada par, a barra da esquerda corresponde ao modo paralelo e a da direita ao perpendicular."
      }
    ],
    "alternativas": [
      "P, perpendicular e menor espalhamento.",
      "Q, paralelo e maior espalhamento.",
      "Q, perpendicular e menor espalhamento.",
      "R, perpendicular e maior espalhamento.",
      "Q, perpendicular e maior espalhamento."
    ],
    "resolucao": [
      "O canal P emite em 650 nm, dentro da faixa visível informada. Q, com 800 nm, e R, com 950 nm, ficam acima do limite de 700 nm e pertencem ao infravermelho.",
      "O brilho superficial mantém a polarização emitida. Um polarizador receptor perpendicular a essa direção bloqueia essa contribuição. Portanto, devem ser comparadas as barras da série perpendicular, e não as da série paralela.",
      "Na orientação perpendicular, Q fornece 0,006 W e R fornece 0,004 W. Assim, Q apresenta a maior potência recebida entre os canais fora da faixa visível. A leitura de P, 0,003 W, não é elegível por ser visível. As leituras paralelas não atendem à condição de bloquear o brilho.",
      "Mantidas a abertura e a distância, um comprimento de onda maior produz maior espalhamento por difração. Como 800 nm é maior que 650 nm, Q apresenta maior espalhamento que P. A combinação correta é Q, perpendicular e maior espalhamento."
    ],
    "distratores": {},
    "gabarito": 4
  },
  {
    "id": "curado-19",
    "area": "mat",
    "disciplina": "Matemática",
    "assunto": "Probabilidade condicional",
    "nivel": "dificil",
    "origem": "Simulado trIA Curado · questão 19",
    "blocos": [
      {
        "tipo": "texto",
        "texto": "“Revise os registros da triagem. Todos os pacientes fizeram o teste e tiveram a presença ou ausência da condição estabelecida por um exame confirmatório. A pasta indica a proporção de pacientes com a condição, e as etiquetas do aparelho registram as taxas de resultados positivos e negativos nesses grupos. Vamos sortear um registro entre os que tiveram teste positivo para discutir o caso.”"
      },
      {
        "tipo": "texto",
        "texto": "Essa mensagem foi enviada pelo aplicativo da clínica, acompanhada da figura. Todos os registros positivos têm a mesma chance de ser sorteados. A probabilidade de o registro sorteado pertencer a um paciente com a condição, expressa como fração irredutível, é"
      },
      {
        "tipo": "figura",
        "arquivo": "curado-19.webp",
        "descricao": "Pacientes com a condição: 20%. Resultado positivo entre os pacientes com a condição: 90%. Resultado negativo entre os pacientes sem a condição: 85%.",
        "largura": 841,
        "altura": 836
      }
    ],
    "alternativas": [
      "9/50",
      "1/5",
      "3/10",
      "3/5",
      "9/10"
    ],
    "resolucao": [
      "Considere 1.000 pacientes. Desses, 200 apresentam a condição e 800 não apresentam.",
      "Entre os 200 pacientes com a condição, 90% têm teste positivo: 200 x 0,90 = 180. Entre os 800 sem a condição, 15% têm teste positivo (100% - 85%): 800 x 0,15 = 120.",
      "O total de registros positivos é 180 + 120 = 300. A probabilidade solicitada é 180/300 = 3/5."
    ],
    "distratores": {
      "A": "Calcula a probabilidade conjunta de ter a condição e testar positivo: 180/1000 = 9/50.",
      "B": "Considera apenas a proporção inicial de pacientes com a condição: 1/5.",
      "C": "Calcula a proporção total de resultados positivos: 300/1000 = 3/10.",
      "E": "Confunde a probabilidade de testar positivo dado que há a condição com a probabilidade inversa: 9/10."
    },
    "gabarito": 3
  },
  {
    "id": "phil-01",
    "area": "cn",
    "disciplina": "Física",
    "assunto": "Cinemática e referenciais",
    "nivel": "medio",
    "origem": "Simulado Phil · questão 01",
    "blocos": [
      {
        "tipo": "texto",
        "texto": "Um braço robótico testa o lançamento de um sensor sobre uma plataforma de captura em um datacenter de inteligência artificial. O sensor é lançado horizontalmente para a direita a 2 m/s, em relação ao piso. Nesse instante, a plataforma passa diretamente abaixo dele, movendo-se para a direita com a velocidade constante indicada na figura. Uma câmera presa à plataforma acompanha o sensor durante o voo. Despreze a resistência do ar e considere g = 10 m/s². O sistema de IA deve reconhecer que, no referencial dessa câmera, antes de qualquer contato, o sensor descreve"
      },
      {
        "tipo": "figura",
        "arquivo": "phil-01.webp",
        "descricao": "Um braço robótico libera um sensor acima de uma plataforma móvel, com uma câmera presa a ela. Um mostrador na plataforma indica sua velocidade em relação ao piso: 4 m/s.",
        "largura": 1300,
        "altura": 1300
      }
    ],
    "alternativas": [
      "uma reta vertical para baixo, com aceleração vertical para baixo.",
      "uma parábola para trás, com aceleração vertical para baixo.",
      "uma parábola para a frente, com aceleração vertical para baixo.",
      "uma reta inclinada para trás, com velocidade de módulo constante.",
      "uma parábola para trás, com aceleração tangente à trajetória."
    ],
    "resolucao": [
      "A figura informa que a plataforma se move para a direita a 4 m/s, enquanto o sensor é lançado para a direita a 2 m/s, ambos em relação ao piso. Como a câmera acompanha a plataforma, a velocidade horizontal do sensor em relação a ela é 2 − 4 = −2 m/s. Portanto, o sensor fica para trás da câmera.",
      "Sem resistência do ar, a velocidade horizontal do sensor permanece constante. Como a plataforma também tem velocidade constante, a velocidade horizontal relativa permanece igual a −2 m/s.",
      "O lançamento é horizontal, de modo que a velocidade vertical inicial é nula. A aceleração vertical é 10 m/s² para baixo. No mesmo tempo t em que o sensor recua horizontalmente 2t em relação à câmera, sua queda vertical é 10 x t²/2 = 5t².",
      "O deslocamento horizontal é proporcional ao tempo, enquanto a queda vertical é proporcional ao quadrado desse mesmo tempo. A trajetória vista pela câmera é, assim, uma parábola para trás. A mudança de referencial entre movimentos de velocidade constante não altera a aceleração: ela continua vertical para baixo, e não tangente à trajetória."
    ],
    "distratores": {},
    "gabarito": 1
  }
];
