import { motion } from 'framer-motion'

const marqueeItems = [
  { label: 'Fresh Bus', bg: '#FCE068', text: '#3F2E00', dot: '#111111' },
  { label: 'AI Videos', bg: '#C4B5FD', text: '#312E81', dot: '#4338CA' },
  { label: 'Sanaphomz', bg: '#A5D8FF', text: '#0C4A6E', dot: '#0284C7' },
  { label: 'Banners & Ads', bg: '#F9A8D4', text: '#831843', dot: '#DB2777' },
  { label: 'Rediff.com', bg: '#F4F4F5', text: '#111111', dot: '#DC2626' },
  { label: 'Midjourney', bg: '#0D0D0F', text: '#FFFFFF', dot: '#C4B5FD' },
  { label: 'MyGlamm', bg: '#F9A8D4', text: '#831843', dot: '#BE185D' },
  { label: 'Higgsfield', bg: '#FCE068', text: '#3F2E00', dot: '#D97706' },
  { label: 'Plum', bg: '#C4B5FD', text: '#312E81', dot: '#6D28D9' },
  { label: 'OpenArt', bg: '#A5D8FF', text: '#0C4A6E', dot: '#0369A1' },
  { label: 'Nasher Miles', bg: '#F4F4F5', text: '#111111', dot: '#18181B' },
  { label: 'Sora & HeyGen', bg: '#0D0D0F', text: '#FFFFFF', dot: '#FCE068' },
]

function MarqueeStrip() {
  return (
    <div className="flex items-center gap-3 pr-3 shrink-0">
      {marqueeItems.map((item) => (
        <motion.span
          key={item.label}
          whileHover={{ scale: 1.06, y: -2 }}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12px] sm:text-[13px] font-medium shadow-2xs shrink-0"
          style={{ backgroundColor: item.bg, color: item.text }}
        >
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: item.dot }}
          />
          <span>{item.label}</span>
        </motion.span>
      ))}
    </div>
  )
}

export default function SkillMarquee() {
  return (
    <div
      aria-label="Brands and AI tools showcase"
      className="w-full overflow-hidden py-4 select-none"
      data-cursor="Brands & AI ✨"
      data-cursor-color="#FCE068"
    >
      <div className="flex w-max animate-marquee">
        <MarqueeStrip />
        <MarqueeStrip />
      </div>
    </div>
  )
}
