import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { newsData } from '../data/portfolioData'
import Reveal from './Reveal'

function NewsCard({ article, index = 0, onSelect, forceHalf = false }) {
  const [imgError, setImgError] = useState(false)

  const colSpanClass = forceHalf
    ? 'md:col-span-6'
    : article.wide
    ? 'md:col-span-6'
    : 'md:col-span-3'

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(article)}
      data-cursor="Credential ✓"
      data-cursor-color={article.pillBg}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        type: 'spring',
        stiffness: 220,
        damping: 24,
        delay: index * 0.07,
      }}
      whileHover={{ y: -5 }}
      className={`group relative rounded-2xl overflow-hidden bg-gradient-to-br ${article.fallbackGradient} min-h-[320px] sm:min-h-[420px] flex flex-col justify-between cursor-pointer text-left w-full shadow-xs hover:shadow-[0_18px_40px_rgba(0,0,0,0.14)] transition-shadow ${colSpanClass}`}
    >
      {!imgError && (
        <img
          src={article.image}
          alt={article.titleLines.join(' ')}
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-black/20 pointer-events-none" />

      {/* Top Row: Tag Pill + Date Box */}
      <div className="relative z-10 flex items-start justify-between p-3.5 sm:p-4 w-full">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] sm:text-[12px] font-medium shadow-xs"
          style={{ backgroundColor: article.pillBg, color: article.pillText }}
        >
          <span>{article.tagEmoji}</span>
          <span>{article.tag}</span>
        </span>

        <div
          className="rounded-lg px-2.5 py-1.5 text-center leading-none shadow-xs"
          style={{ backgroundColor: article.pillBg, color: article.pillText }}
        >
          <p className="text-[10px] font-medium opacity-90">{article.month}</p>
          <p className="mt-1 text-[19px] sm:text-[21px] font-bold tracking-tight tabular-nums">
            {article.day}
          </p>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="relative z-10 flex items-end justify-between gap-2 p-3.5 sm:p-4 w-full">
        <div className="flex flex-col items-start gap-1.5">
          <div className="flex flex-col items-start gap-0.5">
            {article.titleLines.map((line) => (
              <span
                key={line}
                className="inline-block rounded-md px-2.5 py-0.5 text-[22px] sm:text-[25px] font-semibold tracking-tight leading-[1.15] shadow-xs transition-transform duration-300 group-hover:translate-x-0.5"
                style={{
                  backgroundColor: article.pillBg,
                  color: article.pillText,
                }}
              >
                {line}
              </span>
            ))}
          </div>

          <span
            className="mt-1 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium shadow-xs"
            style={{ backgroundColor: article.pillBg, color: article.pillText }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: article.dotColor }}
            />
            <span className="font-semibold">{article.brand}</span>
            <span className="opacity-75">{article.readTime}</span>
          </span>
        </div>

        <span className="rounded-full bg-black/50 backdrop-blur-md px-2.5 py-1 text-[10px] font-medium text-white shrink-0">
          Verified
        </span>
      </div>
    </motion.button>
  )
}

function CertDetailModal({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [cert, onClose])

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[115] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={cert.titleLines.join(' ')}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] rounded-3xl overflow-hidden bg-white shadow-2xl"
          >
            <div
              className="p-6 flex items-start justify-between gap-4"
              style={{ backgroundColor: cert.pillBg, color: cert.pillText }}
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold text-[#111111]">
                  <span>{cert.tagEmoji}</span>
                  <span>{cert.brand}</span>
                </span>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight leading-tight">
                  {cert.titleLines.join(' ')}
                </h3>
                <p className="mt-1 text-xs opacity-80">{cert.readTime}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-white text-[#111111] px-3.5 py-1.5 text-[12px] font-medium shadow-xs cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="p-6">
              <p className="text-[14px] text-[#3F3F46] leading-relaxed">
                {cert.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {cert.skills?.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-[#F4F4F5] px-3 py-1 text-[12px] font-medium text-[#111111]"
                  >
                    ✓ {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function News() {
  const [showAllCerts, setShowAllCerts] = useState(false)
  const [selectedCert, setSelectedCert] = useState(null)

  const topCerts = newsData.articles.slice(0, 3)
  const extraCerts = newsData.articles.slice(3)

  return (
    <section
      id="news"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-20"
    >
      <Reveal>
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-start gap-1.5">
            <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] font-semibold tracking-[-0.03em] leading-none text-[#111111]">
              {newsData.heading}
            </h2>
            <span className="text-[12px] font-medium text-[#71717A] mt-1 tabular-nums">
              {newsData.count}
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <p className="text-[12px] sm:text-[13px] text-[#71717A] leading-snug whitespace-pre-line text-right">
              {newsData.subtitle}
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowAllCerts((prev) => !prev)}
              className="rounded-full bg-[#F4F4F5] hover:bg-neutral-200 transition-colors px-4 py-2 text-[12px] sm:text-[13px] font-medium text-[#111111] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <span>{showAllCerts ? 'Show 03' : newsData.allNewsLabel}</span>
              <span aria-hidden="true" className="text-[11px]">
                {showAllCerts ? '↑' : '↓'}
              </span>
            </motion.button>
          </div>
        </div>

        {/* Top 3-Card Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {topCerts.map((article, idx) => (
            <NewsCard
              key={article.id}
              article={article}
              index={idx}
              onSelect={setSelectedCert}
            />
          ))}
        </div>

        {/* Expandable Extra 2 Certifications (4 & 5 of 05) */}
        <AnimatePresence initial={false}>
          {showAllCerts && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mt-3">
                {extraCerts.map((article, idx) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                    index={idx}
                    forceHalf
                    onSelect={setSelectedCert}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Reveal>

      <CertDetailModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </section>
  )
}
