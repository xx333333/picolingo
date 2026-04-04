'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import Link from 'next/link'
import LanguageSelector from '@/components/LanguageSelector'
import PolaroidCard from '@/components/PolaroidCard'
import ObjectSelector from '@/components/ObjectSelector'
import PixelCamera from '@/components/PixelCamera'
import { saveCard, getAllCards } from '@/lib/storage'
import type { WordCard } from '@/lib/storage'
import type { IdentifyResult, DetectedObject } from '@/lib/claude'

type Stage = 'splash' | 'detecting' | 'selecting' | 'identifying' | 'result' | 'error'

async function resizeImage(file: File, max = 1024): Promise<{ dataUrl: string; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      let { width, height } = img
      if (width > max || height > max) {
        const ratio = Math.min(max / width, max / height)
        width  = Math.round(width  * ratio)
        height = Math.round(height * ratio)
      }
      const canvas = document.createElement('canvas')
      canvas.width  = width
      canvas.height = height
      canvas.getContext('2d')!.drawImage(img, 0, 0, width, height)
      const mimeType = file.type.startsWith('image/') ? file.type : 'image/jpeg'
      resolve({ dataUrl: canvas.toDataURL(mimeType, 0.88), mimeType })
    }
    img.onerror = reject
    img.src = URL.createObjectURL(file)
  })
}

