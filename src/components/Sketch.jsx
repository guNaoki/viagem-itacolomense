import { useOnScreen } from '../lib/useOnScreen'
import './Sketch.css'

/*
  Desenhos à mão (nanquim + lápis de cor). Cada arquivo tem 3 quadros quase iguais lado a lado:
  passando devagar de um pro outro, a linha treme como num caderno animado (só com o desenho na tela).
  Quem desenha é scripts/desenhos/ (esboço em arte.jsx, passado a limpo por gerar.mjs).
*/
const PAPEL = { fogao: [250, 210] }

export default function Sketch({ art }) {
  const ref = useOnScreen()
  const [w, h] = PAPEL[art] || [170, 140]
  return (
    <span className="sketch" ref={ref} style={{ aspectRatio: `${w} / ${h}` }} aria-hidden="true">
      <img src={`/img/desenhos/${art}.webp`} alt="" loading="lazy" decoding="async" width={w * 3} height={h} />
    </span>
  )
}
