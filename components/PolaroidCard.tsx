'use client'

import { forwardRef } from 'react'
import type { WordCard } from '@/lib/storage'

interface Props {
  card: WordCard
  rotate?: boolean
  className?: string
}

function cardRotation(id: string): number {
  let h = 0
  for (let i = 0; i < id.length; i++) h = Math.imul(31, h) + id.charCodeAt(i) | 0
  return ((h & 0xff) / 255) * 4 - 2
}

function shortDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

const PolaroidCard = forwardRef<HTMLDivElement, Props>(
  ({ card, rotate = true, className = '' }, ref) => {
    const deg   = rotate ? cardRotation(card.id) : 0
    const badge = card.gender ? `${card.partOfSpeech} · ${card.gender}` : card.partOfSpeech

    return (
      <div
        ref={ref}
        className={`pl-card ${className}`}
        style={{ transform: `rotate(${deg}deg)` }}
      >
        {/* Tape decoration */}
        <div className="pl-card__tape" aria-hidden />

        {/* Photo with word overlaid */}
        <div className="pl-card__photo-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={card.imageBase64}
            alt={card.englishTranslation}
            className="pl-card__photo"
            crossOrigin="anonymous"
          />
          <div className="pl-card__word-overlay">{card.word}</div>
        </div>

        {/* Card body */}
        <div className="pl-card__body">
          <p className="pl-card__pronunciation">/{card.pronunciation}/</p>
          <span className="pl-card__badge">{badge}</span>
          <p className="pl-card__translation">{card.englishTranslation}</p>
          <hr className="pl-card__divider" />
          <div className="pl-card__example">
            <p>{card.exampleSentence}</p>
            <p className="pl-card__example-translation">{card.exampleTranslation}</p>
          </div>
          <p className="pl-card__date">{shortDate(card.createdAt)}</p>
        </div>
      </div>
    )
  },
)

PolaroidCard.displayName = 'PolaroidCard'
export default PolaroidCard
