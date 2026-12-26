import { useEffect, useRef } from 'react'

// liga a classe "is-on" só enquanto o desenho está na tela (as animações CSS dependem dela)
export function useOnScreen() {
  const ref = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => ref.current?.classList.toggle('is-on', e.isIntersecting))
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return ref
}
