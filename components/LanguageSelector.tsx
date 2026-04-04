'use client'

const PRESETS = [
  'French', 'Spanish', 'Japanese', 'Arabic', 'Mandarin', 'German',
  'Italian', 'Portuguese', 'Korean', 'Russian', 'Hindi', 'Dutch',
]

interface Props {
  value: string
  onChange: (lang: string) => void
}

export default function LanguageSelector({ value, onChange }: Props) {
  const isPreset = PRESETS.includes(value)

  return (
    <div className="pl-lang">
      <div className="pl-lang__chips">
        {PRESETS.map((lang) => (
          <button
            key={lang}
            onClick={() => onChange(lang)}
            className={`pl-lang__chip${value === lang ? ' pl-lang__chip--active' : ''}`}
          >
            {lang}
          </button>
        ))}
        {isPreset && (
          <button onClick={() => onChange('')} className="pl-lang__chip pl-lang__chip--other">
            Other&hellip;
          </button>
        )}
      </div>
      {!isPreset && (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type a language..."
          className="pl-lang__input"
          autoFocus
        />
      )}
    </div>
  )
}
