# Site da trIA

Landing page estática (Astro) publicada no GitHub Pages em https://triaedu.com.br/.
A identidade completa está em `trIA-identidade-visual/` (fonte da verdade; não editar os arquivos oficiais).

## Comandos
- `npm run dev` · `npm run build` · `npm run preview` (abra `/`)
- Deploy: workflow `.github/workflows/deploy.yml` ao dar push na `main` (Node 24).
- `PUBLIC_MOCKUP=1 npm run build`: versão para compartilhar como página única (sem favicon/SEO e sem botão de imprimir).

## Onde fica cada coisa
- `src/pages/index.astro`: a página. Estilos em `src/styles/` (`global.css` tem as cores e os botões).
- `src/components/Demo.astro` + `src/scripts/demo.ts`: demonstração (questões, simulado, folha A4).
- `src/data/questoes.ts`: questões de exemplo. Fórmulas entre `\(` e `\)`, renderizadas com KaTeX no build.
- `src/components/Atendimento.astro` + `src/scripts/atendimento.ts` + `src/data/atendimento.ts`: atendimento e dúvidas.
- `src/config.ts`: contato mostrado no site (`CONTATO` e `WHATSAPP_URL`).
- `src/config.ts` também tem `PRIVACIDADE` (responsável e e-mail: liga o link "Privacidade" no rodapé) e `GOATCOUNTER` (contador de visitas sem cookies). Vazios = não aparecem.
- `src/data/equipe.ts`: pessoas listadas dentro de "Quem somos". Lista vazia = só o texto da empresa e do projeto. Só publicar nome de quem autorizou.
- `src/pages/404.astro` e `src/pages/privacidade.astro`. Prévia de link: `public/brand/og-1200x630.png`.
- Logos: importados direto de `trIA-identidade-visual/` com `?raw` (SVG inline), sem cópias.

## Redesenho "vivo" (decisão do Thiago, 2026-12-11)
O Thiago liberou o visual: tema escuro, gradientes, brilhos, aurora, revelação ao rolar e chat chamativo (`src/styles/vivo.css`, `src/scripts/vivo.ts`). As regras de **visual e cores** abaixo ficam superadas por isso. Continuam valendo: grafia "trIA", tom de voz, nada inventado (depoimento, número, preço, selo), estados com ícone + texto, contraste e `prefers-reduced-motion`. Logo só os arquivos oficiais (no escuro, a variante `negativo`).

## Regras da marca (valem para qualquer texto ou tela)
- Escreva sempre **trIA** ("tr" minúsculo, "IA" maiúsculo). Nunca Tria, TRIA, TrIA.
- O **professor é o sujeito**: "você monta, revisa, decide". Não "a trIA gera".
- Proibido: "revolucionário", "incrível", "mágico", "a IA cria a prova por você", jargão (LLM, prompt, tokens).
- Algo não verificado deve ser dito como pendente. Nunca inventar depoimentos, números, preços ou selos de verificação reais.
- "ENEM" só no posicionamento ("padrão ENEM"), nunca no nome.
- Cores só pelas variáveis de `src/styles/global.css` (copiadas de `04-cores/cores.css`). Vermelho em pouca área:
  no máximo um bloco de destaque e uma linha vermelha por página/peça. Sem gradientes, brilhos, robôs, cérebros, circuitos.
  Sombra só em camadas flutuantes (atendimento, folha); nunca no logo.
- Contraste mínimo 4,5:1. Estados (verificado/pendente/fonte) sempre com ícone + texto.
- Fontes: Archivo 800 só em títulos; Atkinson Hyperlegible no texto; Source Serif 4 nas questões. Fórmulas com KaTeX.
- Logo: usar só os arquivos oficiais, respeitando área de proteção e tamanho mínimo (96 px; abaixo disso, o ícone).

## Visual
- Página clara (branco-papel, tinta marinho) com um único palco marinho, onde fica a demonstração.
- Sem cartões repetidos, sem rótulo em caixa alta acima de cada título, sem animação de entrada. Fios finos e espaço.

## Demonstração e atendimento
- Estados e taxa de similaridade da demonstração são ilustrativos, e a tela diz isso. Não remover esse aviso.
- Questão nova: conferir as contas, usar só habilidades conferidas na Matriz de Referência do ENEM e pedir revisão de um professor.
- O atendimento é um roteiro fixo: não chama API e não guarda respostas. Contato principal pelo WhatsApp (decisão do Thiago, 2026-12-15).
- Editar o texto de uma questão sempre a devolve para "pendente".

## Git
- Commits, branches e PRs em minúsculas, curtos, no formato `feat: ...` / `fix: ...` (ex.: `feat/demo-interativa`).
- Toda PR traz **"O que conferir"**: até 3 linhas que o Thiago valida sem ler código (um comando, uma tela para abrir).
- **O merge na `main` publica o site** (deploy automático no GitHub Pages). Por isso o merge é sempre do Thiago.

## Autonomia
O Claude vai até a PR sozinho quando `npm run build` passa e a página foi aberta e conferida no navegador (`npm run preview`, em `/`), em: ajuste de visual dentro das regras da marca, correção de bug, texto dentro do tom de voz, refatoração sem mudança visível, documentação.

**Lista de parada — a única.** Nestes casos abre a PR e **não pede o merge**, esperando o Thiago:
- publicar nome ou foto de pessoa em `src/data/equipe.ts` sem autorização dela registrada;
- depoimento, número, preço, selo ou qualquer afirmação que não tenha sido verificada (a regra da marca vale: dizer como pendente);
- alterar `CONTATO`, `PRIVACIDADE` ou `GOATCOUNTER` em `src/config.ts`, ou qualquer coisa que colete dado de visitante;
- editar arquivos oficiais de `trIA-identidade-visual/` ou fugir das regras da marca;
- mexer em `.github/workflows/deploy.yml` ou na forma de publicar;
- questão nova ou alterada na demonstração sem revisão de professor (ela entra como "pendente").

**Fora da lista, não pare para perguntar.** Escolha a opção mais reversível, registre a suposição na PR e siga até o fim da tarefa.

**Dentro da lista, parar o merge não é parar a sessão.** Abra a PR com a pendência descrita e siga com o que não depende dela.

**Formato de resposta:** (1) o que mudou, 1–3 linhas · (2) link da PR · (3) como foi conferido (build + página aberta) · (4) o que precisa do Thiago, só se existir. Português, direto.
