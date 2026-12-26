import { useRef } from 'react'
import { gsap, SplitText, useGSAP, reduceMotion } from '../lib/gsap'
import { useFitText } from '../lib/useFitText'
import './Hero.css'

export default function Hero() {
  const scope = useRef(null)
  const jan = useRef(null)
  useFitText(jan, { max: 130, ratio: 0.93 })

  // entrada cinematográfica (espera as fontes pra cortar as letras no lugar certo)
  useGSAP(
    (ctx, contextSafe) => {
      if (reduceMotion()) return
      gsap.set('.hero__title', { autoAlpha: 0 })
      let started = false
      const intro = contextSafe(() => {
        if (started) return
        started = true
        gsap.set('.hero__title', { autoAlpha: 1 })
        const split = SplitText.create(jan.current, { type: 'words,chars', charsClass: 'schar', mask: 'chars' })
        gsap
          // no fim da entrada desfaz o split: o texto volta a ser texto normal, sem máscara nenhuma
          .timeline({ delay: 0.1, onComplete: () => split.revert() })
          .from(split.chars, { yPercent: 115, rotate: 10, duration: 1.3, stagger: 0.05, ease: 'expo.out' })
          .from('.hero__kicker', { y: 20, autoAlpha: 0, rotate: -8, duration: 0.8 }, '-=1.1')
      })
      // a entrada começa quando a tela de carregamento sai
      const fallback = setTimeout(intro, 4500)
      ;(window.__appReady || document.fonts?.ready || Promise.resolve()).then(() => {
        clearTimeout(fallback)
        requestAnimationFrame(intro)
      })

      // parallax leve do título ao rolar
      gsap.to('.hero__title', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: scope.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope },
  )

  return (
    <section className="hero" id="topo" ref={scope}>
      <div className="wrap hero__wrap">
        <h1 className="hero__title">
          <span className="hero__kicker hand">a galera convoca:</span>
          <span className="hero__fit">
            <span className="display hero__jan" ref={jan}>Janeiro <em>2027</em></span>
          </span>
        </h1>
      </div>
    </section>
  )
}
