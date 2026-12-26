import { useEffect, useState } from 'react'
import { scrollToEl, onScrollY } from '../lib/scroll'
import { ScrollTrigger, useGSAP } from '../lib/gsap'
import Icon from './Icons'
import './Dock.css'

const SECTIONS = [
  { id: 'votacao', label: 'Confirmar', icon: 'check' },
  { id: 'chacara', label: 'Chácara', icon: 'home' },
  { id: 'jornada', label: 'Roteiro', icon: 'sun' },
  { id: 'rota', label: 'Estrada', icon: 'car' },
  { id: 'caixa', label: 'Caixa', icon: 'coin' },
]

// Barra de baixo: um botão por seção, tudo à mão, sem menu.
export default function Dock() {
  const [shown, setShown] = useState(false)
  const [active, setActive] = useState('')

  useGSAP(() => {
    SECTIONS.forEach(({ id }) =>
      ScrollTrigger.create({
        trigger: '#' + id,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (s) => setActive((a) => (s.isActive ? id : a === id ? '' : a)),
      }),
    )
  }, [])

  // aparece assim que começa a rolar (na primeira tela ficaria em cima do botão de confirmar)
  useEffect(() => onScrollY((y) => setShown(y > 60)), [])

  return (
    <nav className={`dock ${shown ? 'is-shown' : ''}`} aria-label="Seções">
      {SECTIONS.map((s) => (
        <button key={s.id} type="button" className="dock__item" aria-current={active === s.id || undefined} onClick={() => scrollToEl('#' + s.id, { offset: -40 })}>
          <Icon name={s.icon} size={22} />
          {s.label}
        </button>
      ))}
    </nav>
  )
}