export default function HomePage() {
  const [language,      setLanguage]      = useState('French')
  const [stage,         setStage]         = useState<Stage>('splash')
  const [errorMsg,      setErrorMsg]      = useState('')
  const [imageDataUrl,  setImageDataUrl]  = useState('')
  const [imageMime,     setImageMime]     = useState('')
  const [imageBase64,   setImageBase64]   = useState('')
  const [objects,       setObjects]       = useState<DetectedObject[]>([])
  const [resultCard,    setResultCard]    = useState<WordCard | null>(null)
  const [isSaved,       setIsSaved]       = useState(false)
  const [wordbookCount, setWordbookCount] = useState(0)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const polaroidRef  = useRef<HTMLDivElement>(null)

  useEffect(() => { setWordbookCount(getAllCards().length) }, [])

  // ── Step 1: user picks a photo ──────────────────────────────
  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please choose an image file.')
      setStage('error')
      return
    }

    setStage('detecting')
    setErrorMsg('')

    try {
      const { dataUrl, mimeType } = await resizeImage(file)
      const b64 = dataUrl.split(',')[1]
      setImageDataUrl(dataUrl)
      setImageMime(mimeType)
      setImageBase64(b64)

      const res = await fetch('/api/detect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: b64, mimeType }),
      })
      const data = await res.json()
      if (!res.ok || data.error) throw new Error(data.error ?? 'Detection failed')

      const detected: DetectedObject[] = data.objects ?? []

      if (detected.length <= 1) {
        // Only one object — skip selection, go straight to identify
        await identifyAndShow(b64, mimeType, detected[0]?.label)
      } else {
        setObjects(detected)
        setStage('selecting')
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong')
      setStage('error')
    }
  }, [language]) // eslint-disable-line react-hooks/exhaustive-deps

  // ── Step 2: user taps an object box ────────────────────────
  const handleSelectObject = useCallback(async (obj: DetectedObject) => {
    setStage('identifying')
    await identifyAndShow(imageBase64, imageMime, obj.label)
  }, [imageBase64, imageMime]) // eslint-disable-line react-hooks/exhaustive-deps

  // ── Shared: call /api/identify and show result ──────────────
  async function identifyAndShow(b64: string, mime: string, label?: string) {
    try {
      const res = await fetch('/api/identify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: b64,
          mimeType: mime,
          targetLanguage: language,
          objectLabel: label,
        }),
      })
      const data = await res.json()
      if (!res.ok || data.error) throw new Error(data.error ?? 'Unknown error')

      const result = data as IdentifyResult
      const card: WordCard = {
        id: crypto.randomUUID(),
        imageBase64: imageDataUrl || `data:${mime};base64,${b64}`,
        targetLanguage: language,
        createdAt: new Date().toISOString(),
        ...result,
      }
      setResultCard(card)
      setIsSaved(false)
      setStage('result')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong')
      setStage('error')
    }
  }

  function handleSaveToWordbook() {
    if (!resultCard || isSaved) return
    saveCard({
      imageBase64:      resultCard.imageBase64,
      targetLanguage:   resultCard.targetLanguage,
      word:             resultCard.word,
      pronunciation:    resultCard.pronunciation,
      partOfSpeech:     resultCard.partOfSpeech,
      gender:           resultCard.gender,
      englishTranslation: resultCard.englishTranslation,
      mnemonic:         resultCard.mnemonic,
      exampleSentence:  resultCard.exampleSentence,
      exampleTranslation: resultCard.exampleTranslation,
    })
    setIsSaved(true)
    setWordbookCount((n) => n + 1)
  }

  async function handleSaveImage() {
    if (!polaroidRef.current) return
    try {
      const html2canvas = (await import('html2canvas')).default
      const canvas = await html2canvas(polaroidRef.current, {
        backgroundColor: null, scale: 2, useCORS: true, logging: false,
      })
      const link = document.createElement('a')
      link.download = `picolingo-${resultCard?.word ?? 'card'}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } catch (err) {
      console.error('Save image failed:', err)
    }
  }

  function handleReset() {
    setStage('splash')
    setResultCard(null)
    setImageDataUrl('')
    setImageBase64('')
    setObjects([])
    setErrorMsg('')
    setIsSaved(false)
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* ── Nav ── */}
      <nav className="pl-nav">
        <div className="pl-nav__logo">
          <span className="pl-nav__logo-text">
            Pico<em>Lingo</em>
          </span>
        </div>
        <Link href="/wordbook" className="pl-nav__wordbook-btn">
          Notebook
          {wordbookCount > 0 && (
            <span className="pl-nav__wordbook-btn-count">{wordbookCount}</span>
          )}
        </Link>
      </nav>

      {/* ── Splash ── */}
      {stage === 'splash' && (
        <main className="pl-splash">
          <h1 className="pl-splash__title">
            Pico<em>Lingo</em>
          </h1>
          <p className="pl-splash__subtitle">a word cam</p>

          <button
            className="pl-camera-btn"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Open camera"
          >
            <PixelCamera size={180} className="pl-camera-btn__img" />
            <span className="pl-camera-btn__label">
              click me <span className="blink">_</span>
            </span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />

          <div style={{ width: '100%', maxWidth: 420 }}>
            <p className="pl-lang__label" style={{ textAlign: 'center', marginBottom: 10 }}>
              i&apos;m learning&hellip;
            </p>
            <LanguageSelector value={language} onChange={setLanguage} />
          </div>
        </main>
      )}

      {/* ── Detecting objects ── */}
      {stage === 'detecting' && (
        <main className="pl-splash">
          <div className="pl-loading">
            <p className="pl-loading__title">SCANNING IMAGE<span className="blink">...</span></p>
            <div className="pl-loading__dots">
              <span /><span /><span />
            </div>
          </div>
        </main>
      )}

      {/* ── Object selection ── */}
      {stage === 'selecting' && (
        <main className="pl-splash" style={{ justifyContent: 'flex-start', paddingTop: 24 }}>
          <ObjectSelector
            imageDataUrl={imageDataUrl}
            objects={objects}
            onSelect={handleSelectObject}
          />
        </main>
      )}

      {/* ── Identifying ── */}
      {stage === 'identifying' && (
        <main className="pl-splash">
          <div className="pl-loading">
            <p className="pl-loading__title">GENERATING CARD<span className="blink">...</span></p>
            <div className="pl-loading__dots">
              <span /><span /><span />
            </div>
          </div>
        </main>
      )}

      {/* ── Result ── */}
      {stage === 'result' && resultCard && (
        <main className="pl-splash" style={{ paddingTop: 28 }}>
          <div className="pl-result">
            <PolaroidCard ref={polaroidRef} card={resultCard} rotate={false} />
            <div className="pl-actions">
              <button
                onClick={handleSaveToWordbook}
                disabled={isSaved}
                className={`pl-btn ${isSaved ? 'pl-btn--saved' : 'pl-btn--primary'}`}
              >
                {isSaved ? '+ SAVED' : '+ ADD TO NOTEBOOK'}
              </button>
              <button onClick={handleSaveImage} className="pl-btn pl-btn--secondary">
                SAVE AS IMAGE
              </button>
              <button onClick={handleReset} className="pl-btn pl-btn--ghost">
                SNAP ANOTHER
              </button>
            </div>
          </div>
        </main>
      )}

      {/* ── Error ── */}
      {stage === 'error' && (
        <main className="pl-splash">
          <div className="pl-error">
            <span className="pl-error__icon">!</span>
            <div>
              <p className="pl-error__msg">{errorMsg || 'Something went wrong'}</p>
              <button className="pl-error__retry" onClick={handleReset}>
                TRY AGAIN
              </button>
            </div>
          </div>
        </main>
      )}
    </div>
  )
}
