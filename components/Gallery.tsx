'use client'

import { useState } from 'react'
import type { WordCard } from '@/lib/storage'

function cardRotation(id: string): number {
  let h = 0
  for (let i = 0; i < id.length; i++) {
    h = Math.imul(31, h) + id.charCodeAt(i) | 0
  }
  return ((h & 0xff) / 255) * 4 - 2
}

function shortDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function FlippableCard({ card }: { card: WordCard }) {
  const [flipped, setFlipped] = useState(false)
  const deg = cardRotation(card.id)
  const badge = card.gender
    ? `${card.partOfSpeech} · ${card.gender}`
    : card.partOfSpeech

  return (
    <div
      className="cursor-pointer"
      style={{ width: 288, perspective: 1000 }}
      onClick={() => setFlipped((f) => !f)}
      title={flipped ? 'Click to flip back' : 'Click to see details'}
    >
      {/* Wrapper that carries the card rotation */}
      <div style={{ transform: `rotate(${deg}deg)` }}>
        {/* 3-D flip container */}
        <div
          style={{
            position: 'relative',
            transformStyle: 'preserve-3d',
            transition: 'transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            width: 288,
            minHeight: 380,
          }}
        >
          {/* ─── FRONT ─── */}
          <div
            className="polaroid-card absolute inset-0"
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          >
            <div style={{ height: 220, overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.imageBase64}
                alt={card.englishTranslation}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-5 pt-4 pb-5" style={{ backgroundColor: '#FEFCE8' }}>
              <p className="font-playfair text-[1.6rem] font-bold text-stone-800 leading-tight">
                {card.word}
              </p>
              <p className="font-inter text-xs text-stone-400 italic mt-0.5">
                {card.pronunciation}
              </p>
              <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-medium font-inter">
                {badge}
              </span>
              <p className="font-inter text-[10px] tracking-widest uppercase text-stone-400 mt-4">
                {shortDate(card.createdAt)}
              </p>
              <p className="font-inter text-[10px] text-stone-300 mt-1">Tap to flip ↺</p>
            </div>
          </div>

          {/* ─── BACK ─── */}
          <div
            className="polaroid-card absolute inset-0"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              backgroundColor: '#FEFCE8',
            }}
          >
            <div className="p-5 flex flex-col gap-3" style={{ minHeight: 380 }}>
              {/* Word + pronunciation */}
              <div>
                <p className="font-playfair text-2xl font-bold text-stone-800 leading-tight">
                  {card.word}
                </p>
                <p className="font-inter text-xs text-stone-400 italic mt-0.5">
                  {card.pronunciation}
                </p>
              </div>

              {/* Badge */}
              <span className="inline-block w-fit px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-medium font-inter">
                {badge}
              </span>

              {/* Mnemonic */}
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-3">
                <p className="font-inter text-[10px] font-semibold uppercase tracking-wide text-stone-400 mb-1">
                  Memory trick
                </p>
                <p className="font-inter text-xs italic text-stone-600 leading-relaxed">
                  🧠 {card.mnemonic}
                </p>
              </div>

              {/* Example */}
              <div>
                <p className="font-inter text-[10px] font-semibold uppercase tracking-wide text-stone-400 mb-1">
                  Example
                </p>
                <p className="font-inter text-sm text-stone-700 leading-snug">
                  {card.exampleSentence}
                </p>
                <p className="font-inter text-xs text-stone-400 mt-0.5 leading-snug">
                  {card.exampleTranslation}
                </p>
              </div>

              {/* Footer */}
              <div className="mt-auto">
                <p className="font-inter text-xs text-stone-500">
                  English:{' '}
                  <span className="font-semibold text-stone-700">
                    {card.englishTranslation}
                  </span>
                </p>
                <p className="font-inter text-[10px] tracking-widest uppercase text-stone-300 mt-1">
                  {card.targetLanguage} · {shortDate(card.createdAt)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

interface GalleryProps {
  cards: WordCard[]
}

export default function Gallery({ cards }: GalleryProps) {
  const [filterLang, setFilterLang] = useState('')
  const [filterPos, setFilterPos] = useState('')

  const allLanguages = Array.from(new Set(cards.map((c) => c.targetLanguage))).sort()
  const allPos = Array.from(new Set(cards.map((c) => c.partOfSpeech))).sort()

  const filtered = cards.filter((c) => {
    if (filterLang && c.targetLanguage !== filterLang) return false
    if (filterPos && c.partOfSpeech !== filterPos) return false
    return true
  })

  if (cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <div className="text-7xl mb-6">📷</div>
        <h3 className="font-playfair text-3xl text-stone-500 mb-3">
          No words yet!
        </h3>
        <p className="font-inter text-stone-400 text-sm">
          Snap a photo on the home page to start your collection.
        </p>
      </div>
    )
  }

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-3 mb-10">
        <span className="font-inter text-sm text-stone-500 font-medium">Filter:</span>

        <select
          value={filterLang}
          onChange={(e) => setFilterLang(e.target.value)}
          className="px-3 py-1.5 rounded-full border border-amber-200 bg-white text-sm font-inter text-stone-600 focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
        >
          <option value="">All languages</option>
          {allLanguages.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>

        <select
          value={filterPos}
          onChange={(e) => setFilterPos(e.target.value)}
          className="px-3 py-1.5 rounded-full border border-amber-200 bg-white text-sm font-inter text-stone-600 focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
        >
          <option value="">All parts of speech</option>
          {allPos.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        {(filterLang || filterPos) && (
          <button
            onClick={() => { setFilterLang(''); setFilterPos('') }}
            className="px-3 py-1.5 text-sm font-inter text-stone-400 hover:text-terracotta transition-colors"
          >
            Clear filters ✕
          </button>
        )}

        <span className="ml-auto font-inter text-sm text-stone-400">
          {filtered.length} of {cards.length} words
        </span>
      </div>

      {/* Cards grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-stone-400 font-inter">
          No cards match this filter.
        </div>
      ) : (
        <div className="flex flex-wrap gap-10 justify-center">
          {filtered.map((card) => (
            <FlippableCard key={card.id} card={card} />
          ))}
        </div>
      )}
    </div>
  )
}
