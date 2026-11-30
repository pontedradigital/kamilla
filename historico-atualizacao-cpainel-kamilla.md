# Histórico de atualização: site Kamilla Emília

## Resumo geral
Portfólio da designer Kamilla Emília (Art Director e Designer UX/UI), feito em Next.js 15, em PT e EN.
- Repositório: https://github.com/pontedradigital/kamilla (branch `main`)
- Pasta local: `E:\PROJETOS\kamilla`
- Textos dos projetos: `src/data/projetos.ts` (PT em `dados`, EN em `EN`). Textos de interface: `src/i18n/ui.ts`.
- Imagens: `public/work/<projeto>/*.webp`, `public/img/` (fotos e flores). As medidas ficam em `src/data/imagens.json`.
- Para ver o site no app do Claude, use o servidor `kamilla-projetos` (porta 3218) em `E:\.claude\launch.json`. O `site-kamilla` aponta para uma cópia antiga em Downloads.

## O que já foi feito
- 30/11/2026: textos PT e EN dos 19 projetos trocados pelo texto revisado da Kamilla, a partir dos documentos "Textos - Portfolio Kamilla Emilia" (PT e EN).
- 30/11/2026: bloco "Quer trabalhar em parceria?" / "Want to work together?" com o e-mail no fim de cada página de projeto.
- 30/11/2026: as 166 imagens refeitas a partir dos PNG em alta que a cliente mandou (`imagens-alta-png.zip`). WebP com qualidade 92, na resolução original e com transparência nas flores. As fotos da home e do Sobre passaram de JPG para WebP. Os ícones foram otimizados sem perda.

- 30/11/2026: corrigido o erro "Application error" ao sair da home para Trabalhos/Sobre (PT e EN). Causa: o efeito das flores (commit ed56f15) prende a seção com `pin` do GSAP, que coloca um `pin-spacer` em volta da `div` das flores; ao trocar de página, o React tentava remover essa `div` do lugar antigo e quebrava (`removeChild`). Solução: invólucro `<div>` em volta das flores em `src/views/Home.tsx`.
- 30/11/2026: fase 1 do motion, as flores. Cena refeita em `src/components/Reveal.tsx` (bloco `[data-pixel-flores]`): o círculo nasce de um ponto com um contorno se desenhando, a flor sobe e uma linha de montagem sobe junto (abaixo dela a imagem completa, acima só os pixels chegando). Entrada escalonada: centro, esquerda, direita. No celular: cena mais alta (`aspect-ratio 1/1.25` em `secoes.module.css`), menos subida e menos espalhamento, e o círculo não corta mais.

## O que funcionou
- Conversão com Pillow: WebP com qualidade 92 e método 6 (script em `converter.py`, na pasta temporária da conversa; a lógica está descrita aqui).
- `images: { unoptimized: true }` no `next.config.ts`: o site serve o WebP pronto, sem uma segunda compressão.
- Cache do service worker passou para `ke-v2`. Assim, quem já visitou o site recebe as imagens novas.

## O que deu errado (e como foi resolvido)
- Imagens ruins: as WebP antigas tinham compressão muito forte (ex.: a capa da Allura com 56 KB, vinda de um PNG de 1,6 MB), e o Next ainda comprimia cada uma de novo com qualidade 75. Resolvido refazendo as imagens a partir do PNG em alta e desligando a recompressão.
- Peso: as imagens passaram de 9,5 MB para 17 MB no total. Cada página carrega só as imagens do projeto, e com carregamento tardio.

## Última solicitação
30/11/2026: fase 1 do motion (flores). Conferido no navegador em desktop (35%, 62% e fim da rolagem) e em celular (400 px): flor sem meia foto, sem corte, console limpo e a ida da home para o Sobre sem erro. Commit e push na `main`.

## Próximo passo
- Seguir a proposta de motion: 2) Selected Work em spin scroll (cerca de 70% de tela por projeto e botão de pular), 3) partículas de fundo, 4) ajustes de títulos e parallax. Todo `pin` novo precisa de um invólucro próprio, pelo mesmo motivo do erro acima.
- O site tem rolagem lateral de uns 23 px no celular (largura da página 423 px numa tela de 400 px). O problema já existia antes desta fase. Descobrir qual elemento passa da tela.
- Conferir o site publicado depois do deploy automático (se houver) e pedir o retorno da Kamilla sobre as imagens.
- Os documentos dela têm 27 projetos, mas o site mostra 19. Faltam 8, que não têm imagens no repositório: Usave App, Usave Branding, Max Pinzuti, Pursuu, Soccer Art, Elisa Marchi, Kamilla Emilia (marca pessoal) e Yourmindz Dashboard. A Yourmindz está unida a Yourmindz Website. Para incluir, é preciso pedir as imagens à cliente.
- O texto do júri do MCB agora vai inteiro, como no documento, inclusive a parte sobre os outros autores. Confirmar com a Kamilla se ela quer manter.
