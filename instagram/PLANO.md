# Instagram da trIA (@triaedu.tech)

Objetivo: fazer professores e coordenações de Matemática e Ciências da Natureza **conversarem com a gente no WhatsApp** e entrarem na lista do piloto. Seguidor é meio, não meta.

## Para quem
- **Principal:** quem dá aula de Matemática, Física, Química ou Biologia no Ensino Médio e em cursos, e monta a própria prova.
- **Também:** coordenação e gestão, que decidem levar a trIA para a escola.
- **Aluno não é o público.** Ele pode aparecer nos comentários, mas não fazemos post de dica para o ENEM.

## O que publicar
| Linha | Para que serve | Frequência |
|---|---|---|
| Questão da semana | Mostra a qualidade: a questão e o motivo de cada erro | 1 por semana, terça |
| Ofício de fazer prova | Útil mesmo para quem nunca usar a trIA; é o que se salva e se envia | quinta, 2 de cada 3 |
| Por dentro da trIA | Andamento, estados, o que ainda falta | quinta, 1 de cada 3 |

Dois posts por semana, mais stories nos dias de post. Melhor manter dois bons do que começar com cinco e parar.

## Rotina
1. **Segunda:** escolher a questão. **Um professor da área refaz a conta e aprova** antes de virar post.
2. **Segunda:** escrever o conteúdo em `pecas.mjs` e gerar (abaixo).
3. **Terça e quinta:** publicar, colar o texto alternativo e responder comentários no mesmo dia.
4. **Sexta:** anotar os números da semana.

## Fevereiro (temas, ainda sem arte)
- Questão da semana: função quadrática (lucro da oficina), piscinas (volume), redução relativa de 8% para 6%, referencial (sensor e plataforma). Todas já estão em `src/data/questoes.ts`.
- Ofício: como escrever o comando da questão; quando a figura ajuda e quando atrapalha; como usar a alternativa mais marcada para planejar a aula seguinte.
- Por dentro: de onde vêm as questões de referência; o que as conferências automáticas pegam e o que não pegam.

## Como medir
Anotar toda sexta: conversas no WhatsApp que começaram com “Vim pelo Instagram”, quantas são de professor ou coordenação, salvamentos e envios por post, visitas ao perfil. Sem meta numérica no primeiro mês: ele serve para descobrir o ponto de partida. No fim de janeiro, repetir a linha com mais salvamentos, envios e conversas e trocar a mais fraca.

## Regras das peças
- Só as cores de `cores.css`, os logos oficiais e as três fontes. Um bloco vermelho e uma linha por peça.
- Feed em 1080 × 1350. A grade do perfil corta um pouco as laterais: as margens de 88 px já contam com isso.
- No máximo 5 hashtags (limite do Instagram).
- Não publicar: depoimento, número de usuários, preço, nome de escola ou de pessoa sem autorização, promessa de nota.
- Não dizer que Matemática e Biologia já têm sugestões: hoje são Química e Física.
- “Padrão ENEM”, nunca “questão do ENEM”. A trIA não é afiliada ao INEP.

## Gerar
```bash
npm ci
node instagram/gerar.mjs           # imagens, legendas e textos alternativos em instagram/saida/
node instagram/gerar.mjs --video   # também refaz o Reel (precisa do ffmpeg)
```
O comando falha se algum texto passar da área útil, se a bio passar de 150 caracteres ou se houver mais de 5 hashtags. O Reel não vai para o git: ele sai de `public/video/tria-comercial.mp4`.
