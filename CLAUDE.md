# CLAUDE.md — Janeiro 2027 (viagem-itacolomense)

Site de uma página pra um grupo de amigos (mínimo 9, meta 12, sem limite). A votação acabou (chácara venceu): agora o foco é **confirmar presença** e tirar dúvidas. Público: celular, via WhatsApp.
Produção: https://viagem-itacolomense.vercel.app (Vercel publica sozinha a cada push na `main`).
Instruções de uso pra humanos estão no README.md; este arquivo é o contexto técnico pra continuar o trabalho.

## Comandos
- `npm run dev` — Vite na porta 5178 com `--host` (dá pra abrir no celular pela rede local)
- `npm run build` — sempre rodar antes de commitar; precisa terminar em "✓ built"
- `npm run thumbs` — gera `public/img/*-640.webp` (versões leves) das fotos novas
- Não há testes automatizados nem lint configurado.

## Idioma e tom
- Todo texto do site em **pt-BR informal**, voz de amigo ("bora", "a galera"). Comentários de código também em pt-BR.
- O site é **pra todo mundo**: não citar nomes dos organizadores. **Não mostrar que alguém paga mais**: uma pessoa
  entra com R$ 600 (`TRIP.extraPeople`/`extraPrice`), mas isso só entra na conta do `caixa()`, nunca aparece na tela.
- Visual sem "cara de IA": nada de emoji como ícone, cards de vidro em grade, gradientes genéricos.
  A linguagem é pôster/zine de verão: Fraunces (títulos), Bricolage Grotesque (texto), Caveat (anotações à mão),
  polaroids com fita crepe, rabiscos que se desenham, passagens picotadas.

## Arquitetura
- **Conteúdo:** tudo em `src/data/trip.js` (VIBES, ITINERARIES, ROUTES, TRANSPORT, TRIP). Componentes não devem
  ter texto de conteúdo fixo que dependa da vibe — vai pro `trip.js`.
- **Fotos da jornada:** `src/data/photos.js` usa `import.meta.glob` + `vite-imagetools` em `src/assets/jornada/<cena>/`
  (e `<cena>-<vibe>/`). `scenePhotos(v, scene)` em `trip.js` junta pasta da vibe > pasta geral > `SHARED_PHOTOS` > `v.scenes`.
- **Estado global** (`src/lib/trip-context.jsx`): `vibe` e `mode` ('day' | 'night'). `chooseVibe(id, {x, y, scrollTo})`
  dispara a transição de cor (`VibeFlood`), troca a vibe por baixo e rola até `scrollTo` (padrão: `#vibe`).
  Vibe `ody` tem `dayOnly: true` → `setMode` sempre força dia.
- **Dia/noite é automático**: quem muda é a jornada (`time` de cada parada). Não existe mais botão Dia/Sarau.
- **Céu** (`src/gl/Sky.jsx`): WebGL puro, um triângulo em tela cheia. Lê o objeto mutável `sky` de
  `src/gl/sky-state.js` a cada quadro (fora do React). Cores/forma do horizonte por vibe vêm de `VIBES[x].sky`
  e são interpoladas com GSAP. O grão de papel é feito no shader.
- **Seções** (ordem em `App.jsx`): Hero (curto) → Confirma → Chacara (com o resumo visual `Glance`) → Journey → RouteSection → Money → Outro;
  Dock (um botão por seção, sem menu) e TopBar fixos. No celular (390×844) os três botões de resposta têm que aparecer sem rolar.
- **Vibe fixa em `chacara`** (`trip-context.jsx`). Os dados de cabanas/ody seguem no `trip.js`, mas nada na tela troca de vibe
  (seletor, `VibeFlood`, placar e `ConfirmVote` saíram).
