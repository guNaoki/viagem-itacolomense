import { useRef } from 'react'
import { useTrip } from '../lib/trip-context'
import { gsap, useGSAP, reduceMotion, drawIn } from '../lib/gsap'
import { useReveal } from '../lib/useReveal'
import Mural from './Mural'
import Sketch from './Sketch'
import { Unique, AntesDepois } from './Romance'
import Icon from './Icons'
import Glance from './Glance'
import './Chacara.css'

function Detail({ v }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      if (reduceMotion()) return
      gsap.from('.vd__head > *', { y: 30, autoAlpha: 0, stagger: 0.07, duration: 0.9, delay: 0.2 })
      gsap.from('.mural__item', { y: 120, rotate: (i) => (i % 2 ? 14 : -14), autoAlpha: 0, stagger: 0.07, duration: 1.1, delay: 0.3, ease: 'back.out(1.3)' })
      gsap.from('.vd__reveal', { y: 24, autoAlpha: 0, stagger: 0.08, duration: 0.8, delay: 0.5 })
      // desenhos: o contorno se traça e a cor entra; no fim limpa o tracejado, pra emenda ficar perfeita
      const sketch = (box, trigger) => {
        const scrollTrigger = { trigger, start: 'top 85%', once: true }
        drawIn(`${box} .k`, { duration: 1.1, stagger: { amount: 0.7 }, clearProps: 'strokeDasharray,strokeDashoffset', scrollTrigger })
        gsap.from(`${box} .k`, { fillOpacity: 0, duration: 0.5, delay: 0.7, clearProps: 'fillOpacity', scrollTrigger })
        gsap.from(`${box} .x`, { opacity: 0, duration: 0.6, delay: 0.9, clearProps: 'opacity', scrollTrigger })
      }
      gsap.from('.rola__item', { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.8, scrollTrigger: { trigger: '.rola', start: 'top 85%', once: true } })
      sketch('.gl__bag', '.gl__bag')
      sketch('.rola', '.rola')
      sketch('.fogao', '.fogao')
      // detalhe único e antes/depois: o texto sobe, as polaroids caem girando, o desenho se traça
      gsap.utils.toArray('.uq, .ad').forEach((el) => {
        const t = { trigger: el, start: 'top 78%', once: true }
        gsap.from(el.querySelectorAll('.uq__copy > *, .ad__kicker, .ad__title'), { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.9, scrollTrigger: t })
        gsap.from(el.querySelectorAll('.polaroid'), { y: 70, rotate: (i) => (i % 2 ? 12 : -12), autoAlpha: 0, stagger: 0.18, duration: 1.1, delay: 0.2, ease: 'back.out(1.4)', scrollTrigger: t })
      })
      drawIn('.art__ink > *, .ad__arrow path', { duration: 1.4, stagger: 0.04, scrollTrigger: { trigger: '.ad', start: 'top 75%', once: true } })
    },
    { scope: ref },
  )
  return (
    <div className="vd" ref={ref}>
      <header className="vd__head">
        <h3 className="vd__name display">{v.name}</h3>
        <p className="vd__place">{v.place} — <span className="hand">{v.kicker}</span></p>
      </header>

      <Mural photos={v.photos} layout="feature" />
      <p className="vd__hint hand vd__reveal" aria-hidden="true">toca na foto pra ver grande</p>

      <Glance />

      <div className="rola">
        <h4 className="vd__h hand">o que rola</h4>
        <ul className="rola__list">
          {v.doing.map((d) => (
            <li key={d.t} className="rola__item">
              <Sketch art={d.art} />
              <span className="rola__t hand">{d.t}</span>
            </li>
          ))}
        </ul>
      </div>

      {v.unique && <Unique u={v.unique} />}

      <a className="btn vd__link" href={v.link} target="_blank" rel="noopener noreferrer">
        {v.linkLabel}
        <span className="btn__dot"><Icon name="out" size={18} /></span>
      </a>

      {v.story && <AntesDepois s={v.story} />}
    </div>
  )
}

export default function Chacara() {
  const { v } = useTrip()
  const scope = useRef(null)
  useReveal(scope)

  return (
    <section className="sec picker" id="chacara" ref={scope}>
      <div className="wrap">
        <p className="eyebrow">a nossa casa</p>
        <Detail v={v} />
      </div>
    </section>
  )
}
