import { useEffect, useRef, useState } from 'react'
import { TRIP } from '../data/trip'
import { useVotes, keyOf, PRESENCE, PREVIEW } from '../lib/votes'
import { scrollToEl } from '../lib/scroll'
import Doodle from './Doodle'
import './Confirma.css'

/*
  Confirmação de presença, logo na primeira tela:
   1) Bilhete: a viagem em cima do picote; embaixo, uma coisa por vez: "tu vai?" -> nome -> carimbo
   2) Folha "quem vai": um nome por linha, a próxima linha é a tua, e os "talvez" no fim
  Só "tô dentro" conta pra meta (12). Mínimo 9, sem teto: passou de 12, a folha cresce.
*/
const { min: MIN, base: GOAL } = TRIP.people
const plural = (n) => (n > 1 ? 'm' : '')

// o que aparece depois do carimbo
const AFTER = {
  in: (place) => (place > GOAL ? `Lugar ${place}` : `Lugar ${place} de ${GOAL}`),
  maybe: () => 'Decidiu? Muda aqui.',
  out: () => 'Se der, é só mudar.',
}

function Bilhete({ status, people, myName, mine, vote }) {
  const [step, setStep] = useState('') // '' = segue a planilha | ask | name
  const [presence, setPresence] = useState('')
  const [name, setName] = useState(myName)
  const [state, setState] = useState('') // '' | saving | error
  const [fresh, setFresh] = useState(false) // acabou de responder: o carimbo bate
  const input = useRef(null)
  const answered = mine && PRESENCE[mine.presence]
  const now = step || (answered ? 'done' : 'ask')

  const pick = (id) => {
    setPresence(id)
    setState('')
    setStep('name')
  }
  useEffect(() => {
    if (step === 'name') input.current?.focus({ preventScroll: true })
  }, [step])

  const send = async (e) => {
    e.preventDefault()
    const who = name.trim().slice(0, 40)
    if (!who || state === 'saving') return
    setState('saving')
    // quem já tinha votado nas chácaras não perde o voto antigo
    const old = people.find((p) => keyOf(p.name) === keyOf(who))
    const ok = await vote({ name: who, presence, votes: old?.votes || {} })
    setState(ok ? '' : 'error')
    if (ok) {
      setFresh(true)
      setStep('')
    }
  }

  // quem já respondeu neste celular: espera a planilha antes de perguntar de novo
  if (status === 'loading' && myName && !step)
    return <div className="bil__stub"><p className="bil__wait hand">procurando teu nome na lista…</p></div>

  if (now === 'done') {
    const place = people.filter((p) => p.presence === 'in').findIndex((p) => keyOf(p.name) === keyOf(mine.name)) + 1
    return (
      <div className="bil__stub bil__stub--done" aria-live="polite">
        <div className="bil__who">
          <p className="bil__lbl">passageiro</p>
          <p className="bil__name hand">{mine.name}</p>
          <p className="bil__after">{AFTER[mine.presence](place)}</p>
        </div>
        <p className={`stamp stamp--${mine.presence} ${fresh ? 'is-fresh' : ''}`}>{PRESENCE[mine.presence]}</p>
        <button type="button" className="bil__link" onClick={() => setStep('ask')}>mudar minha resposta</button>
      </div>
    )
  }

  if (now === 'name')
    return (
      <form className="bil__stub bil__step" onSubmit={send} key="name">
        <label className="bil__ask display" htmlFor="bil-nome">{presence === 'in' ? 'Boa! E teu nome?' : 'E teu nome?'}</label>
        <input
          id="bil-nome"
          ref={input}
          className="bil__input"
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            setState('')
          }}
          placeholder="como a galera te chama"
          maxLength={40}
          autoComplete="given-name"
          enterKeyHint="done"
          required
        />
        <p className="bil__hint">{presence === 'in' ? TRIP.notes.confirm : 'Teu nome e tua resposta aparecem pra galera.'}</p>
        <button type="submit" className="opt opt--send" disabled={state === 'saving'}>
          {state === 'saving' ? 'mandando…' : `Confirmar: ${PRESENCE[presence]}`}
        </button>
        {state === 'error' && <p className="bil__err" role="alert">Não foi. Confere a internet e tenta de novo.</p>}
        <button type="button" className="bil__link" onClick={() => setStep('ask')}>trocar resposta</button>
      </form>
    )

  return (
    <div className="bil__stub bil__step" key="ask">
      <p className="bil__ask display">E aí, tu vai?</p>
      <div className="bil__opts">
        {Object.entries(PRESENCE).map(([id, label]) => (
          <button key={id} type="button" className={`opt opt--${id}`} onClick={() => pick(id)}>{label}</button>
        ))}
      </div>
      {step === 'ask' && answered && <button type="button" className="bil__link" onClick={() => setStep('')}>deixa como tá</button>}
    </div>
  )
}