- **Jornada** (`Journey.jsx`): **rolagem normal, nada trava a tela** (decisão do dono do site — a versão com tela
  travada foi descartada por causar problemas). As paradas são blocos `.chap` um embaixo do outro; só o trajeto em
  miniatura (`.trip__bar`) é `position: sticky` no topo — compacto, **sem faixa de fundo**, na mesma linha da marca
  "jan/27" (só contorno da cor do papel em volta do traço, nós e textos). O topo (`TopBar`) também não tem fundo. Um ScrollTrigger por parada (`top 60%` → `bottom 60%`)
  empurra o carrinho (`quickTo`) do meio do caminho anterior ao meio do próximo, acende o nó e chama
  `setMode(step.time)`. Os rótulos do trajeto são botões que rolam até a parada. Fotos: 1 foto = polaroid,
  várias = mural (`Mural`, layout `grid`), nenhuma = espaço reservado "em breve".
- **Fotos em mural** (`Mural.jsx`): nada de faixa pra arrastar (decisão do dono). Layouts `feature` (Chacara: 1 grande +
  até 5, "+N" no último), `grid` (Jornada) e `masonry` (Galera, sem cortar). Tocar abre a foto grande (`Lightbox`,
  trava a rolagem com `lockScroll` de `scroll.js`).
- **Desenhos** (`Sketch.jsx`): "o que rola" (`VIBES[x].doing`), "na mala" (`TRIP.glance.bag`) e o fogão, `{ t, art }`. Estilo pedido pelo dono:
  **feito à mão, orgânico, sem cara de IA** — nanquim que engrossa e afina, lápis de cor pastel com grão, hachura no lugar de sombra lisa;
  nada de contorno uniforme, geometria perfeita ou mancha atrás. São imagens (`public/img/desenhos/<nome>.webp`, 3 quadros lado a lado
  que se alternam em CSS e fazem a linha tremer). **Não editar o webp**: o esboço fica em `scripts/desenhos/arte.jsx` (camadas opacas de
  trás pra frente, peças e paleta `C` em `pecas.jsx`; papel 160×130, fogão 240×200) e `node scripts/desenhos/gerar.mjs [nome]` passa a limpo
  (precisa do Playwright instalado fora do projeto). A distorção depende só da posição, por isso as linhas continuam se encontrando.
  Os desenhos antigos que só apareciam nas Cabanas/Ody saíram (estão no histórico do git).
  (Bilhete "imagina o sábado", carta na manga e seção de memes foram testados e descartados pelo dono.)
