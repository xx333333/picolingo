'use client'

import type { DetectedObject } from '@/lib/claude'

interface Props {
  imageDataUrl: string
  objects: DetectedObject[]
  onSelect: (obj: DetectedObject) => void
}

export default function ObjectSelector({ imageDataUrl, objects, onSelect }: Props) {
  return (
    <div className="pl-selector">
      <p className="pl-selector__prompt">
        TAP AN OBJECT TO COLLECT IT
      </p>

      <div className="pl-selector__wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageDataUrl}
          alt="Your photo"
          className="pl-selector__photo"
          draggable={false}
        />

        {objects.map((obj, i) => (
          <button
            key={i}
            className="pl-selector__box"
            style={{
              left:   `${obj.x}%`,
              top:    `${obj.y}%`,
              width:  `${obj.width}%`,
              height: `${obj.height}%`,
            }}
            onClick={() => onSelect(obj)}
            aria-label={`Collect ${obj.label}`}
          >
            <span className="pl-selector__box-label">{obj.label}</span>
            <span className="pl-selector__box-collect">[ tap to collect ]</span>
          </button>
        ))}
      </div>
    </div>
  )
}
