'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { getAllCards, deleteCard } from '@/lib/storage'
import type { WordCard } from '@/lib/storage'

export default function WordbookPage() {
  const [cards, setCards] = useState<WordCard[]>([])
  const router = useRouter()

  useEffect(() => { setCards(getAllCards()) }, [])

  function handleDelete(id: string) {
    deleteCard(id)
    setCards((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <div className="pl-wordbook">
      <header className="pl-wordbook__header">
        <Link href="/" className="pl-wordbook__back">
          &lt; Back
        </Link>
        <h1 className="pl-wordbook__title">My Notebook</h1>
        {cards.length > 0 && (
          <>
            <span className="pl-wordbook__badge">{cards.length}</span>
            <button className="pl-wordbook__study-btn" onClick={() => router.push('/wordbook/study')}>
              STUDY
            </button>
          </>
        )}
      </header>

      <main className="pl-wordbook__body">
        {cards.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="pl-wordbook__grid">
            {cards.map((card, i) => (
              <WordbookEntry key={card.id} card={card} index={i} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="pl-wordbook__empty">
      <span className="pl-wordbook__empty-icon">[  ]</span>
      <h2 className="pl-wordbook__empty-title">notebook is empty</h2>
      <p className="pl-wordbook__empty-hint">
        Snap a photo and collect words to fill your notebook.
      </p>
      <Link href="/" className="pl-btn pl-btn--primary" style={{ maxWidth: 240, margin: '0 auto', display: 'block' }}>
        OPEN CAMERA
      </Link>
    </div>
  )
}

function WordbookEntry({ card, index, onDelete }: { card: WordCard; index: number; onDelete: (id: string) => void }) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const date = new Date(card.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

  return (
    <div className="pl-entry" style={{ '--i': index } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={card.imageBase64} alt={card.englishTranslation} className="pl-entry__photo" />
      <div className="pl-entry__body">
        <div className="pl-entry__english">{card.englishTranslation}</div>
        <div className="pl-entry__foreign">{card.word}</div>
        {card.pronunciation && (
          <div className="pl-entry__phonetic">/{card.pronunciation}/</div>
        )}
        <div className="pl-entry__meta">
          <span className="pl-entry__lang">{card.targetLanguage}</span>
          <span className="pl-entry__date">{date}</span>
        </div>

        {!confirmDelete ? (
          <button className="pl-entry__delete" onClick={() => setConfirmDelete(true)}>
            delete
          </button>
        ) : (
          <div className="pl-entry__confirm">
            <button className="pl-entry__confirm-yes" onClick={() => onDelete(card.id)}>yes</button>
            <button className="pl-entry__confirm-no"  onClick={() => setConfirmDelete(false)}>no</button>
          </div>
        )}
      </div>
    </div>
  )
}
