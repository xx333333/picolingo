'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getAllCards } from '@/lib/storage'
import type { WordCard } from '@/lib/storage'

type Phase = 'study' | 'results'

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function StudyPage() {
  const [deck,    setDeck]    = useState<WordCard[]>([])
  const [index,   setIndex]   = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [got,     setGot]     = useState<Set<string>>(new Set())
  const [missed,  setMissed]  = useState<Set<string>>(new Set())
  const [phase,   setPhase]   = useState<Phase>('study')

  useEffect(() => {
    setDeck(shuffle(getAllCards()))
  }, [])

  if (deck.length === 0) {
    return (
      <div className="pl-study-shell">
        <header className="pl-wordbook__header">
          <Link href="/wordbook" className="pl-wordbook__back">&lt; Back</Link>
          <h1 className="pl-wordbook__title">Study</h1>
        </header>
        <div className="pl-study-empty">
          <p className="pl-study-empty__text">No cards to study yet.</p>
          <Link href="/" className="pl-btn pl-btn--primary" style={{ maxWidth: 220, margin: '0 auto', display: 'block' }}>
            COLLECT WORDS
          </Link>
        </div>
      </div>
    )
  }

  if (phase === 'results') {
    const total   = deck.length
    const gotCount = got.size
    const pct     = Math.round((gotCount / total) * 100)
    return (
      <div className="pl-study-shell">
        <header className="pl-wordbook__header">
          <Link href="/wordbook" className="pl-wordbook__back">&lt; Back</Link>
          <h1 className="pl-wordbook__title">Results</h1>
        </header>
        <div className="pl-study-results">
          <div className="pl-study-results__score">
            <span className="pl-study-results__pct">{pct}%</span>
            <span className="pl-study-results__label">
              {gotCount}/{total} correct
            </span>
          </div>

          <div className="pl-study-results__row">
            <span className="pl-study-results__tag pl-study-results__tag--got">GOT IT</span>
            <span className="pl-study-results__count">{gotCount}</span>
          </div>
          <div className="pl-study-results__row">
            <span className="pl-study-results__tag pl-study-results__tag--missed">MISSED</span>
            <span className="pl-study-results__count">{missed.size}</span>
          </div>

          <div className="pl-study-results__actions">
            <button
              className="pl-btn pl-btn--primary"
              onClick={() => {
                setDeck(shuffle(getAllCards()))
                setIndex(0)
                setFlipped(false)
                setGot(new Set<string>())
                setMissed(new Set<string>())
                setPhase('study')
              }}
            >
              STUDY AGAIN
            </button>
            {missed.size > 0 && (
              <button
                className="pl-btn pl-btn--secondary"
                onClick={() => {
                  setDeck(shuffle(deck.filter((c) => missed.has(c.id))))
                  setIndex(0)
                  setFlipped(false)
                  setGot(new Set<string>())
                  setMissed(new Set<string>())
                  setPhase('study')
                }}
              >
                RETRY MISSED ({missed.size})
              </button>
            )}
            <Link href="/wordbook" className="pl-btn pl-btn--ghost">BACK TO NOTEBOOK</Link>
          </div>
        </div>
      </div>
    )
  }

  const card = deck[index]
  const badge = card.gender ? `${card.partOfSpeech} · ${card.gender}` : card.partOfSpeech
  const progress = ((index) / deck.length) * 100

  function handleAnswer(knew: boolean) {
    if (knew) setGot((s)    => { const n = new Set(s); n.add(card.id); return n })
    else      setMissed((s) => { const n = new Set(s); n.add(card.id); return n })
    if (index + 1 >= deck.length) {
      setPhase('results')
    } else {
      setIndex((i) => i + 1)
      setFlipped(false)
    }
  }

  return (
    <div className="pl-study-shell">
      <header className="pl-wordbook__header">
        <Link href="/wordbook" className="pl-wordbook__back">&lt; Back</Link>
        <h1 className="pl-wordbook__title">Study</h1>
        <span className="pl-wordbook__badge">{index + 1}/{deck.length}</span>
      </header>

      {/* Progress bar */}
      <div className="pl-study-progress">
        <div className="pl-study-progress__fill" style={{ width: `${progress}%` }} />
      </div>

      <main className="pl-study-main">
        {/* Flashcard */}
        <div
          className={`pl-flash${flipped ? ' pl-flash--flipped' : ''}`}
          onClick={() => !flipped && setFlipped(true)}
        >
          {/* Front */}
          <div className="pl-flash__face pl-flash__front">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={card.imageBase64} alt="" className="pl-flash__photo" />
            <div className="pl-flash__front-footer">
              <span className="pl-flash__hint">{card.targetLanguage}</span>
              <span className="pl-flash__tap">TAP TO FLIP</span>
            </div>
          </div>

          {/* Back */}
          <div className="pl-flash__face pl-flash__back">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={card.imageBase64} alt="" className="pl-flash__photo pl-flash__photo--dim" />
            <div className="pl-flash__back-body">
              <p className="pl-flash__word">{card.word}</p>
              <p className="pl-flash__pronunciation">/{card.pronunciation}/</p>
              <span className="pl-flash__badge">{badge}</span>
              <p className="pl-flash__translation">{card.englishTranslation}</p>
              <hr className="pl-flash__divider" />
              <p className="pl-flash__example">{card.exampleSentence}</p>
              <p className="pl-flash__example-tr">{card.exampleTranslation}</p>
            </div>
          </div>
        </div>

        {/* Answer buttons — only after flip */}
        {flipped && (
          <div className="pl-study-btns">
            <button className="pl-btn pl-btn--ghost"   onClick={() => handleAnswer(false)}>
              MISSED IT
            </button>
            <button className="pl-btn pl-btn--primary" onClick={() => handleAnswer(true)}>
              GOT IT
            </button>
          </div>
        )}

        {!flipped && (
          <p className="pl-study-hint">tap the card to reveal the answer</p>
        )}
      </main>
    </div>
  )
}
