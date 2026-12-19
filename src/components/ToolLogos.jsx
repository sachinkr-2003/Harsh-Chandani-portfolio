export function ToolLogo({ id }) {
  switch (id) {
    case 'photoshop':
      return (
        <div className="w-9 h-9 rounded-xl bg-[#001E36] flex items-center justify-center shrink-0 shadow-xs">
          <span className="text-[14px] font-extrabold text-[#31A8FF] tracking-tighter">
            Ps
          </span>
        </div>
      )
    case 'illustrator':
      return (
        <div className="w-9 h-9 rounded-xl bg-[#330000] flex items-center justify-center shrink-0 shadow-xs">
          <span className="text-[14px] font-extrabold text-[#FF9A00] tracking-tighter">
            Ai
          </span>
        </div>
      )
    case 'figma':
      return (
        <div className="w-9 h-9 rounded-xl bg-[#1E1E1E] flex items-center justify-center shrink-0 shadow-xs">
          <svg width="16" height="22" viewBox="0 0 38 57" fill="none" aria-hidden="true">
            <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
            <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
            <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
            <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
            <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
          </svg>
        </div>
      )
    case 'canva':
      return (
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#00C4CC] via-[#3B82F6] to-[#7D2AE8] flex items-center justify-center shrink-0 shadow-xs">
          <span className="text-[11px] font-black italic text-white tracking-tight">
            Canva
          </span>
        </div>
      )
    case 'affinity':
      return (
        <div className="w-9 h-9 rounded-xl bg-[#1B1D24] flex items-center justify-center shrink-0 shadow-xs">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 3L3 19h7l2-3.5L14 19h7L12 3z" fill="#46A8F5" />
          </svg>
        </div>
      )
    case 'chatgpt':
      return (
        <div className="w-9 h-9 rounded-xl bg-[#10A37F] flex items-center justify-center shrink-0 shadow-xs">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="3.2" />
            <path d="M12 3.5a4.5 4.5 0 0 1 4.5 4.5v2M19.4 7.8a4.5 4.5 0 0 1-1.6 6.1l-1.7 1M19.4 16.2a4.5 4.5 0 0 1-6.1 1.6l-1.7-1M12 20.5A4.5 4.5 0 0 1 7.5 16v-2M4.6 16.2a4.5 4.5 0 0 1 1.6-6.1l1.7-1M4.6 7.8a4.5 4.5 0 0 1 6.1-1.6l1.7 1" strokeLinecap="round" />
          </svg>
        </div>
      )
    case 'midjourney':
      return (
        <div className="w-9 h-9 rounded-xl bg-[#0F172A] flex items-center justify-center shrink-0 shadow-xs">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 17h16l-2 3H6l-2-3Z" />
            <path d="M12 4c3 3 4.5 7 4 11H7.5c1.5-3.5 2.5-7 4.5-11Z" />
            <path d="M15 7c2 2 3 5 2.5 8" />
          </svg>
        </div>
      )
    case 'gemini':
      return (
        <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] border border-blue-100 flex items-center justify-center shrink-0 shadow-xs">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="gemGrad" x1="0" y1="0" x2="24" y2="24">
                <stop offset="0%" stopColor="#4285F4" />
                <stop offset="50%" stopColor="#9B72CB" />
                <stop offset="100%" stopColor="#D96570" />
              </linearGradient>
            </defs>
            <path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z" fill="url(#gemGrad)" />
          </svg>
        </div>
      )
    case 'firefly':
      return (
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF3B30] via-[#FF9500] to-[#AF52DE] flex items-center justify-center shrink-0 shadow-xs">
          <span className="text-[13px] font-black text-white">Ff</span>
        </div>
      )
    case 'openart':
      return (
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6366F1] to-[#EC4899] flex items-center justify-center shrink-0 shadow-xs">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" aria-hidden="true">
            <circle cx="12" cy="12" r="7" />
            <circle cx="12" cy="12" r="2.5" fill="#FFFFFF" />
          </svg>
        </div>
      )
    case 'higgsfield':
      return (
        <div className="w-9 h-9 rounded-xl bg-[#111111] flex items-center justify-center shrink-0 shadow-xs">
          <span className="text-[13px] font-black text-[#FCE068] tracking-tighter">
            Hf
          </span>
        </div>
      )
    case 'sora':
      return (
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0EA5E9] to-[#6366F1] flex items-center justify-center shrink-0 shadow-xs">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" aria-hidden="true">
            <path d="M5 8c3-3 11-3 14 0s-3 11-7 11-10-8-7-11Z" />
          </svg>
        </div>
      )
    case 'capcut':
      return (
        <div className="w-9 h-9 rounded-xl bg-[#0D0D0F] flex items-center justify-center shrink-0 shadow-xs">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7l16 10M4 17L20 7" />
          </svg>
        </div>
      )
    case 'vn':
      return (
        <div className="w-9 h-9 rounded-xl bg-[#18181B] flex items-center justify-center shrink-0 shadow-xs">
          <span className="text-[13px] font-black text-white tracking-tight">
            VN
          </span>
        </div>
      )
    case 'veed':
      return (
        <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center shrink-0 shadow-xs">
          <span className="text-[12px] font-black text-white">V</span>
        </div>
      )
    case 'heygen':
    default:
      return (
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#4F46E5] flex items-center justify-center shrink-0 shadow-xs">
          <span className="text-[11px] font-black text-white">HG</span>
        </div>
      )
  }
}
