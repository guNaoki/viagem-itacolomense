/*
  ESBOÇOS dos desenhos do site ("o que rola" e "na mala"), no estilo zine/risografia.
  Cada um é montado em camadas opacas, de trás pra frente: quem está na frente cobre quem está atrás,
  então nenhuma linha atravessa outra e a cor encaixa certinho no contorno.
   - K: contorno principal (se desenha na entrada; pode ter cor por dentro)
   - L: linha fina de detalhe      - F: mancha sem contorno (sombra, luz, cor)
   - Tube: cano/poste/inflável (contorno grosso + miolo de cor)
  Papel de desenho: 160 x 130. Desenho novo = uma função nova no ART.
*/
import { C, INK, K, L, F, Shade, Glow, Blob, ring } from './pecas.jsx'

const Tube = ({ d, w = 10, c = C.paper }) => (
  <>
    <path className="k" pathLength="1" fill="none" stroke={INK} strokeWidth={w} d={d} />
    <path className="x" fill="none" stroke={c} strokeWidth={w - 5.6} d={d} />
  </>
)
// bola de futebol: gomos de um icosaedro truncado, projetados numa esfera de raio 26
const PENT = 'M-3.5 -9.3L0.2 -12.8L4.0 -15.7L8.6 -13.3L13.0 -10.4L12.3 -5.6L11.1 -0.7L6.1 -0.3L0.9 -0.0L-1.3 -4.8ZM-14.1 8.3L-9.5 8.8L-4.4 8.8L-2.0 13.2L0.5 17.0L-3.0 19.7L-6.3 21.6L-11.0 19.3L-15.3 16.2L-15.0 12.6ZM-13.2 -9.8L-14.7 -13.5L-15.5 -16.7L-19.3 -14.7L-22.2 -12.1L-23.7 -7.4L-24.1 -2.4L-21.8 -1.7L-18.5 -1.0L-16.2 -5.5ZM-8.1 -23.1L-3.3 -23.3L1.7 -22.6L5.1 -23.9L8.4 -24.1L5.7 -25.4L2.9 -25.8L-2.3 -25.9L-7.4 -24.9L-7.9 -24.5ZM21.2 -15.1L19.5 -17.1L17.4 -18.8L19.0 -15.6L19.7 -11.9L22.6 -8.0L24.6 -3.7L25.4 -4.7L25.4 -5.5L23.8 -10.5ZM14.1 20.3L12.6 18.7L10.6 16.4L13.6 12.2L15.9 7.5L19.7 6.9L22.7 6.0L22.6 10.2L21.5 13.9L18.2 17.5Z'
const SEAM = 'M-13.2 -9.8Q-8.7 -10.0 -3.5 -9.3M-15.5 -16.7Q-12.3 -20.7 -8.1 -23.1M4.0 -15.7Q2.9 -20.0 1.7 -22.6M-18.5 -1.0Q-17.0 3.8 -14.1 8.3M0.9 -0.0Q-1.8 4.6 -4.4 8.8M-22.2 -12.1Q-22.6 -12.9 -22.3 -13.4M13.0 -10.4Q17.0 -11.6 19.7 -11.9M-24.1 -2.4Q-25.7 1.6 -25.3 5.5M11.1 -0.7Q14.1 3.6 15.9 7.5M8.4 -24.1Q13.5 -22.3 17.4 -18.8M-15.3 16.2Q-18.8 16.2 -20.9 14.8M0.5 17.0Q5.8 17.4 10.6 16.4M-6.3 21.6Q-4.7 24.6 -2.8 25.5M24.6 -3.7Q24.6 1.2 22.7 6.0M14.1 20.3Q11.2 23.6 7.3 24.9M21.5 13.9Q22.1 13.8 22.3 13.4'
const Ball = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 26})`}>
    <path className="x" fill={C.paper} d={ring(0, 0, 26)} />
    <path className="x" fill="none" stroke={INK} strokeWidth={(1.7 * 26) / r} d={SEAM} />
    <path className="x" fill={INK} stroke={INK} strokeWidth="1" d={PENT} />
    <Shade d="M18.4 -18.400A26 26 0 0 1 -18.4 18.400A30 30 0 0 0 18.4 -18.400Z" />
    <K w={(3.2 * 26) / r} d={ring(0, 0, 26)} />
  </g>
)

// naipes, centrados no zero
const HEART = 'M0 11C-14 1 -12 -10 -5.5 -10C-2 -10 0 -7 0 -5C0 -7 2 -10 5.5 -10C12 -10 14 1 0 11Z'
const SPADE = 'M0 -12C12 -2 13 7 6.5 7C3.5 7 1.5 5.5 1 4C1 8 2.5 10 4 11H-4C-2.5 10 -1 8 -1 4C-1.5 5.5 -3.5 7 -6.5 7C-13 7 -12 -2 0 -12Z'
const DIAMOND = 'M0 -12Q4 -5 9 0Q4 5 0 12Q-4 5 -9 0Q-4 -5 0 -12Z'
const Card = ({ rot, children }) => (
  <g transform={`rotate(${rot} 80 150)`}>
    <K fill={C.paper} d="M62 20H98Q104 20 104 26V84Q104 90 98 90H62Q56 90 56 84V26Q56 20 62 20Z" />
    {children}
  </g>
)

const Paddle = ({ t, c, hi }) => (
  <g transform={t}>
    <K fill={C.wood} d="M-6.5 26L-7.5 56Q-7.5 61 0 61Q7.5 61 7.5 56L6.5 26Z" />
    <L d="M-2.2 38V58M2.8 38V58" opacity="0.55" />
    <K fill={c} d="M-9 31C-15 27 -29 16 -29 -4C-29 -22 -16 -33 0 -33C16 -33 29 -22 29 -4C29 16 15 27 9 31Z" />
    <Shade d="M20 -25C31 -10 28 16 9 31H1C20 18 26 -4 20 -25Z" />
    <F fill={C.wood} d="M-19 21Q0 29 19 21Q14 27.5 9 31H-9Q-14 27.5 -19 21Z" />
    <L w={2.6} d="M-19 21Q0 29 19 21" />
    <K d="M-9 31C-15 27 -29 16 -29 -4C-29 -22 -16 -33 0 -33C16 -33 29 -22 29 -4C29 16 15 27 9 31Z" />
    <Glow d={hi} />
  </g>
)

const Skewer = ({ y, flip }) => (
  <g transform={`translate(0 ${y})`}>
    <K w={3} d="M20 0H142" />
    <K fill={C.bark} d="M8 -4H24Q27 0 24 4H8Q4 0 8 -4Z" />
    {[44, 68, 92, 116].map((x, i) => {
      const meat = (i % 2 === 0) !== !!flip
      return meat ? (
        <g key={x}>
          <K fill={C.red} d={`M${x - 9} -9Q${x} -12 ${x + 9} -9Q${x + 12} 0 ${x + 9} 9Q${x} 12 ${x - 9} 9Q${x - 12} 0 ${x - 9} -9Z`} />
          <F fill={C.cream} d={`M${x - 7} -7.500Q${x} -10 ${x + 7} -7.500Q${x + 2} -3 ${x - 7} -7.500Z`} />
          <L d={`M${x - 5} 5L${x - 1} -1M${x + 1} 6L${x + 5} 0`} />
        </g>
      ) : (
        <g key={x}>
          <K fill={C.gold} d={`M${x - 7} -8Q${x} -10 ${x + 7} -8Q${x + 9} 0 ${x + 7} 8Q${x} 10 ${x - 7} 8Q${x - 9} 0 ${x - 7} -8Z`} />
          <L d={`M${x - 2} -8Q${x + 1} 0 ${x - 2} 8`} />
        </g>
      )
    })}
  </g>
)

const ART = {
  futebol: () => (
    <>
      <Blob d="M20 22Q70 2 122 16Q154 30 148 74Q146 104 100 106H26Q4 98 8 62Q8 34 20 22Z" />
      <K fill={C.green} d="M6 98Q40 88 80 90Q124 90 154 97Q157 110 150 118Q84 126 12 119Q3 110 6 98Z" />
      <F fill={C.deep} opacity="0.45" d="M10 110Q80 118 153 108Q153 114 150 118Q84 126 12 119Q9 115 10 110Z" />
      {/* rede: fundo e lateral */}
      <F fill={C.paper} opacity="0.75" d="M18 30H112L100 46V88H32V46Z" />
      <L w={1.3} opacity="0.6" d="M32 46H100V88M32 46V88M18 30L32 46M112 30L100 46M43 46V88M54.5 46V88M66 46V88M77.5 46V88M89 46V88M32 56.500H100M32 67H100M32 77.500H100M41.5 30L49 46M65 30L66 46M88.5 30L83 46M18 50L32 60M18 70L32 74M18 90L32 88M112 50L100 60M112 70L100 74M112 90L100 88" />
      <Tube w={9.5} d="M18 95V30H112V95" />
      <L d="M22 110l3 -7 3 7M58 113l3 -7 3 7M34 118l2.5 -6 2.5 6" w={2.2} />
      <Shade d={ring(114, 112, 24, 5)} opacity="0.25" />
      <Ball x={114} y={86} r={25} />
    </>
  ),

  cascata: () => (
    <>
      <Blob d="M16 40Q40 4 96 8Q150 10 152 52Q154 92 120 98H30Q2 84 16 40Z" />
      <L w={2.8} d="M132 6V1M150 24H156M145 11L149 7M119 11L115 7M145 37L149 41" />
      <K fill={C.gold} d={ring(132, 24, 12)} />
      <F fill={C.sun} opacity="0.7" d="M140.5 15.500A12 12 0 0 1 123.5 32.500A15 15 0 0 0 140.5 15.500Z" />
      {/* borda de pedra e água */}
      <K fill={C.cream} d="M8 92C8 72 40 64 80 64S152 72 152 92V97C152 116 120 125 80 125S8 116 8 97Z" />
      <Shade d="M8 92C8 111 40 119 80 119S152 111 152 92V97C152 116 120 125 80 125S8 116 8 97Z" />
      <L d="M8.5 94C10 111 42 119 80 119S150 111 151.5 94M34 112L31 118M60 118L59 124.500M100 118L101 124.500M126 112L129 118" />
      <K fill={C.water} w={2.8} d="M19 91C19 78 46 72 80 72S141 78 141 91S114 110 80 110S19 104 19 91Z" />
      <F fill={C.deep} opacity="0.35" d="M19 91C19 78 46 72 80 72S141 78 141 91Q141 92 140.5 93C137 83 112 78 80 78S23 83 19.5 93Q19 92 19 91Z" />
      <Glow w={2.6} d="M32 97q6 -4 12 0t12 0M112 88q5 -3.5 10 0t10 0M104 103q5 -3 10 0" />
      {/* a cascata branca */}
      <F fill={C.foam} d="M75 45C80 58 80 74 78 93H101C102 72 99 50 88 35Z" />
      <L w={1.8} stroke={C.deep} opacity="0.8" d="M81 52C85 64 85 78 84 90M87 47C92 60 92 78 91 91" />
      <K w={2.8} d="M75 45C80 58 80 74 78 92M88 35C99 50 102 72 101 92" />
      <F fill={C.paper} d="M70 95q0 -7 7 -6q3 -6 9 -3q6 -4 9 2q7 -3 9 3q5 0 4 5q-18 7 -38 -1Z" />
      <K w={2.6} d="M70 95q0 -7 7 -6q3 -6 9 -3q6 -4 9 2q7 -3 9 3q5 0 4 5" />
      <L w={2} d="M66 99q22 8 46 0" />
      <K fill={C.paper} d="M34 79V44C34 14 80 8 91 33Q93 38 88 41L79 46Q75 48 73 43C67 31 51 35 51 48V79Q42 83 34 79Z" />
      <Shade d="M45 80V46C45 28 66 20 82 26C70 22 58 30 51 48V79Q48 80.5 45 80Z" opacity="0.14" />
      <L d="M34 72Q42 76 51 72" />
    </>
  ),

  futsabao: () => (
    <>
      <Blob c={C.coral} d="M30 20Q84 0 134 22Q158 44 148 78H14Q4 40 30 20Z" />
      {/* gol inflável no fundo */}
      <F fill={C.paper} opacity="0.7" d="M56 58V28H104V58Z" />
      <L w={1.3} opacity="0.55" d="M66 28V58M76 28V58M86 28V58M96 28V58M56 38H104M56 48H104" />
      <Tube w={13} c={C.gold} d="M54 60V32Q54 24 62 24H98Q106 24 106 32V60" />
      {/* piso molhado e paredes infláveis */}
      <K fill={C.water} d="M32 60H128L146 104H14Z" />
      <F fill={C.foam} d="M30 92q-2 -9 8 -9q4 -8 13 -4q9 -5 14 3q10 -1 9 7q8 4 1 9H34q-9 -1 -4 -6Z" />
      <Glow w={2.6} d="M104 74q7 -4 14 0M46 68q6 -3 12 0" />
      <Tube w={15} c={C.green} d="M32 60H128" />
      <Tube w={16} c={C.coral} d="M32 60L15 104" />
      <Tube w={16} c={C.coral} d="M128 60L145 104" />
      <L w={2.2} d="M54 56V64.500M80 56V64.500M106 56V64.5" />
      <L w={2.2} d="M20 78.500L30 82.500M140 78.500L130 82.5" />
      <Shade d={ring(100, 97, 15, 3.5)} opacity="0.22" />
      <Ball x={98} y={82} r={14.5} />
      <Tube w={19} c={C.green} d="M15 109H145" />
      <F fill={C.gold} d="M41 102.300H67V115.700H41ZM93 102.300H119V115.700H93Z" />
      <L w={2.4} d="M41 102V116M67 102V116M93 102V116M119 102V116" />
      <Glow w={2.4} d="M17 105.500H35M46 105.500H58M73 105.500H86M98 105.500H110" opacity="0.7" />
      {/* bolhas de sabão */}
      {[[26, 34, 9], [136, 32, 11], [120, 12, 6], [40, 14, 5.5], [148, 56, 4.5]].map(([x, y, r]) => (
        <g key={x}>
          <K w={2.4} fill={C.foam} fillOpacity="0.8" d={ring(x, y, r)} />
          <Glow w={2} opacity="1" d={`M${x - r * 0.55} ${y - r * 0.05}Q${x - r * 0.5} ${y - r * 0.5} ${x - r * 0.05} ${y - r * 0.55}`} />
        </g>
      ))}
    </>
  ),

  sinuca: () => (
    <>
      <Blob d="M22 28Q74 4 132 18Q158 38 150 88H8Q0 48 22 28Z" />
      <K fill={C.bark} d="M20 92H33L30 117H23ZM127 92H140L137 117H130Z" />
      <K fill={C.wood} d="M8 84H152V93Q152 98 147 98H13Q8 98 8 93Z" />
      <Shade d="M8 91H152V93Q152 98 147 98H13Q8 98 8 93Z" />
      <K fill={C.wood} d="M33 38H127Q130 38 131 41L152 80Q154 85 149 85H11Q6 85 8 80L29 41Q30 38 33 38Z" />
      <K w={2.6} fill={C.green} d="M38 45H122L140 77H20Z" />
      <F fill={C.deep} opacity="0.45" d="M38 45H122L124.5 49.500H35.500Z" />
      <Glow w={1.6} opacity="0.5" d="M52 49.500L43 77" />
      {[[37, 45, 4.5, 3.2], [80, 43.5, 4.2, 2.8], [123, 45, 4.5, 3.2], [18.5, 78, 6, 4], [80, 80, 5.5, 3.2], [141.5, 78, 6, 4]].map(([x, y, a, b]) => (
        <F key={x + y} fill={INK} d={ring(x, y, a, b)} />
      ))}
      <Shade d="M50 72a8 2.5 0 1 0 16 0a8 2.5 0 1 0 -16 0M93 62a7 2.2 0 1 0 14 0a7 2.2 0 1 0 -14 0M104 72a7 2.2 0 1 0 14 0a7 2.2 0 1 0 -14 0" opacity="0.3" />
      <K w={2.6} fill={C.gold} d={ring(100, 56, 6.5)} />
      <K w={2.6} fill={C.red} d={ring(112, 65.5, 7)} />
      <K w={2.6} fill={INK} d={ring(95, 66, 7)} />
      <F fill={C.paper} d={ring(94.5, 65, 3.3)} />
      <K w={2.6} fill={C.paper} d={ring(57, 65, 7.5)} />
      <Glow w={1.8} d="M96.5 54.500q1 -2 3 -2.200M108 63.500q1 -2.5 3.5 -2.8" />
      {/* taco apontado pra branca */}
      <K w={2.8} fill={C.cream} d="M49 57L4 12.500Q1 8 4.5 5.500Q8 3 11 6L51.5 54.500Z" />
      <F fill={C.bark} d="M20.5 28.500L4 12.500Q1 8 4.5 5.500Q8 3 11 6L26 24Z" />
      <K w={2.8} d="M49 57L4 12.500Q1 8 4.5 5.500Q8 3 11 6L51.5 54.500ZM20.5 28.500L26 24" />
    </>
  ),

  churrasco: () => (
    <>
      <Blob c={C.coral} d="M24 14Q82 -4 138 18Q160 40 146 78H14Q-2 40 24 14Z" />
      <K w={2.8} opacity="0.55" d="M60 14q-6 -5 0 -10M84 13q-6 -5 0 -10M108 14q-6 -5 0 -10" />
      {/* fogo por trás da grelha */}
      <K w={2.8} fill={C.coral} d="M34 76Q28 62 38 54Q41 60 45 61Q45 48 56 42Q60 54 66 56Q70 44 80 40Q86 52 92 56Q100 52 102 42Q114 50 112 61Q118 60 121 54Q132 64 126 76Z" />
      <F fill={C.gold} d="M44 76Q42 67 50 64Q53 68 57 68Q60 58 66 63Q71 66 74 64Q78 56 83 62Q86 67 92 66Q99 60 103 67Q107 69 110 66Q118 69 115 76Z" />
      <Skewer y={27} />
      <Skewer y={52} flip />
      {/* churrasqueira de tijolo */}
      <K fill={C.brick} d="M20 80H140V123H20Z" />
      <Shade d="M124 80H140V123H20V115H124Z" />
      <L w={1.8} d="M20 94.500H140M20 109H140M44 80V94.500M72 80V94.500M100 80V94.500M126 80V94.500M32 94.500V109M58 94.500V109M86 94.500V109M113 94.500V109M44 109V123M72 109V123M100 109V123M126 109V123" />
      <K d="M20 80H140V123H20Z" />
      <K fill={C.cream} d="M14 71H146Q149 71 149 74V79Q149 82 146 82H14Q11 82 11 79V74Q11 71 14 71Z" />
      <Shade d="M11 78H149V79Q149 82 146 82H14Q11 82 11 79Z" />
    </>
  ),

  pingpong: () => (
    <>
      <Blob d="M22 24Q70 0 126 16Q156 40 146 86Q120 120 66 114Q14 108 10 66Q8 38 22 24Z" />
      <Paddle t="translate(99 48) rotate(36)" c={C.green} hi="M-20 -10Q-16 -22 -5 -25" />
      <Paddle t="translate(55 48) rotate(-36)" c={C.red} hi="M-20 -10Q-16 -22 -5 -25" />
      <Shade d={ring(134, 117, 11, 2.5)} opacity="0.22" />
      <K fill={C.paper} d={ring(134, 102, 11)} />
      <Shade d="M141.8 94.200A11 11 0 0 1 126.2 109.800A14 14 0 0 0 141.8 94.200Z" />
      <L w={2.6} d="M118 88Q112 82 111 74M125 82Q121 78 120 73" />
    </>
  ),

  volei: () => (
    <>
      <Blob d="M28 18Q78 -6 128 16Q150 44 130 74H28Q8 46 28 18Z" />
      {/* rede */}
      <F fill={C.paper} opacity="0.75" d="M16 74H144V112H16Z" />
      <L w={1.5} opacity="0.7" d="M28 80V112M41 80V112M54 80V112M67 80V112M80 80V112M93 80V112M106 80V112M119 80V112M132 80V112M16 91H144M16 101.500H144" />
      <K fill={C.paper} w={2.8} d="M14 72H146V81H14Z" />
      <K fill={C.paper} w={2.6} d="M14 109H146V114H14Z" />
      <Tube w={10.5} c={C.coral} d="M13 66V123" />
      <Tube w={10.5} c={C.coral} d="M147 66V123" />
      {/* bola: três gomos de três faixas girando em volta do centro */}
      <g transform="translate(80 42) rotate(-12)">
        <clipPath id="sk-volei"><circle r="30" /></clipPath>
        <F fill={C.paper} d={ring(0, 0, 30)} />
        <g clipPath="url(#sk-volei)">
          {[[0, C.gold], [120, C.paper], [240, C.green]].map(([a, c]) => (
            <F key={a} fill={c} transform={`rotate(${a})`} d="M0 0C-3 -13 -14 -23 -30 -24L-34 -44H44L30 6C27 -6 12 -8 0 0Z" />
          ))}
          {[0, 120, 240].map((a) => (
            <L key={a} w={2.3} transform={`rotate(${a})`} d="M0 0C-3 -13 -14 -23 -30 -24M10.5 -4.500C9 -19 1 -28 -13 -35M20.5 -4C21 -16 16 -27 6 -35" />
          ))}
          <Shade d="M22 -22A31 31 0 0 1 -22 22A35 35 0 0 0 22 -22Z" transform="rotate(12)" />
        </g>
        <K d={ring(0, 0, 30)} />
      </g>
      <L w={2.8} d="M120 22L130 16M123 33L135 31M117 12L124 4" />
    </>
  ),

  baralho: () => (
    <>
      <Blob d="M16 40Q46 6 96 10Q152 16 150 66Q146 108 92 116Q34 120 16 86Q6 62 16 40Z" />
      <Card rot={-27}>
        <F fill={C.green} d="M64 27H96Q98 27 98 29V81Q98 83 96 83H64Q62 83 62 81V29Q62 27 64 27Z" />
        <L w={1.5} stroke={C.paper} d="M62 39L74 27M62 51L86 27M62 63L98 27M62 75L98 39M66 83L98 51M78 83L98 63M90 83L98 75M98 39L86 27M98 51L74 27M98 63L62 27M98 75L62 39M94 83L62 51M82 83L62 63M70 83L62 75" />
        <L w={2} d="M64 27H96Q98 27 98 29V81Q98 83 96 83H64Q62 83 62 81V29Q62 27 64 27Z" />
      </Card>
      <Card rot={-9}>
        <F fill={INK} transform="translate(80 56) scale(1.250)" d={SPADE} />
        <F fill={INK} transform="translate(64.5 41) scale(0.420)" d={SPADE} />
        <L w={2.4} d="M62 27V35M67.5 27L62 31.500L67.5 35" />
      </Card>
      <Card rot={9}>
        <F fill={C.sun} transform="translate(80 56) scale(1.3)" d={DIAMOND} />
        <F fill={C.sun} transform="translate(64.5 41) scale(0.420)" d={DIAMOND} />
        <L w={2.4} d="M64.5 27.500a3 4 0 1 0 0.010 0M65.5 33L68.5 36" />
      </Card>
      <Card rot={27}>
        <F fill={C.red} transform="translate(80 57) scale(1.5)" d={HEART} />
        <Glow w={2.6} d="M69.5 51Q70 46.5 73.5 46" opacity="0.8" />
        <F fill={C.red} transform="translate(64.5 42) scale(0.420)" d={HEART} />
        <F fill={C.red} transform="translate(95.5 70) rotate(180) scale(0.420)" d={HEART} />
        <L w={2.4} d="M61 35L64.5 26.500L68 35M62.2 32.500H66.800M92 76L95.5 84.500L99 76M93.2 78.500H97.8" />
      </Card>
    </>
  ),

  banho: () => (
    <>
      <Blob c={C.water} d="M18 28Q70 2 130 18Q158 44 146 92Q110 122 50 114Q6 104 8 66Q8 40 18 28Z" />
      {/* maiô */}
      <K fill={C.coral} d="M99 14C99 30 97 38 93 46C98 56 100 64 97 76C95 85 91 92 89 98C100 98 108 106 111 116H123C126 106 134 98 145 98C143 92 139 85 137 76C134 64 136 56 141 46C137 38 135 30 135 14H128C129 32 125 40 117 40S105 32 106 14Z" />
      <Shade d="M135 14C135 30 137 38 141 46C136 56 134 64 137 76C139 85 143 92 145 98C134 98 126 106 123 116H117C120 104 126 96 134 93C128 76 126 62 131 46C129 38 128 26 128 14Z" />
      <F fill={C.paper} d="M96.5 58Q117 66 137.5 58Q136 64 136 69Q117 76 98 69Q98 64 96.5 58Z" />
      <L w={2.2} d="M96.5 58Q117 66 137.5 58M98 69Q117 76 136 69" />
      <K d="M99 14C99 30 97 38 93 46C98 56 100 64 97 76C95 85 91 92 89 98C100 98 108 106 111 116H123C126 106 134 98 145 98C143 92 139 85 137 76C134 64 136 56 141 46C137 38 135 30 135 14H128C129 32 125 40 117 40S105 32 106 14Z" />
      {/* bermuda */}
      <K fill={C.green} d="M20 40H80L91 100Q76 107 59 105L50 72L41 105Q24 107 9 100Z" />
      <F fill={C.gold} d="M12.5 82Q27 90 45.5 88L43 97Q26 99 11 92ZM87.5 82Q73 90 54.5 88L57 97Q74 99 89 92Z" />
      <L w={2.2} d="M12.5 82Q27 90 45.5 88M11 92Q26 99 43 97M87.5 82Q73 90 54.5 88M89 92Q74 99 57 97" />
      <Shade d="M72 50H82L91 100Q84 103 78 104Q80 76 72 50Z" />
      <K d="M20 40H80L91 100Q76 107 59 105L50 72L41 105Q24 107 9 100Z" />
      <L w={2.4} d="M50 50V72M24 52Q24 62 17 68M76 52Q76 62 83 68" />
      <K fill={C.paper} d="M20 38Q20 36 22 36H78Q80 36 80 38L82 48Q82 50 80 50H20Q18 50 18 48Z" />
      <L w={1.6} opacity="0.7" d="M27 39V47M34 39V47M66 39V47M73 39V47" />
      <L w={2.4} d="M50 45Q42 38 41 45Q42 50 50 45Q58 38 59 45Q58 50 50 45M49 46Q46 54 44 58M51 46Q54 54 56 58" />
    </>
  ),

  toalha: () => (
    <>
      <Blob c={C.water} d="M24 22Q80 0 138 22Q156 60 138 104Q80 124 22 106Q4 62 24 22Z" />
      {/* suporte */}
      <Tube w={10} c={C.wood} d="M12 25H148" />
      <K fill={C.wood} d={ring(12, 25, 6.5)} />
      <K fill={C.wood} d={ring(148, 25, 6.5)} />
      {/* parte de trás e parte da frente */}
      <K fill={C.mint} d="M92 20H122Q128 20 128 27V88Q112 92 92 88Z" />
      <Shade d="M92 20H122Q128 20 128 27V88Q112 92 92 88Z" />
      <L w={2.2} d="M100 90V97M107 90.500V98M114 90.500V98M121 89.500V96.5" />
      <K fill={C.paper} d="M34 27Q34 19 42 19H100Q108 19 108 27V104Q90 109 71 105Q52 101 34 105Z" />
      <F fill={C.green} d="M34 38Q52 35 71 38T108 38V56Q90 59 71 56T34 56ZM34 78Q52 75 71 78T108 78V84Q90 87 71 84T34 84ZM34 90Q52 87 71 90T108 90V96Q90 99 71 96T34 96Z" />
      <L w={1.8} d="M34 38Q52 35 71 38T108 38M34 56Q52 53 71 56T108 56" />
      <Shade d="M88 19H100Q108 19 108 27V104Q98 106.5 90 106.500Q96 60 88 19ZM56 34Q61 70 56 102.500Q50 102.5 47 103Q53 70 50 34Z" opacity="0.12" />
      <L w={2.4} d="M40 105.500V113.500M48 104.500V112.500M56 104V112M64 104.500V112.500M72 106V114M80 107V115M88 107.500V115.500M96 107V115M103 106V114" />
      <K d="M34 27Q34 19 42 19H100Q108 19 108 27V104Q90 109 71 105Q52 101 34 105Z" />
    </>
  ),

  escova: () => (
    <>
      <Blob d="M26 26Q72 0 124 18Q156 50 140 100Q86 124 24 106Q4 62 26 26Z" />
      {/* escova de dente */}
      <g transform="rotate(-20 64 80)">
        <K fill={C.coral} d="M59 22Q59 8 64.5 8Q70 8 70 22L69 96H60Z" />
        <Glow w={2} d="M64.5 44V60" />
        <K w={2.8} fill={C.paper} d="M70 11H80Q82 11 82 13V32Q82 34 80 34H70Z" />
        <L w={1.6} d="M71 17H81M71 22.500H81M71 28H81" />
      </g>
      {/* pasta de dente */}
      <g transform="rotate(17 100 80)">
        <K fill={C.paper} d="M88 24H112L108 90H92Z" />
        <F fill={C.green} d="M89 40H111L109.5 64H90.500Z" />
        <L w={2} d="M89 40H111M90.5 64H109.5" />
        <Glow w={3} d="M95 52q5 -5 10 0" />
        <K fill={C.gold} d="M86 14H114V25H86Z" />
        <L w={1.6} d="M92 14V25M98 14V25M104 14V25M110 14V25" />
        <K d="M88 24H112L108 90H92Z" />
      </g>
      {/* copo na frente */}
      <K fill={C.water} d="M46 62H114L108 113Q107 118 102 118H58Q53 118 52 113Z" />
      <F fill={C.foam} d="M48 78Q58 73 69 78T91 78T112 78L110 92Q100 97 91 92T69 92T50 92Z" />
      <L w={2.2} d="M48 78Q58 73 69 78T91 78T112 78M50 92Q58 87 69 92T91 92T110.5 92" />
      <Shade d="M100 62H114L108 113Q107 118 102 118H90Q99 92 100 62Z" />
      <K d="M46 62H114L108 113Q107 118 102 118H58Q53 118 52 113Z" />
      <K fill={C.paper} d="M44 57H116Q119 57 119 60V64Q119 67 116 67H44Q41 67 41 64V60Q41 57 44 57Z" />
    </>
  ),

  uniforme: () => (
    <>
      <Blob d="M22 22Q76 0 132 20Q156 54 142 102Q84 124 20 108Q2 62 22 22Z" />
      {/* camisa */}
      <K fill={C.gold} d="M54 12L34 18Q28 20 25 26L10 54L30 65L38 53V108Q70 114 102 108V53L110 65L130 54L115 26Q112 20 106 18L86 12Q70 26 54 12Z" />
      <F fill={C.green} d="M13.5 47.500L34 58.500L30 65L10 54ZM126.5 47.500L106 58.500L110 65L130 54ZM38 99Q70 105 102 99V108Q70 114 38 108Z" />
      <Shade d="M88 24Q96 60 90 110Q96 109.5 102 108V53L110 65L130 54L115 26Q112 20 106 18L94 14.500Z" opacity="0.13" />
      <L w={2.2} d="M13.5 47.500L34 58.500M126.5 47.500L106 58.500M38 99Q70 105 102 99M38 53L41 38M102 53L99 38" />
      <F fill={C.green} d="M54 12L47.5 14Q70 37 92.5 14L86 12Q70 26 54 12Z" />
      <L w={2.4} d="M47.5 14Q70 37 92.5 14" />
      <L w={8.5} d="M51 48L57 44V76M71 49Q71 44.5 77 44.500T83 49V71Q83 76 77 76T71 71Z" />
      <L w={3.6} stroke={C.paper} d="M51 48L57 44V76M71 49Q71 44.5 77 44.500T83 49V71Q83 76 77 76T71 71Z" />
      <K d="M54 12L34 18Q28 20 25 26L10 54L30 65L38 53V108Q70 114 102 108V53L110 65L130 54L115 26Q112 20 106 18L86 12Q70 26 54 12Z" />
      {/* chuteira */}
      <K w={2.8} fill={INK} d="M88 117V123H94V117M102 117V123H108V117M128 117V123H134V117M142 117V123H148V117" />
      <K fill={C.red} d="M84 116V86Q84 82 88 82L99 84Q104 85 106 89Q112 98 124 99Q152 101 154 112Q154 117 149 117H87Q84 117 84 116Z" />
      <F fill={C.paper} d="M84 110H154Q155 117 149 117H87Q84 117 84 115Z" />
      <L w={2.2} d="M84 110H154M107 99L113 92M114 102L120 95.500M121 104L126 98.500M84 92Q94 96 104 89" />
      <K d="M84 116V86Q84 82 88 82L99 84Q104 85 106 89Q112 98 124 99Q152 101 154 112Q154 117 149 117H87Q84 117 84 116Z" />
    </>
  ),

  // papel maior: 240 x 200 (fogo e vapor mudam de um quadro pro outro)
  fogao: () => (
    <>
      <Blob d="M34 34Q110 -8 206 26Q244 80 226 150Q190 196 60 186Q2 150 14 84Q18 48 34 34Z" />
      {/* chaminé */}
      <K fill={C.brick} d="M166 14H200V84H166Z" />
      <L d="M166 28H200M166 42H200M166 56H200M166 70H200M183 14V28M175 28V42M191 28V42M183 42V56M175 56V70M191 56V70M183 70V84" />
      <Shade d="M189 14H200V84H189Z" />
      <K d="M166 14H200V84H166Z" />
      <K fill={C.cream} d="M161 6H205V15H161Z" />
      {/* corpo de tijolo */}
      <K fill={C.brick} d="M28 94H212V188H28Z" />
      <L d="M28 109H212M28 124H212M28 140H212M28 156H212M28 172H212M50 94V109M80 94V109M110 94V109M140 94V109M170 94V109M198 94V109M38 109V124M142 109V124M170 109V124M198 109V124M46 124V140M204 124V140M38 140V156M206 140V156M46 156V172M138 156V172M166 156V172M194 156V172M38 172V188M152 172V188M180 172V188" />
      <Shade d="M200 94H212V188H28V180H200Z" />
      <Shade d="M28 94H212V101H28Z" opacity="0.2" />
      <K d="M28 94H212V188H28Z" />
      {/* boca do fogo com arco de tijolo */}
      <K fill={C.cream} d="M50 188V148Q50 110 90 110T130 148V188Z" />
      <L d="M50 172H62M50 154H62M53 136L64 141M63 121L71 130M78 112L81 123M102 112L99 123M117 121L109 130M127 136L116 141M130 154H118M130 172H118" />
      <K fill={C.night} d="M62 188V149Q62 122 90 122T118 149V188Z" />
      <path className="fl fl--1" d="M70 182C62 166 70 156 74 146C78 152 80 154 81 158C80 144 86 138 92 130C95 142 100 146 101 156C103 153 105 150 105 146C113 158 116 170 109 182Z" />
      <path className="fl fl--2" d="M77 182C71 172 77 164 81 158C83 163 85 165 86 167C87 158 90 154 94 148C97 158 103 164 104 170C105 176 104 179 102 182Z" />
      <path className="fl fl--3" d="M84 182C81 175 86 170 90 164C94 170 98 174 96 182Z" />
      <K w={2.6} fill={C.wood} d="M69 176L108 183Q111 186 108 189L69 184Q66 180 69 176Z" />
      <K w={2.6} fill={C.bark} d="M111 175L72 183Q69 186 72 189L111 183Q114 179 111 175Z" />
      <K d="M62 188V149Q62 122 90 122T118 149V188Z" />
      {/* forno de ferro */}
      <K fill={C.night} d="M146 114H192Q195 114 195 117V153Q195 156 192 156H146Q143 156 143 153V117Q143 114 146 114Z" />
      <F fill="none" stroke={C.cream} strokeWidth="1.6" opacity="0.6" d="M149 120H189V150H149Z" />
      <F fill={C.sun} d="M157 126H181V136H157Z" />
      <F fill="none" stroke={C.paper} strokeWidth="3" d="M161 143.500H177" />
      <L w={2.6} d="M157 126H181V136H157ZM165 126V136M173 126V136" />
      <K w={2.6} fill={C.sun} d="M193 121H199V128H193ZM193 142H199V149H193Z" />
      {/* tampo e chapa */}
      <K fill={C.cream} d="M20 84H220Q224 84 224 88V92Q224 96 220 96H20Q16 96 16 92V88Q16 84 20 84Z" />
      <Shade d="M16 91H224V92Q224 96 220 96H20Q16 96 16 92Z" />
      <K fill={C.night} d="M36 77H156V84H36Z" />
      {/* panela */}
      <K w={2.8} d="M50 58H42Q39 58 39 61V64Q39 67 42 67H51M104 58H112Q115 58 115 61V64Q115 67 112 67H103" />
      <K fill={C.green} d="M49 50H105V69Q105 77 97 77H57Q49 77 49 69Z" />
      <Shade d="M92 50H105V69Q105 77 97 77H84Q92 70 92 50Z" />
      <Glow d="M56 56V65" />
      <K fill={C.mint} d="M46 50Q47 38 77 38T108 50Z" />
      <Shade d="M88 38.500Q107 41 108 50H94Q95 43 88 38.500Z" />
      <K w={2.8} fill={C.gold} d="M72 38V34Q72 31 77 31T82 34V38Z" />
      {/* bule */}
      <K w={2.8} d="M146 50Q159 46 158 58Q157 68 147 70" />
      <K fill={C.red} d="M124 60L115 47Q113 44 117 43L121 44L129 53Z" />
      <K fill={C.red} d="M127 46H145L150 72Q150 77 145 77H127Q122 77 122 72Z" />
      <Shade d="M139 46H145L150 72Q150 77 145 77H136Q142 66 139 46Z" />
      <Glow w={2.4} d="M130 53L128 65" />
      <K w={2.8} fill={C.red} d="M126 46Q127 39 136 39T146 46Z" />
      <K w={2.6} fill={C.gold} d={ring(136, 36.5, 3)} />
      {/* pilha de lenha */}
      {[[206, 181], [226, 181], [216, 165]].map(([x, y]) => (
        <g key={x}>
          <K fill={C.wood} d={ring(x, y, 10)} />
          <L d={`M${x - 5} ${y}a5 5 0 1 1 5 5M${x - 1} ${y}a1.5 1.5 0 1 1 1.5 1.5`} />
        </g>
      ))}
      <g className="fogao__steam">
        <path className="st st--1" d="M66 26q-6 -7 0 -13t0 -13" />
        <path className="st st--2" d="M86 26q-6 -7 0 -13t0 -13" />
        <path className="st st--3" d="M113 37q-5 -6 0 -11t0 -11" />
      </g>
    </>
  ),
}

export const PAPEL = { fogao: [240, 200] }
export default ART
