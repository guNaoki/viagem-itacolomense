import { useEffect, useRef, useState } from 'react'
import { scrollToEl, onScrollY } from '../lib/scroll'
import { ScrollTrigger, useGSAP } from '../lib/gsap'
import './Dock.css'

const SECTIONS = [
  { id: 'topo', label: 'Início' },
  { id: 'votacao', label: 'Confirmar' },
  { id: 'info', label: 'Antes de ir' },
  { id: 'chacara', label: 'A chácara' },
  { id: 'jornada', label: 'O fim de semana' },
  { id: 'rota', label: 'A estrada' },
  { id: 'caixa', label: 'O caixa' },
]

// Navbar inferior: botão de confirmar + menu de seções.
export default function Dock() {
  const [shown, setShown] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('topo')

  useGSAP(() => {
    SECTIONS.forEach(({ id }) =>
      ScrollTrigger.create({
        trigger: '#' + id,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (s) => s.isActive && setActive(id),
      }),
    )
  }, [])

  useEffect(() => {
    const h = innerHeight * 0.55
    return onScrollY((y) => setShown(y > h))
  }, [])

  useEffect(() => {
    if (!open) return
    const close = (e) => !e.target.closest('.dock') && setOpen(false)
    addEventListener('pointerdown', close)
    return () => removeEventListener('pointerdown', close)
  }, [open])

  return (
    <nav className={`dock ${shown ? 'is-shown' : ''}`} aria-label="Confirmar e seções">
      {open && (
        <ul className="dock__sheet">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                className={active === s.id ? 'is-active' : ''}
                onClick={() => {
                  setOpen(false)
                  scrollToEl('#' + s.id, { offset: s.id === 'topo' ? 0 : -40 })
                }}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="dock__bar">
        <button type="button" className="dock__go" onClick={() => scrollToEl('#votacao', { offset: -60 })}>
          Confirmar presença
        </button>
        <button type="button" className="dock__menu" aria-expanded={open} aria-label="Seções" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}
