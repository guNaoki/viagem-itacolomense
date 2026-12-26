import { TRIP } from '../data/trip'
import Countdown from './Countdown'
import Icon from './Icons'
import Sketch from './Sketch'
import './Glance.css'

// "Tudo num olhar": os quatro dias, os números e o que levar (conteúdo em TRIP.glance)
export default function Glance() {
  const g = TRIP.glance
  return (
    <div className="gl" id="info">
      <Countdown />

      <ol className="gl__days">
        {g.days.map((d) => (
          <li key={d.n}>
            <span className="gl__date">
              <span className="hand">{d.d}</span>
              <b className="display">{d.n}</b>
            </span>
            <span className="gl__icon"><Icon name={d.icon} size={20} /></span>
            <span className="gl__what">
              <b className="display">{d.t}</b>
              <span>{d.s}</span>
            </span>
          </li>
        ))}
      </ol>

      <ul className="gl__facts">
        {g.facts.map((x) => (
          <li key={x.t}>
            <b className="display">{x.big}</b>
            <span className="hand">{x.t}</span>
          </li>
        ))}
      </ul>

      <h4 className="gl__h hand">na mala</h4>
      <ul className="gl__bag">
        {g.bag.map((x) => (
          <li key={x.t}>
            <Sketch art={x.art} />
            <span className="hand">{x.t}</span>
          </li>
        ))}
      </ul>
      <p className="gl__note">{g.note}</p>
    </div>
  )
}
