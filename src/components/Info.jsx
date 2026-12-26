import { useRef } from 'react'
import { TRIP } from '../data/trip'
import { useReveal } from '../lib/useReveal'
import Countdown from './Countdown'
import Mbapeso from './Mbapeso'
import './Info.css'

// "Antes de ir": contagem regressiva e as respostas rápidas (texto em TRIP.info)
export default function Info() {
  const scope = useRef(null)
  useReveal(scope)
  return (
    <section className="sec info" id="info" ref={scope}>
      <div className="wrap">
        <p className="eyebrow">antes de ir</p>
        <h2 className="display h2" data-split>
          O que tu precisa <em>saber</em>
        </h2>
        <div className="info__top">
          <Countdown />
          <Mbapeso caption="o Mbapeso tá dentro" className="mbapeso--info" />
        </div>
        <dl className="info__list">
          {TRIP.info.map((i) => (
            <div className="info__item" key={i.q} data-rise>
              <dt className="display">{i.q}</dt>
              <dd>{i.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
