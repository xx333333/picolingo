'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Gallery from '@/components/Gallery'
import { getAllCards, getLanguageCounts, getFlagForLanguage } from '@/lib/storage'
import type { WordCard } from '@/lib/storage'

export default function GalleryPage() {
  const [cards, setCards] = useState<WordCard[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setCards(getAllCards())
    setLoaded(true)
  }, [])

  const langCounts = getLanguageCounts(cards)

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FEFCE8' }}>
      {/* ── Nav ── */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-amber-100 bg-cream/80 backdrop-blur-sm sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">📸</span>
          <span className="font-playfair text-xl font-bold text-stone-800 tracking-tight">
            PicoLingo
          </span>
        </Link>
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta text-white font-inter text-sm font-medium hover:bg-[#b06b51] transition-colors"
        >
          ＋ New photo
        </Link>
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-10">
        {/* ── Header ── */}
        <div className="mb-10">
          <h1 className="font-playfair text-4xl font-bold text-stone-800 mb-2">
            Your Word Gallery
          </h1>

          {/* Language stats */}
          {langCounts.length > 0 && (
            <div className="flex flex-wrap gap-3 mt-4">
              {langCounts.map(({ language, count }) => (
                <span
                  key={language}
                  className="font-inter text-sm text-stone-600 bg-white border border-amber-100 rounded-full px-4 py-1.5 shadow-sm"
                >
                  {getFlagForLanguage(language)} {count} word{count !== 1 ? 's' : ''} in{' '}
                  <strong>{language}</strong>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* ── Gallery ── */}
        {loaded ? (
          <Gallery cards={cards} />
        ) : (
          <div className="flex justify-center py-24">
            <div className="font-inter text-stone-400 text-sm animate-pulse">Loading gallery…</div>
          </div>
        )}
      </main>
    </div>
  )
}
