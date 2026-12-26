import { useEffect, useRef } from 'react'
import { ANTES_PHOTOS } from '../data/photos'
import { srcSetOf } from '../lib/img'
import { C, K, L, F, Shade, Glow, Blob, ring } from './sketch-parts'
import './Romance.css'

/*
  Dois blocos que deixam a vibe mais "nossa" (só aparecem se a vibe tiver os dados no trip.js):
   - Unique: o detalhe que só aquele lugar tem — desenho animado (fogo e vapor) + foto
   - AntesDepois: foto antiga da galera ao lado do lugar vazio, "a próxima foto é aqui"
*/

// liga a classe "is-on" só enquanto o desenho está na tela (as animações CSS dependem dela)
function useOnScreen() {
  const ref = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => ref.current?.classList.toggle('is-on', e.isIntersecting))
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return ref
}

// fogão a lenha desenhado em camadas: o fogo tremula, a panela e o bule soltam vapor
function Fogao() {
  const ref = useOnScreen()
  return (
    <svg className="fogao" viewBox="0 0 240 200" strokeLinecap="round" strokeLinejoin="round" ref={ref} aria-hidden="true">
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
    </svg>
  )
}

// telão no meio do mato: o feixe do projetor pisca, a tela brilha e as luzinhas piscam
function Telao() {
  const ref = useOnScreen()
  return (
    <svg className="telao art" viewBox="0 0 240 200" ref={ref} aria-hidden="true">
      <g className="art__fill">
        <path className="f2 telao__glow" d="M72 42 H188 V118 H72Z" transform="translate(4 3)" />
        <path className="f1" d="M6 190 L32 112 L58 190Z M200 190 L222 120 L244 190Z" transform="translate(4 3)" />
      </g>
      <path className="telao__beam" d="M126 168 L72 118 H188 L138 168Z" />
      <g className="art__ink">
        <path pathLength="1" d="M70 40 H190 V120 H70Z" />
        <path pathLength="1" d="M70 40 V190 M190 40 V190 M70 40 L56 30 M190 40 L204 30" />
        <path pathLength="1" d="M82 110 L104 82 L120 98 L140 72 L178 110" />
        <circle pathLength="1" cx="164" cy="60" r="7" />
        <path pathLength="1" d="M6 190 L32 112 L58 190Z M32 190 V198 M20 160 H44 M14 176 H50" />
        <path pathLength="1" d="M200 190 L222 120 L244 190Z M222 190 V198 M210 160 H234 M206 176 H238" />
        <path pathLength="1" d="M118 168 H146 V184 H118Z" />
        <circle pathLength="1" cx="124" cy="162" r="6" />
        <circle pathLength="1" cx="140" cy="162" r="6" />
        <path pathLength="1" d="M84 196 Q84 182 96 182 Q108 182 108 196 M156 196 Q156 182 168 182 Q180 182 180 196" />
        <circle pathLength="1" cx="96" cy="174" r="7" />
        <circle pathLength="1" cx="168" cy="174" r="7" />
        <path pathLength="1" d="M10 22 Q40 40 70 30 M190 30 Q220 40 236 22" />
      </g>
      <g className="telao__lights">
        <circle className="tw" cx="22" cy="28" r="3" />
        <circle className="tw tw--2" cx="40" cy="34" r="3" />
        <circle className="tw tw--3" cx="56" cy="33" r="3" />
        <circle className="tw tw--2" cx="206" cy="33" r="3" />
        <circle className="tw" cx="222" cy="30" r="3" />
      </g>
      <g className="telao__stars">
        <path className="tw tw--3" d="M120 10 v8 M116 14 h8" />
        <path className="tw" d="M30 64 v6 M27 67 h6" />
        <path className="tw tw--2" d="M214 74 v6 M211 77 h6" />
      </g>
    </svg>
  )
}

const ART = { fogao: Fogao, telao: Telao }

export function Unique({ u }) {
  const Art = ART[u.art] || Fogao
  return (
    <section className="uq" aria-label={u.title}>
      <div className="uq__copy">
        <p className="uq__kicker hand">{u.kicker}</p>
        <h4 className="uq__title display">{u.title}</h4>
        <p className="uq__text">{u.text}</p>
      </div>
      <div className="uq__art">
        <Art />
        <figure className="polaroid uq__photo">
          <span className="tape" style={{ top: -12, left: '50%', transform: 'translateX(-50%) rotate(4deg)' }} />
          <img src={u.photo.src} srcSet={srcSetOf(u.photo.src)} sizes="(min-width: 900px) 280px, 44vw" alt={u.photo.note} loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>
  )
}

export function AntesDepois({ s }) {
  return (
    <section className="ad" aria-label={s.title}>
      <p className="ad__kicker hand">{s.kicker}</p>
      <h4 className="ad__title display">{s.title}</h4>
      <div className="ad__pair">
        <div className="ad__stack">
          {(ANTES_PHOTOS.length ? ANTES_PHOTOS : [null]).map((old, i) => (
            <figure className="polaroid ad__pic ad__pic--before" key={old?.src || 'vazio'}>
              {i === 0 && <span className="ad__tag hand">antes</span>}
              {old ? (
                <img src={old.src} alt={old.note} loading="lazy" decoding="async" />
              ) : (
                <span className="ad__empty">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5h3l1.6-2.2h6.8L17 8.5h3v10H4z" /><circle cx="12" cy="13.3" r="3.3" /></svg>
                  {s.before}
                </span>
              )}
            </figure>
          ))}
        </div>
        <svg className="ad__arrow" viewBox="0 0 80 40" aria-hidden="true">
          <path pathLength="1" d="M4 26 Q30 2 66 18" />
          <path pathLength="1" d="M56 8 L68 18 L54 26" />
        </svg>
        <figure className="polaroid ad__pic ad__pic--after">
          <span className="ad__tag hand">jan/27</span>
          <img src={s.after.src} srcSet={srcSetOf(s.after.src)} sizes="(min-width: 900px) 360px, 44vw" alt={s.after.note} loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>
  )
}