function Folha({ people, mine, status }) {
  const ins = people.filter((p) => p.presence === 'in')
  const maybe = people.filter((p) => p.presence === 'maybe')
  const n = ins.length
  const isMe = (p) => mine && keyOf(p.name) === keyOf(mine.name)
  const invite = !mine || mine.presence === 'maybe' // ainda dá pra convidar pra próxima linha
  const lines = Math.max(GOAL, n + (invite ? 1 : 0))
  let msg
  if (n < MIN) msg = <>falta{plural(MIN - n)} <b>{MIN - n}</b> pro mínimo ({MIN}) e <b>{GOAL - n}</b> pra fechar {GOAL}</>
  else if (n < GOAL) msg = <>já dá pra ir! falta{plural(GOAL - n)} <b>{GOAL - n}</b> pra fechar {GOAL}</>
  else msg = <>fechou {GOAL}! e quem quiser ainda pode vir</>

  return (
    <div className="folha">
      <span className="tape" style={{ top: -12, left: '38%', transform: 'rotate(-3deg)' }} />
      <div className="folha__top">
        <h2 className="folha__h display">Quem vai</h2>
        {status !== 'loading' && <p className="folha__n"><b>{n}</b> {n > GOAL ? 'dentro' : `de ${GOAL}`}</p>}
      </div>
      <ol className="folha__list">
        {Array.from({ length: lines }, (_, i) => {
          const p = ins[i]
          if (p) return <li key={i} className={isMe(p) ? 'is-me' : ''}><span className="hand" title={p.name}>{p.name}</span></li>
          if (i === n && invite && status !== 'loading')
            return (
              <li key={i} className="is-next">
                <button type="button" className="hand" onClick={() => scrollToEl('#bilhete', { offset: -70 })}>{mine ? 'e tu?' : 'teu nome aqui'}</button>
              </li>
            )
          return <li key={i} />
        })}
      </ol>
      <p className="folha__msg">{status === 'loading' ? 'carregando a lista…' : msg}</p>
      {maybe.length > 0 && (
        <div className="folha__maybe">
          <h3 className="folha__h3 hand">no talvez ({maybe.length})</h3>
          <ul className="folha__list">
            {maybe.map((p, i) => <li key={i} className={isMe(p) ? 'is-me' : ''}><span className="hand" title={p.name}>{p.name}</span></li>)}
          </ul>
        </div>
      )}
    </div>
  )
}

export default function Confirma() {
  const ref = useRef(null)
  const votes = useVotes(ref)
  const { people, status, mine } = votes
  const t = TRIP.ticket

  return (
    <section className="confirma" id="votacao" ref={ref} aria-label="Confirmar presença">
      <div className="wrap vot">
        <div className="bil" id="bilhete">
          <div className="bil__main">
            <img className="bil__photo" src={t.photo} alt={t.alt} width="640" height="480" fetchPriority="high" />
            <div className="bil__info">
              <div className="bil__route">
                <p><span className="bil__lbl">de</span><b className="display">{t.from}</b></p>
                <Doodle type="arrow" stroke={2.6} draw={false} />
                <p><span className="bil__lbl">pra</span><b className="display">{t.to}</b></p>
              </div>
              <dl className="bil__cells">
                {t.cells.map(([k, v]) => <div key={k}><dt className="bil__lbl">{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </div>
          </div>
          <Bilhete {...votes} />
        </div>
        <div className="vot__side">
          {PREVIEW && (
            <p className="vot__preview">
              <b>prévia:</b> a planilha ainda não está ligada. As respostas de "Exemplo" são de mentira e a tua fica só neste aparelho.
            </p>
          )}
          {status === 'error' ? (
            <p className="vot__preview">não deu pra carregar a lista agora. Tenta de novo daqui a pouco.</p>
          ) : (
            <Folha people={people} mine={mine} status={status} />
          )}
        </div>
      </div>
    </section>
  )
}