- **Romance da vibe** (`Romance.jsx`, aparece se a vibe tiver os dados no `trip.js`): `unique` = "só a X tem" (desenho
  animado escolhido por `art`: `fogao` na Chácara, `telao` nas Cabanas — fogo/vapor/feixe/luzinhas em CSS `@keyframes`,
  ligados só com o desenho na tela via `useOnScreen` — + polaroid); `story` = "antes e depois" nas 3 vibes (foto
  antiga da galera em `src/assets/antes/`, via `ANTES_PHOTOS` em `photos.js`, ao lado do lugar vazio "a próxima foto é
  aqui"). Sem foto antiga, mostra um espaço reservado.
- **"Por que não só o Ody Park?"**: rascunho (linha + botão com motivos acima das vibes) guardado na branch
  `claude/por-que-chacara`, fora da `main` até o dono revisar.
- **Doom** (`Doom.jsx`, `/img/doom.webp`): mascote (entrou no lugar do Kylian Mbapeso, pedido do dono), figurinha redonda boiando
  (CSS `@keyframes boia` em `base.css`) acima do "Bora?". Não pode cobrir texto.
- **Rota** (`RouteSection.jsx`): mesmo esquema — `.route__pin` sticky dentro de `.route__track` + `.route__runway`,
  timeline com `scrub` dirige estrada (DrawSVG) e carro (MotionPath).
- **Caixa** (`Money.jsx`): recalcula com N pessoas; itens com `perPerson` escalam. A barra não tem legenda: cada pedaço
  tem nome e valor escritos em cima/embaixo (faixas `up`/`down`/`up2`/`down2`, distribuídas medindo as etiquetas só quando
  muda tamanho/número). A conta usa o valor **mais alto** de cada item; a frase do topo diz quanto sobra (e por pessoa).
  Se faltar dinheiro, mostra o limite tracejado e o texto em laranja. Item com `minPeople` sai da conta abaixo desse número
  (futsabão da chácara só com 13+; abaixo disso aparece o aviso `cutNote`).
  `Plano.jsx` ("ver tudo discriminado", fechado por padrão) usa `PLAN` e `planoPara()` do `trip.js`: parte de cada R$ 300
  (rateio proporcional, pra não aparecer quem paga mais), comida por refeição, ordem de corte e "a sobra volta igualmente para todos que pagaram".

- **Confirmação** (`Confirma.jsx`, `src/lib/votes.js`): mistura escolhida pelo dono. **Bilhete** (`TRIP.ticket`: foto, trajeto, data; embaixo
  do picote uma coisa por vez: "tu vai?" → nome → carimbo com a resposta) e **folha "Quem vai"** (um nome por linha, a próxima é "teu nome aqui",
  e os "talvez" listados no fim). Só "tô dentro" conta; mínimo 9, **sem teto** e sem mostrar "X de 12",
  que parece lotação (pedido do dono). Quem já respondeu no
  aparelho cai direto no carimbo, com "mudar minha resposta". Dados numa planilha do Google via Apps Script (`scripts/votacao.gs`):
  POST em `text/plain`, leitura a cada 12 s com a aba visível. Sem `TRIP.voteUrl` = modo prévia. O nome normalizado é a chave.
  Se o endereço responder 403 com tudo certo na implantação, rodar `doGet` no editor pra autorizar de novo.
- **Tudo num olhar** (`Glance.jsx`, dentro da chácara): contagem, os 4 dias, números e mala em desenhos (`TRIP.glance`).
- **Fotos sem legenda** (decisão do dono): polaroids só com a foto; a descrição vai no `alt`.
- **Datas**: sex 29/01 a seg 01/02/2027 (sex e sáb de manhã em Itacolomi, saída pra chácara sáb 13h30; a reserva da chácara é
  30/01 a 01/02, R$ 2.330). O texto do topo fica em `TRIP.ticket`.
- **Desenhos dentro da parada**: um passo do roteiro pode ter `doing` (`{ t, art }`), que vira uma fileira de desenhos do
  `Sketch` no meio da parada (hoje: dia livre nas Cabanas — futsabão, vôlei, ping-pong, baralho).
- **Frases anti-dúvida** (`TRIP.notes`): o que os R$ 300 cobrem e "se faltar dinheiro, o futsabão sai" (Money; também em
  `doingNote`, embaixo do "o que rola"), "transporte sai do caixa" (Rota) e o que
  "tô dentro" significa + nome visível (Bilhete). Chácara tem só o Roteiro 1. Sobra aparece como "comida e bebida (sobra)",
  sem valor por pessoa.
- **Endereço** (`VIBES.chacara.address`, componente `Address.jsx`): embaixo do nome da chácara e depois do mapa. O mapa é
  desenhado (não é escala); os "75 km · 1h15" são de antes de ter o endereço e ainda não foram conferidos até a Warta.
- **Parada só com texto**: `photo: false` no passo do roteiro tira a coluna de foto (`.chap--solo`), ex.: "Volta pra casa" do Ody.
- **Foto única na jornada**: se for deitada (paisagem), a polaroid fica larga e sem corte (`.chap__one.is-wide`, decidido
  no `onLoad` da imagem).

- **Tela de carregamento**: HTML+CSS inline no `index.html` (`#loader`, aparece antes do JS). `main.jsx` cria
  `window.__appReady` (fontes + `load`, mínimo 650 ms, teto 4 s) e remove o loader; a entrada do Hero espera essa promessa.

## Regras de desempenho (o site já travou no celular por cada um destes)
- **Não usar `pin` do ScrollTrigger** nem travar a tela. Se algo precisa ficar parado, `position: sticky`
  + ScrollTrigger só pra ler progresso. (Pin no celular treme com a barra de endereço e o pin-spacer briga com o React.)
- **Faixa horizontal dentro de grid precisa de `minmax(0, 1fr)`** (e `min-width: 0` no item). Senão a faixa estica a
  coluna, o celular "abre" a página na horizontal e tudo que é `position: fixed` (navbar) some da tela.
  `main` tem `overflow-x: clip` (clip, não hidden — hidden quebraria o sticky).
- Rolagem: Lenis só suaviza **mouse/trackpad** (`syncTouch: false`); no toque a rolagem é a nativa.
  `ScrollTrigger.config({ ignoreMobileResize: true })` ignora a barra de endereço.
- **Nada de ler layout em handler de rolagem** (`scrollHeight`, `getBoundingClientRect`, `getBBox`…).
  Use `onScrollY(cb)` de `src/lib/scroll.js` (um único ouvinte, valores em cache).
- **Não animar DrawSVG/`gsap.set({drawSVG})` por quadro**: ele mede o caminho (`getBBox`) a cada chamada.
  Pra progresso contínuo use `pathLength="1"` + `strokeDasharray` direto no estilo.
- Sem `backdrop-filter` no celular (só em `@media (hover:hover) and (pointer:fine)`); sem camadas fixas
  com `mix-blend-mode` sobre o canvas.
- Céu: no celular renderiza em ~0,42×DPR e a 30 fps; estrelas/fogueira só calculam com `uNight` alto.
  Não recriar o canvas quando só a altura muda.
- Transições de cor na raiz (`@property --paper/--ink/--ink-2`) são curtas (0,7 s) e só nessas 3 variáveis:
  cada quadro recalcula o estilo da página inteira.
- Animação de entrada/saída frequente → CSS `@keyframes` (compositor), não tween por evento.

## Armadilhas conhecidas
- **SplitText + `mask`**: a classe da máscara vira `<classe>-mask`, mas o regex do GSAP quebra nome com hífen
  (`split-char` → `split-mask-char-mask`). Use nomes **sem hífen**: `sline`, `schar` (CSS em `base.css`
  dá folga pra não cortar itálico/acento/perna do "g"). O título do Hero desfaz o split ao fim da entrada.
- **Rabiscos** (`Doodle.jsx`): o caminho é recalculado no tamanho real do SVG (ResizeObserver). Não voltar a usar
  `preserveAspectRatio="none"` + `vector-effect` com dash — o traço quebra em pedaços.
- "Janeiro 2027" do Hero usa `useFitText` (ajusta o font-size à largura) — não trocar por `vw` fixo.
- `vite-imagetools` está com `cache: { enabled: false }` porque no Windows o cache dava "Input file is missing".
- No Windows o `npm run dev` segura arquivos em `src/assets`: pare o servidor pra apagar fotos.
- Prévia do link: `og:image` precisa de URL **absoluta** (`https://viagem-itacolomense.vercel.app/og.jpg`).
  Se o domínio mudar, atualizar `index.html`.

## Como testar visualmente
Não há Playwright no projeto. O que funcionou: `puppeteer-core` (fora do repo) apontando pro Chrome instalado,
com `--enable-unsafe-swiftshader` pro WebGL, viewport 390×844 `isMobile/hasTouch` e 1440/1850 no desktop,
rolando com `scrollTo` em passos e tirando screenshots. Medição de quadros em Chrome sem GPU oscila muito:
confirmar fluidez num celular de verdade (`npm run dev` + IP da rede).

## Git
- Branch `main`; autor `GUSTAVO NAOKI IDA <gunaoki.ida@gmail.com>`.
- Commits em pt-BR, descrevendo o que mudou pra quem usa o site.
