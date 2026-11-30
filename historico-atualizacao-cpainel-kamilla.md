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
- 30/11/2026: fase 2 do motion, o Selected Work em spin scroll (`Reveal.tsx`, bloco `[data-works]`, com estilos no fim de `globals.css`). A grade fica presa e mostra um projeto por vez: ele entra girando em 3D, trava para leitura e explode em cacos (6x4 no desktop, 4x3 no celular) enquanto o próximo entra. Cerca de 70% de tela de rolagem por projeto (60% no celular), contador "01 / 06" e link "Pular trabalhos". Sem JS ou com "reduzir movimento", fica a grade normal.
- 30/11/2026: transição entre páginas (`src/components/Transicao.tsx`, ligada em `src/app/layout.tsx`). Um véu cobre a página, o logo da barra vai grande para o centro, a rota troca, o logo explode e um furo no formato do logo (máscara CSS com `logo-escuro.svg`) cresce até a página nova aparecer de dentro das letras. Depois o logo volta à barra. O clique é capturado no documento antes do `<Link>` do Next.
- 30/11/2026: fase 3 do motion, as partículas de fundo (`src/components/Particulas.tsx`, ligada em `src/app/layout.tsx`). Um canvas fixo atrás de tudo (`z-index:-1`) desenha pontos ligados por linhas. A rolagem empurra as partículas por profundidade, rolar rápido estica as ligações, e as partículas são puxadas para a divisa entre seções quando ela passa pelo meio da tela. A cor vai do creme ao terracota ao descer. São de 30 a 80 partículas, e a animação para com a aba escondida e não roda com "reduzir movimento".
- 30/11/2026: as partículas de fundo foram reprovadas pelo Heitor ("não comunica com o site") e trocadas pelo fio de conexão (`src/components/Fio.tsx`; `Particulas.tsx` apagado). É uma linha terracota que se desenha com a rolagem, ligando o h1 e cada h2 da página, com um nó em cada título que acende quando o fio chega e uma ponta que brilha. Passa por trás do conteúdo.
- 30/11/2026: cards do Selected Work cortados embaixo no desktop. Causa: o centro vinha do CSS `translate: -50% -50%`, que o GSAP converte em pixels e perde ao animar `y`. Agora o centro é feito pelo GSAP (`xPercent`/`yPercent`), e o card tem largura limitada pela altura da tela (`(72svh - 150px) * 1.33`) com o centro 28 px abaixo do meio.
- 30/11/2026: `html { overflow-x: clip }` para os cacos da explosão não criarem rolagem lateral.
- 30/11/2026: final da transição refeito a pedido do Heitor (o logo colorido sumia enquanto abria um furo com o formato do logo, e parecia "logo sobre logo"). Agora o logo vai ao centro, cresce e some dentro de um círculo terracota (`.estouro`, com `clip-path`) que toma a tela; com a tela toda laranja, a página nova abre do centro num círculo (máscara `radial-gradient` com `--furo`). Não há mais máscara com o formato do logo.
- 30/11/2026: fase 4 do motion (`Reveal.tsx`, bloco "Fase 4"). (a) Títulos h1/h2 linha a linha: um divisor próprio (o GSAP 3.12 não traz SplitText) separa as palavras em máscaras (`.linha-fora` e `.linha-dentro` em `globals.css`), cada linha sobe um pouco depois da anterior, o `aria-label` guarda o texto inteiro e a limpeza devolve o HTML original. (b) Parallax: `data-prof` (foto do topo 0.3; Sobre: foto 0.35, helleboro 1.1, orquídea 0.8) e `data-zoom` na capa do projeto. (c) Seções saem de cena perdendo brilho e recuando; as que têm área presa (trabalhos, flores) ficam de fora, porque transform no pai quebra o pin. O fio passou a sair dos títulos para baixo, sem cruzar o texto.
- 30/11/2026: travada da transição ao abrir Trabalhos. Medido com o observador de tarefas longas: três tarefas de cerca de 220 ms no meio da explosão. A causa era o fio (`Fio.tsx`), que ao trocar de página pedia centenas de pontos com `getPointAtLength`. Agora a curva Bézier é calculada no próprio código (`pathLength` no path), e cinco remontagens seguidas não geram nenhuma tarefa acima de 50 ms. A transição também passou a fazer `router.prefetch`, a esperar o aviso `reveal-pronto` do `Reveal.tsx`, a decodificar as imagens visíveis e a esperar 4 quadros lisos antes de explodir.
- 30/11/2026: o WhatsApp (rodapé e Contato) abre com a mensagem pronta, em PT ou EN conforme a página: função `whatsapp(lang)` em `src/components/Footer.tsx`.

## O que funcionou
- Conversão com Pillow: WebP com qualidade 92 e método 6 (script em `converter.py`, na pasta temporária da conversa; a lógica está descrita aqui).
- `images: { unoptimized: true }` no `next.config.ts`: o site serve o WebP pronto, sem uma segunda compressão.
- Cache do service worker passou para `ke-v2`. Assim, quem já visitou o site recebe as imagens novas.

