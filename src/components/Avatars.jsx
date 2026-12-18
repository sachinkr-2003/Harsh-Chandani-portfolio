export function NicoAvatar({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* Hair back */}
      <path
        d="M28 52c-2-18 11-34 32-34s34 16 32 34c-2 6-5 10-8 12H36c-3-2-6-6-8-12z"
        fill="#3B2314"
      />
      {/* Neck */}
      <rect x="49" y="82" width="22" height="22" rx="10" fill="#D9A787" />
      {/* Ears */}
      <circle cx="31" cy="64" r="7" fill="#D9A787" />
      <circle cx="89" cy="64" r="7" fill="#D9A787" />
      {/* Face */}
      <path
        d="M33 56c0-16 12-26 27-26s27 10 27 26c0 20-10 36-27 36S33 76 33 56z"
        fill="#E5B596"
      />
      {/* Curly hair front */}
      <path
        d="M30 48c0-14 13-28 30-28s30 14 30 28c-4-7-10-10-16-8-5-6-13-6-18-1-6-3-14-1-18 4-3-1-6 1-8 5z"
        fill="#2E1A0E"
      />
      <circle cx="40" cy="30" r="6" fill="#2E1A0E" />
      <circle cx="52" cy="24" r="7" fill="#2E1A0E" />
      <circle cx="67" cy="24" r="7" fill="#2E1A0E" />
      <circle cx="79" cy="31" r="6" fill="#2E1A0E" />
      {/* Eyebrows */}
      <path d="M40 52c4-3 9-3 13 0" stroke="#2B180D" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M67 52c4-3 9-3 13 0" stroke="#2B180D" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      {/* Eyes */}
      <ellipse cx="47" cy="60" rx="4.5" ry="3.8" fill="#FFFFFF" />
      <ellipse cx="73" cy="60" rx="4.5" ry="3.8" fill="#FFFFFF" />
      <circle cx="47.5" cy="60" r="2.6" fill="#2B180D" />
      <circle cx="73.5" cy="60" r="2.6" fill="#2B180D" />
      <circle cx="48.5" cy="59" r="0.9" fill="#FFFFFF" />
      <circle cx="74.5" cy="59" r="0.9" fill="#FFFFFF" />
      {/* Nose */}
      <path d="M58 60c0 6-2 9 2 10 3 0 4-2 3-4" stroke="#C48E6D" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* Mustache & goatee */}
      <path d="M49 74c5-2 17-2 22 0" stroke="#3B2314" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M53 84c4 3 10 3 14 0" stroke="#3B2314" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      {/* Mouth */}
      <path d="M52 77c4 2.5 12 2.5 16 0" stroke="#A66552" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {/* Beauty mark */}
      <circle cx="42" cy="70" r="1.2" fill="#5A3928" />
    </svg>
  )
}

export function LeaAvatar({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="60" fill="#FCE068" />
      <path d="M30 56c0-20 13-34 30-34s30 14 30 34v18H30V56z" fill="#D9532F" />
      <circle cx="60" cy="62" r="24" fill="#F5C9B0" />
      <path d="M35 55c4-14 14-20 25-20s21 6 25 20c-8-6-16-8-25-8s-17 2-25 8z" fill="#E05B35" />
      <circle cx="51" cy="60" r="2.6" fill="#2B180D" />
      <circle cx="69" cy="60" r="2.6" fill="#2B180D" />
      <path d="M53 72c4 3 10 3 14 0" stroke="#B75F4E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function JonasAvatar({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="60" fill="#F9A8D4" />
      <circle cx="60" cy="62" r="24" fill="#F5CCB3" />
      <path d="M35 54c2-16 12-26 25-26s23 10 25 26c-7-7-15-10-25-10s-18 3-25 10z" fill="#D6A954" />
      <circle cx="51" cy="60" r="2.6" fill="#2B180D" />
      <circle cx="69" cy="60" r="2.6" fill="#2B180D" />
      <path d="M54 72c4 2.5 8 2.5 12 0" stroke="#B76A59" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function ClientPersonAvatar({ variant = 'camille', className = 'w-full h-full' }) {
  const palettes = {
    camille: { bg: '#C4B5FD', skin: '#8D5538', hair: '#2D1A12', lips: '#B91C5C' },
    clara: { bg: '#FCE068', skin: '#F5CBAF', hair: '#F4D06F', lips: '#C25959' },
    hannah: { bg: '#F9A8D4', skin: '#F7D3C0', hair: '#E5E7EB', lips: '#BE3E6A' },
    tariq: { bg: '#A5D8FF', skin: '#9E6240', hair: '#1F1714', lips: '#7A3E36' },
  }
  const p = palettes[variant] ?? palettes.camille

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="60" fill={p.bg} />
      <path d="M28 58c0-22 14-36 32-36s32 14 32 36v26H28V58z" fill={p.hair} />
      <circle cx="60" cy="62" r="24" fill={p.skin} />
      <path
        d="M36 52c3-14 13-22 24-22s21 8 24 22c-7-5-15-8-24-8s-17 3-24 8z"
        fill={p.hair}
      />
      <ellipse cx="50" cy="60" rx="4.2" ry="3.4" fill="#FFFFFF" />
      <ellipse cx="70" cy="60" rx="4.2" ry="3.4" fill="#FFFFFF" />
      <circle cx="50.5" cy="60" r="2.2" fill="#1F1714" />
      <circle cx="70.5" cy="60" r="2.2" fill="#1F1714" />
      <path
        d="M52 73c5 3.5 11 3.5 16 0"
        stroke={p.lips}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

