export interface WordCard {
  id: string
  imageBase64: string
  targetLanguage: string
  word: string
  pronunciation: string
  partOfSpeech: string
  gender: string | null
  englishTranslation: string
  mnemonic: string
  exampleSentence: string
  exampleTranslation: string
  createdAt: string
}

const STORAGE_KEY = 'picolingo_cards'

export function getAllCards(): WordCard[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as WordCard[]) : []
  } catch {
    return []
  }
}

export function saveCard(card: Omit<WordCard, 'id' | 'createdAt'>): WordCard {
  const newCard: WordCard = {
    ...card,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  const cards = getAllCards()
  cards.unshift(newCard)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards))
  return newCard
}

export function deleteCard(id: string): void {
  const cards = getAllCards().filter((c) => c.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards))
}

/** Group cards by language and return sorted counts */
export function getLanguageCounts(cards: WordCard[]): { language: string; count: number }[] {
  const map = new Map<string, number>()
  for (const card of cards) {
    map.set(card.targetLanguage, (map.get(card.targetLanguage) ?? 0) + 1)
  }
  return Array.from(map.entries())
    .map(([language, count]) => ({ language, count }))
    .sort((a, b) => b.count - a.count)
}

const FLAG_MAP: Record<string, string> = {
  french: '🇫🇷',
  spanish: '🇪🇸',
  japanese: '🇯🇵',
  arabic: '🇸🇦',
  mandarin: '🇨🇳',
  chinese: '🇨🇳',
  german: '🇩🇪',
  italian: '🇮🇹',
  portuguese: '🇵🇹',
  korean: '🇰🇷',
  russian: '🇷🇺',
  hindi: '🇮🇳',
  dutch: '🇳🇱',
}

export function getFlagForLanguage(language: string): string {
  return FLAG_MAP[language.toLowerCase()] ?? '🌍'
}