## O que deu errado (e como foi resolvido)
- Imagens ruins: as WebP antigas tinham compressão muito forte (ex.: a capa da Allura com 56 KB, vinda de um PNG de 1,6 MB), e o Next ainda comprimia cada uma de novo com qualidade 75. Resolvido refazendo as imagens a partir do PNG em alta e desligando a recompressão.
- Peso: as imagens passaram de 9,5 MB para 17 MB no total. Cada página carrega só as imagens do projeto, e com carregamento tardio.
- Logo borrado na transição: a cópia do logo crescia com `scale`, e o navegador esticava o desenho de 86 px da barra. Resolvido animando largura, altura e posição (`left`, `top`, `width`, `height`), para o SVG ser redesenhado nítido. Não usar `scale` para aumentar o logo.

## Última solicitação
30/11/2026: fase 4 do motion feita e enviada. Depois, a travada da transição ao abrir Trabalhos foi corrigida (causa: o fio de conexão) e o WhatsApp passou a abrir com a mensagem "Oi Kamilla, estava navegando no seu site e adorei seu portfólio. Queria conversar com você." (e a versão em inglês na página EN). Não deu para medir a transição completa depois da correção, porque a aba do navegador do app ficou em segundo plano; foi medida a remontagem do fio (sem tarefas longas). Build ok. Commit e push na `main`.

## Próximo passo
- Proposta de motion concluída (fases 1 a 4). Todo `pin` novo precisa de um invólucro próprio, pelo mesmo motivo do erro acima.
- O site tem rolagem lateral de uns 23 px no celular (largura da página 423 px numa tela de 400 px). O problema já existia antes desta fase. Descobrir qual elemento passa da tela.
- Conferir o site publicado depois do deploy automático (se houver) e pedir o retorno da Kamilla sobre as imagens.
- Os documentos dela têm 27 projetos, mas o site mostra 19. Faltam 8, que não têm imagens no repositório: Usave App, Usave Branding, Max Pinzuti, Pursuu, Soccer Art, Elisa Marchi, Kamilla Emilia (marca pessoal) e Yourmindz Dashboard. A Yourmindz está unida a Yourmindz Website. Para incluir, é preciso pedir as imagens à cliente.
- O texto do júri do MCB agora vai inteiro, como no documento, inclusive a parte sobre os outros autores. Confirmar com a Kamilla se ela quer manter.


## Atualização 30/11/2026: versões em italiano e espanhol
- **Pedido:** criar as versões do site em italiano e espanhol, com pesquisa de termos.
- **Feito:**
  - Rotas novas `/it` e `/es`, cópias de `/en`.
  - O tipo `Lang` agora tem pt, en, it e es.
  - Textos de interface ficam em `src/i18n/ui.ts`; os projetos, em `src/data/projetos-intl.ts`.
  - Sobre, Contato, Privacidade, botão de instalar o app e mensagem do WhatsApp também têm IT e ES.
  - Seletor PT · EN · IT · ES no topo, hreflang e sitemap para os 4 idiomas, locale it_IT e es_ES.
- **Critério das traduções:**
  - Partem do texto revisado em PT e EN.
  - No italiano ficam os termos de mercado em inglês: design system, dashboard, UX/UI Designer, Art Director.
  - No espanhol usam-se as formas correntes: "directora de arte", "diseñadora UX/UI", "sistemas de diseño", "diseño web".
  - Projeto ou campo sem tradução IT/ES cai no inglês.
- **Conferido:** build ok; `/it/trabalhos/copeland` e `/es/sobre` no navegador (desktop e celular 375 px, sem rolagem lateral).
- **Próximo passo:**
  - Pedir à Kamilla (que fala italiano e espanhol) uma revisão rápida dos textos IT/ES, principalmente do parecer do júri do MCB, que é tradução livre.
  - Conferir os idiomas no site publicado.

## Atualização 30/11/2026: revisão das traduções EN, IT e ES
- **Pedido:** revisar tecnicamente as três traduções.
- **Corrigido:**
  - EN: "Skip work" (lido como "faltar ao trabalho") virou "Skip projects".
  - EN: "IT technician at Etec" (soa como emprego) virou "IT technical course at Etec".
  - IT: "le persona" virou "le personas", o termo usado em UX na Itália.
  - IT: "master" (título específico na Itália) virou "corso post-laurea".
  - IT: o título da página Contatti terminava em "?" e passou a terminar em ".".
  - ES: "braguita" (palavra da Espanha) virou "ropa interior", neutro.
  - ES: "journeys" virou "mapas de recorrido".
- **Mantido de propósito:** "UI UX Design" nos escopos em inglês, porque é como a Kamilla escreveu; o vocabulário do espanhol neutro (refrigeradores, zapatillas).
- **Próximo passo:** a Kamilla confirma os textos IT/ES e o parecer do júri.
