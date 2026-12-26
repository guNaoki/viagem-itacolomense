import { useEffect, useState } from 'react'
import { scrollToEl, onScrollY } from '../lib/scroll'
import './TopBar.css'

// Topo enxuto: só a marca. O dia/noite é automático (acompanha a jornada)
// e o trajeto da jornada gruda na mesma linha, à direita da marca.
export default function TopBar() {
  // na primeira tela o título já diz tudo: a marca só entra depois de rolar
  const [shown, setShown] = useState(false)
  useEffect(() => onScrollY((y) => setShown(y > 120)), [])
  return (
    <header className={`top ${shown ? 'is-shown' : ''}`}>
      <a
        href="#topo"
        className="top__mark"
        onClick={(e) => {
          e.preventDefault()
          scrollToEl('#topo', { offset: 0 })
        }}
      >
        jan<i>/</i>27
      </a>
    </header>
  )
}
