import { TRIP, PLAN, caixa, planoPara } from '../data/trip'
import { ScrollTrigger } from '../lib/gsap'
import './Plano.css'

const brl = (n) => 'R$ ' + Math.round(n).toLocaleString('pt-BR')

// Conta aberta: fechada por padrão, abre no botão. Acompanha o número de pessoas escolhido no caixa.
export default function Plano({ budget, n }) {
  const p = planoPara(budget, n)
  const total = caixa(n)
  const item = (key) => budget.items.find((it) => it.key === key).max

  // parte de cada R$ 300: rateio proporcional; a comida fica com o resto, então a soma fecha certinho
  const parte = (v) => Math.round((v / total) * TRIP.price)
  const fixos = [
    ['Hospedagem', parte(item('host'))],
    ['Transporte', parte(item('trans'))],
    ['Futsabão', parte(p.fut)],
  ]
  const partes = [...fixos, ['Comida, bebida e imprevisto', TRIP.price - fixos.reduce((s, [, v]) => s + v, 0)]]

  // o que já saiu nesse cenário, na mesma ordem de PLAN.cuts
  const saiu = [!!p.churras, !p.fut, p.churras === PLAN.semChurras]
  const falta = p.sobra < 0

  return (
    // abrir muda a altura da página: os gatilhos de rolagem de baixo precisam medir de novo
    <details className="plano" onToggle={() => ScrollTrigger.refresh()}>
      <summary>ver tudo discriminado</summary>
      <div className="plano__in">
        <p className={`plano__head ${falta ? 'is-short' : ''}`}>
          Com <b>{n} pessoas</b>:{' '}
          {falta
            ? `ainda faltam ${brl(-p.sobra)}, mesmo cortando tudo que dá.`
            : `${p.fut ? 'tem futsabão' : 'sem futsabão'}, ${p.churras === PLAN.semChurras ? 'sem churrasco' : p.churras ? 'churrasco mais simples' : 'churrasco completo'}.`}
        </p>

        <div className="plano__partes">
          <h3 className="hand">pra onde vão os teus {brl(TRIP.price)}</h3>
          <table>
            <tbody>
              {partes.map(([nome, v]) => (
                <tr key={nome}><th scope="row">{nome}</th><td>{v ? brl(v) : 'fora'}</td></tr>
              ))}
            </tbody>
          </table>

        </div>

        <div className="plano__comida">
          <h3 className="hand">a comida da galera toda</h3>
          <p className="plano__est">Os preços da comida são estimativas: pode dar mais ou menos.</p>
          <table>
            <tbody>
              {p.meals.map((m) => (
                <tr key={m.key}><th scope="row">{m.label}<small>uns {brl(m.pp)} por pessoa</small></th><td>{brl(m.pp * n)}</td></tr>
              ))}
              <tr className="plano__sum"><th scope="row">Comida e bebida</th><td>{brl(p.food)}</td></tr>
              {!falta && <tr className="plano__sum"><th scope="row">Sobra pra imprevisto</th><td>{brl(p.sobra)}</td></tr>}
            </tbody>
          </table>

        </div>

        <div className="plano__cortes">
          <h3 className="hand">se faltar dinheiro, sai nesta ordem</h3>
          <ol>
            {PLAN.cuts.map((c, i) => (
              <li key={c} className={saiu[i] ? 'is-out' : ''}>{c}{saiu[i] && <em> (já saiu com {n})</em>}</li>
            ))}
          </ol>

        </div>

        <div className="plano__fim">
          <p className="plano__back">A sobra volta igualmente para todos que pagaram.</p>
          <p className="plano__fine">Transporte e futsabão também ainda não foram cotados.</p>
        </div>
      </div>
    </details>
  )
}
