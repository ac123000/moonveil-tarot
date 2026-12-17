import { useEffect, useRef, useState } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { CARDS } from '../lib/cards.js'
import { CARDS_ZH } from '../lib/cards-zh.js'
import { TEXT, TOPICS } from './text.jsx'

function firstLanguage() {
  try {
    const saved = localStorage.getItem('moonveil-lang')
    if (saved in TEXT) return saved
  } catch {
    // Storage can be blocked; use the browser language.
  }
  return navigator.language?.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

function randomInt(max) {
  const limit = Math.floor(2 ** 32 / max) * max
  const buf = new Uint32Array(1)
  do crypto.getRandomValues(buf)
  while (buf[0] >= limit)
  return buf[0] % max
}

function shuffledDeck() {
  const deck = CARDS.map((c) => ({ id: c.id, name: c.name, reversed: randomInt(2) === 1 }))
  for (let i = deck.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}

async function post(path, body, t) {
  let res
  try {
    res = await fetch(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
  } catch {
    throw new Error(t.offline)
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || t.failed)
  return data
}

const Card = ({ card, name, t }) => (
  <img className={`card-face ${card.reversed ? 'reversed' : ''}`} src={`/cards/${card.id}.webp`} width="300" height="527" alt={t.cardAlt(name, card.reversed ? t.reversed : t.upright)} />
)

const Slots = ({ cards, nameOf, t }) => (
  <div className="slots">
    {t.positions.map((p, i) => (
      <figure key={p}>
        {cards[i] ? <Card card={cards[i]} name={nameOf(cards[i])} t={t} /> : <div className="slot-empty" aria-hidden="true">✦</div>}
        <figcaption>{p}</figcaption>
      </figure>
    ))}
  </div>
)

const Section = ({ label, note, art, title, as: H = 'h2', children, headingRef }) => (
  <section className="step">
    <aside>
      <p className="step-label">{label}</p>
      <p className="step-note">{note}</p>
      {art}
    </aside>
    <div className="step-body">
      <H ref={headingRef} tabIndex={-1}>{title}</H>
      {children}
    </div>
  </section>
)

export default function App() {
  const [lang, setLang] = useState(firstLanguage)
  const [stage, setStage] = useState('ask')
  const [question, setQuestion] = useState('')
  const [topic, setTopic] = useState('')
  const [directions, setDirections] = useState([])
  const [direction, setDirection] = useState(null)
  const [deck, setDeck] = useState(shuffledDeck)
  const [drawn, setDrawn] = useState([])
  const [reading, setReading] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const heading = useRef(null)
  const run = useRef(0) // answers from an abandoned reading are ignored
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    window.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }, [stage])

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title = TEXT[lang].title
  }, [lang])

  const t = TEXT[lang]
  const nameOf = (c) => (lang === 'zh' ? CARDS_ZH[c.id].name : c.name)
  const quoted = question.trim() || t.topics[topic] || ''
  const cards = drawn.map((i) => deck[i])

  function pickLanguage(next) {
    run.current++ // drop any answer still arriving in the other language
    setBusy(false)
    setError('')
    setLang(next)
    try {
      localStorage.setItem('moonveil-lang', next)
    } catch {
      // The choice still applies to this visit.
    }
  }
  function goTo(next) {
    run.current++
    setBusy(false)
    setError('')
    setStage(next)
  }
  function redraw() {
    setDeck(shuffledDeck())
    setDrawn([])
    setError('')
  }
  function restart() {
    setQuestion('')
    setTopic('')
    setDirections([])
    setDirection(null)
    setReading(null)
    redraw()
    goTo('ask')
  }

  async function request(path, body, done) {
    if (busy) return
    const id = ++run.current
    setBusy(true)
    setError('')
    try {
      const data = await post(path, { ...body, lang }, t)
      if (id !== run.current) return
      if (data.support) setStage('support')
      else done(data)
    } catch (err) {
      if (id === run.current) setError(err.message)
    } finally {
      if (id === run.current) setBusy(false)
    }
  }

  const begin = (e) => {
    e.preventDefault()
    request('/api/directions', { question, topic }, (d) => {
      setDirections(d.directions)
      setStage('direction')
    })
  }
  const read = () =>
    request('/api/reading', { question, topic, direction: direction.title, directionDetail: direction.detail, cards: cards.map(({ id, reversed }) => ({ id, reversed })) }, (d) => {
      setReading(d)
      setStage('reading')
    })
  const choose = (d) => {
    setDirection(d)
    redraw()
    goTo('draw')
  }

  const active = { ask: 0, direction: 1, draw: 2, reading: 2 }[stage]

  return (
    <div className="page">
      <header>
        <button className="brand" onClick={restart} aria-label={t.home}>
          <span className="seal" aria-hidden="true">✦</span>{t.brand}
        </button>
        {stage === 'ask' ? (
          <div className="lang" role="group" aria-label={t.language}>
            <button lang="zh-CN" aria-pressed={lang === 'zh'} onClick={() => pickLanguage('zh')}>中文</button>
            <button lang="en" aria-pressed={lang === 'en'} onClick={() => pickLanguage('en')}>English</button>
          </div>
        ) : (
          <button className="link" onClick={restart}>{t.restart}</button>
        )}
      </header>

      <main>
        {stage === 'ask' && (
          <div className="hero"><img src="/hero.webp" width="1494" height="796" alt={t.hero} /></div>
        )}
        {stage !== 'support' && (
          <ol className="progress">
            {t.steps.map((s, i) => (
              <li key={s} aria-current={i === active ? 'step' : undefined}><span>{i + 1}</span>{s}</li>
            ))}
          </ol>
        )}

        {stage === 'ask' && (
          <Section label={t.ask.label} note={t.ask.note} art={<img className="plate" src="/hero-card.webp" width="655" height="940" alt={t.hero} />} title={t.ask.title} as="h1" headingRef={heading}>
            <p className="lead">{t.ask.lead}</p>
            <form onSubmit={begin}>
              <div className="paper">
                <textarea value={question} maxLength={300} rows={3} aria-label={t.ask.field} onChange={(e) => setQuestion(e.target.value)} placeholder={t.ask.placeholder} />
                <span className="count">{question.length} / 300</span>
              </div>
              <div className="topics" role="group" aria-label={t.ask.topic}>
                {TOPICS.map((k) => (
                  <button type="button" key={k} aria-pressed={topic === k} onClick={() => setTopic(topic === k ? '' : k)}>{t.topics[k]}</button>
                ))}
              </div>
              <button className="primary" disabled={!quoted || busy}>{busy ? t.ask.busy : t.ask.go}</button>
            </form>
          </Section>
        )}

        {stage === 'direction' && (
          <Section label={t.direction.label} note={t.direction.note} title={t.direction.title} headingRef={heading}>
            <blockquote>{t.quote(quoted)}</blockquote>
            <ol className="directions">
              {directions.map((d, i) => (
                <li key={i}>
                  <button onClick={() => choose(d)}>
                    <span className="num">0{i + 1}</span>
                    <span><strong>{d.title}</strong><small>{d.detail}</small></span>
                  </button>
                </li>
              ))}
            </ol>
            <button className="link" onClick={() => goTo('ask')}>{t.direction.back}</button>
          </Section>
        )}

        {stage === 'draw' && (
          <Section label={t.draw.label} note={direction.title} title={drawn.length === 3 ? t.draw.done : t.draw.title} headingRef={heading}>
            <p className="lead">{t.draw.lead}</p>
            <Slots cards={cards} nameOf={nameOf} t={t} />
            <div className="deck-meta"><span>{t.draw.deck}</span><span role="status">{t.draw.count(drawn.length)}</span></div>
            <div className="deck">
              <div className="fan">
                {deck.map((c, i) => {
                  const place = drawn.indexOf(i)
                  const x = i / (deck.length - 1)
                  const off = x * 2 - 1
                  return (
                    <button
                      key={c.id}
                      className={place >= 0 ? 'back drawn' : 'back'}
                      style={{ left: `calc((100% - var(--w)) * ${x})`, '--turn': `${off * 15}deg`, '--drop': `${off * off * 34}px` }}
                      disabled={busy || place >= 0 || drawn.length === 3}
                      aria-label={place >= 0 ? t.draw.picked(t.positions[place]) : t.draw.pick(i + 1)}
                      onClick={() => setDrawn((d) => (d.length < 3 && !d.includes(i) ? [...d, i] : d))}
                    >
                      <span aria-hidden="true">✦</span>
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="actions">
              <button className="link" onClick={redraw} disabled={busy}>{t.draw.again}</button>
              <button className="link" onClick={() => goTo('direction')}>{t.draw.back}</button>
            </div>
            <button className="primary" disabled={drawn.length < 3 || busy} onClick={read}>{busy ? t.draw.busy : t.draw.go}</button>
          </Section>
        )}

        {stage === 'reading' && (
          <Section label={t.reading.label} note={t.reading.note} title={direction.title} headingRef={heading}>
            <p className="lead">{t.quote(quoted)}</p>
            <Slots cards={cards} nameOf={nameOf} t={t} />
            <article className="reading">
              <p className="summary">{reading.summary}</p>
              {cards.map((c, i) => (
                <div className="card-note" key={c.id}>
                  <span className="tag">{t.positions[i]}</span>
                  <div>
                    <h3>{nameOf(c)} <small>{c.reversed ? t.reversed : t.upright}</small></h3>
                    <p className="meaning">{reading.meanings[i]}</p>
                    <p>{reading.cards[i]}</p>
                  </div>
                </div>
              ))}
              <div className="box tint"><h3>{t.reading.unnoticed}</h3><p>{reading.unnoticed}</p></div>
              <div className="box">
                <h3>{t.reading.next}</h3>
                <ol>{reading.steps.map((s, i) => <li key={i}><span className="num">0{i + 1}</span>{s}</li>)}</ol>
              </div>
              <p className="affirmation">{reading.affirmation}</p>
            </article>
            <div className="actions">
              <button className="primary" onClick={() => { redraw(); goTo('draw') }}>{t.reading.again}</button>
              <button className="link" onClick={restart}>{t.restart}</button>
            </div>
          </Section>
        )}

        {stage === 'support' && (
          <Section label={t.support.label} note={t.support.note} title={t.support.title} headingRef={heading}>
            <p className="lead">{t.support.lead}</p>
            <p className="lead">{t.support.help(<a href="tel:988">988</a>, <a href="https://findahelpline.com" target="_blank" rel="noreferrer">findahelpline.com</a>)}</p>
            <button className="link" onClick={restart}>{t.support.back}</button>
          </Section>
        )}

        {error && <p className="error" role="alert">{error}</p>}
      </main>

      <footer>
        <p>{t.footer}</p>
        <p className="credit">{t.disclaimer} {t.data} <a href="https://tarostarot.com/tarot-card-data" target="_blank" rel="noreferrer">Taro's Tarot</a> (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>)</p>
      </footer>
      <SpeedInsights />
    </div>
  )
}
