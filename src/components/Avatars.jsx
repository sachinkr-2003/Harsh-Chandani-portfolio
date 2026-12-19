import { siteConfig } from '../data/portfolioData'

export function NicoAvatar({ className = 'w-full h-full' }) {
  if (siteConfig.profilePhoto) {
    return (
      <img
        src={siteConfig.profilePhoto}
        alt={siteConfig.fullName}
        className={`${className} object-cover`}
      />
    )
  }

  return (
    <svg viewBox="0 0 120 120" className={className} aria-label={siteConfig.fullName}>
      <rect width="120" height="120" rx="22" fill="#FCE068" />
      {/* Minimal artistic backdrop shape */}
      <circle cx="94" cy="24" r="14" fill="#FDE68A" />
      <circle cx="26" cy="96" r="18" fill="#FACC15" opacity="0.5" />
      {/* Hair back */}
      <path
        d="M32 54c0-20 12-32 28-32s28 12 28 32v10H32V54z"
        fill="#1F1A17"
      />
      {/* Neck & clean black designer tee */}
      <path d="M24 120c2-18 16-26 36-26s34 8 36 26H24z" fill="#111111" />
      <rect x="50" y="80" width="20" height="18" rx="9" fill="#CFA07E" />
      {/* Ears */}
      <circle cx="33" cy="63" r="6.5" fill="#CFA07E" />
      <circle cx="87" cy="63" r="6.5" fill="#CFA07E" />
      {/* Face */}
      <path
        d="M35 55c0-15 11-25 25-25s25 10 25 25c0 19-10 34-25 34S35 74 35 55z"
        fill="#DBA986"
      />
      {/* Clean styled hair */}
      <path
        d="M33 48c1-15 13-26 27-26s26 11 27 26c-4-7-12-11-27-11s-23 4-27 11z"
        fill="#181412"
      />
      {/* Eyebrows */}
      <path d="M41 51c4-2.5 9-2.5 13 0" stroke="#181412" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M66 51c4-2.5 9-2.5 13 0" stroke="#181412" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Eyes */}
      <ellipse cx="47.5" cy="59" rx="4.2" ry="3.5" fill="#FFFFFF" />
      <ellipse cx="72.5" cy="59" rx="4.2" ry="3.5" fill="#FFFFFF" />
      <circle cx="48" cy="59" r="2.4" fill="#181412" />
      <circle cx="73" cy="59" r="2.4" fill="#181412" />
      {/* Nose */}
      <path d="M59 58c0 5-1.5 8 1.5 9" stroke="#B98360" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* Smile */}
      <path d="M51 74c5 4 13 4 18 0" stroke="#8C4E3E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      {/* Subtle designer glasses */}
      <rect x="39" y="53" width="17" height="12" rx="4" stroke="#181412" strokeWidth="2.1" fill="none" />
      <rect x="64" y="53" width="17" height="12" rx="4" stroke="#181412" strokeWidth="2.1" fill="none" />
      <line x1="56" y1="58" x2="64" y2="58" stroke="#181412" strokeWidth="2.1" />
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

