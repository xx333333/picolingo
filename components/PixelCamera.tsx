'use client'

interface Props {
  size?: number
  className?: string
}

/** Pixel-art Polaroid OneStep camera — matches the reference design */
export default function PixelCamera({ size = 200, className = '' }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      className={className}
      style={{ imageRendering: 'pixelated' }}
    >
      {/* ── Dotted background card ── */}
      <rect x="4" y="4" width="192" height="192" rx="24" fill="#F5F0E8"/>
      {/* Dot grid */}
      {Array.from({ length: 9 }, (_, row) =>
        Array.from({ length: 9 }, (_, col) => (
          <rect
            key={`${row}-${col}`}
            x={18 + col * 20}
            y={18 + row * 20}
            width="3"
            height="3"
            fill="#D8CFC0"
          />
        ))
      )}

      {/* ── Camera body (cream) ── */}
      <rect x="22" y="42" width="156" height="118" fill="#E8E0C4"/>

      {/* ── Top black strip ── */}
      <rect x="22" y="42" width="156" height="20" fill="#1A1412"/>

      {/* ── SOLO panel ── */}
      <rect x="58" y="47" width="44" height="10" fill="#2E2826"/>
      {/* S */}
      <rect x="61" y="49" width="5" height="1" fill="#C8C0A8"/>
      <rect x="61" y="50" width="1" height="2" fill="#C8C0A8"/>
      <rect x="61" y="52" width="5" height="1" fill="#C8C0A8"/>
      <rect x="65" y="53" width="1" height="2" fill="#C8C0A8"/>
      <rect x="61" y="55" width="5" height="1" fill="#C8C0A8"/>
      {/* O */}
      <rect x="69" y="49" width="5" height="1" fill="#C8C0A8"/>
      <rect x="69" y="50" width="1" height="5" fill="#C8C0A8"/>
      <rect x="73" y="50" width="1" height="5" fill="#C8C0A8"/>
      <rect x="69" y="55" width="5" height="1" fill="#C8C0A8"/>
      {/* L */}
      <rect x="77" y="49" width="1" height="7" fill="#C8C0A8"/>
      <rect x="77" y="55" width="5" height="1" fill="#C8C0A8"/>
      {/* O */}
      <rect x="85" y="49" width="5" height="1" fill="#C8C0A8"/>
      <rect x="85" y="50" width="1" height="5" fill="#C8C0A8"/>
      <rect x="89" y="50" width="1" height="5" fill="#C8C0A8"/>
      <rect x="85" y="55" width="5" height="1" fill="#C8C0A8"/>

      {/* ── Viewfinder outer (dark ring) ── */}
      <rect x="62" y="66" width="62" height="58" fill="#1A1412"/>
      {/* Middle ring */}
      <rect x="67" y="71" width="52" height="48" fill="#3A4848"/>
      {/* Inner dark ring */}
      <rect x="74" y="78" width="38" height="34" fill="#1A1412"/>
      {/* Center lens glass */}
      <rect x="80" y="84" width="26" height="22" fill="#2A3840"/>
      {/* Reflection highlight top-left */}
      <rect x="82" y="86" width="8" height="6" fill="#4A5860" opacity="0.9"/>
      <rect x="82" y="86" width="3" height="2" fill="#7898A8" opacity="0.6"/>

      {/* ── Flash / sensor square (top right) ── */}
      <rect x="134" y="66" width="26" height="22" fill="#1A1412"/>
      <rect x="138" y="70" width="18" height="14" fill="#3A4858"/>
      <rect x="140" y="72" width="6" height="4" fill="#6A8898" opacity="0.7"/>

      {/* ── Red shutter button ── */}
      <rect x="28" y="96" width="24" height="24" fill="#C42B1A"/>
      <rect x="31" y="99" width="18" height="18" fill="#E03828"/>
      <rect x="34" y="102" width="12" height="12" fill="#EA4030"/>
      {/* Highlight */}
      <rect x="35" y="103" width="4" height="3" fill="#F08070" opacity="0.7"/>

      {/* ── Black knob / dial (right) ── */}
      <rect x="136" y="96" width="20" height="20" fill="#1A1412"/>
      <rect x="140" y="100" width="12" height="12" fill="#2E2826"/>
      <rect x="145" y="105" width="2" height="2" fill="#4A4440"/>

      {/* ── White separator strip ── */}
      <rect x="22" y="126" width="156" height="8" fill="#F5F0E8"/>
      <rect x="22" y="130" width="156" height="2" fill="#E0D8C8"/>

      {/* ── Black base ── */}
      <rect x="22" y="134" width="156" height="26" fill="#1A1412"/>

      {/* ── CAMERA pixel text (teal) ── */}
      {/* C */}
      <rect x="32" y="142" width="8" height="2" fill="#5ECBDD"/>
      <rect x="32" y="144" width="2" height="6" fill="#5ECBDD"/>
      <rect x="32" y="150" width="8" height="2" fill="#5ECBDD"/>
      {/* A */}
      <rect x="44" y="140" width="8" height="2" fill="#5ECBDD"/>
      <rect x="44" y="142" width="2" height="10" fill="#5ECBDD"/>
      <rect x="52" y="142" width="2" height="10" fill="#5ECBDD"/>
      <rect x="44" y="146" width="10" height="2" fill="#5ECBDD"/>
      {/* M */}
      <rect x="58" y="140" width="2" height="12" fill="#5ECBDD"/>
      <rect x="58" y="140" width="10" height="2" fill="#5ECBDD"/>
      <rect x="60" y="142" width="2" height="4" fill="#5ECBDD"/>
      <rect x="64" y="142" width="2" height="4" fill="#5ECBDD"/>
      <rect x="66" y="140" width="2" height="12" fill="#5ECBDD"/>
      {/* E */}
      <rect x="72" y="140" width="2" height="12" fill="#5ECBDD"/>
      <rect x="72" y="140" width="9" height="2" fill="#5ECBDD"/>
      <rect x="72" y="146" width="7" height="2" fill="#5ECBDD"/>
      <rect x="72" y="150" width="9" height="2" fill="#5ECBDD"/>
      {/* R */}
      <rect x="86" y="140" width="2" height="12" fill="#5ECBDD"/>
      <rect x="86" y="140" width="8" height="2" fill="#5ECBDD"/>
      <rect x="94" y="142" width="2" height="4" fill="#5ECBDD"/>
      <rect x="86" y="146" width="8" height="2" fill="#5ECBDD"/>
      <rect x="90" y="148" width="2" height="2" fill="#5ECBDD"/>
      <rect x="92" y="150" width="4" height="2" fill="#5ECBDD"/>
      {/* A */}
      <rect x="102" y="140" width="8" height="2" fill="#5ECBDD"/>
      <rect x="102" y="142" width="2" height="10" fill="#5ECBDD"/>
      <rect x="110" y="142" width="2" height="10" fill="#5ECBDD"/>
      <rect x="102" y="146" width="10" height="2" fill="#5ECBDD"/>

      {/* ── Film slot ── */}
      <rect x="28" y="157" width="144" height="4" fill="#0E0C0A"/>
      <rect x="30" y="158" width="140" height="1" fill="#2A2420"/>

      {/* ── Corner pixels (fake rounded corners on body) ── */}
      <rect x="22" y="42"  width="4" height="4"  fill="#F5F0E8"/>
      <rect x="174" y="42"  width="4" height="4"  fill="#F5F0E8"/>
      <rect x="22" y="156" width="4" height="4"  fill="#F5F0E8"/>
      <rect x="174" y="156" width="4" height="4"  fill="#F5F0E8"/>
    </svg>
  )
}
