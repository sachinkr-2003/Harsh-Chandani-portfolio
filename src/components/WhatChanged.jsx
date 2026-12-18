import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { changedData } from '../data/portfolioData'
import { ClientPersonAvatar } from './Avatars'
import Reveal from './Reveal'

const avatarVariantMap = {
  'fresh-bus': 'camille',
  sanaphomz: 'clara',
  odigma: 'hannah',
  freelance: 'tariq',
}

export default function WhatChanged({ onOpenProject }) {
  const [activeId, setActiveId] = useState(changedData.cases[0].id)
  const activeCase =
    changedData.cases.find((c) => c.id === activeId) ?? changedData.cases[0]

  return (
    <section
      id="changed"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-20"
    >
      <Reveal>
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex items-start gap-1.5">
            <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] font-semibold tracking-[-0.03em] leading-none text-[#111111]">
              {changedData.heading}
            </h2>
            <span className="text-[12px] font-medium text-[#71717A] mt-1 tabular-nums">
              {changedData.count}
            </span>
          </div>

          <p className="text-[12px] sm:text-[13px] text-[#71717A] leading-snug whitespace-pre-line sm:text-right">
            {changedData.subtitle}
          </p>
        </div>

        {/* Selector List + Colored Experience Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
          {/* Left Experience Selector with sliding layoutId pill */}
          <div className="lg:col-span-3 rounded-2xl bg-[#F4F4F5] p-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
            {changedData.cases.map((item) => {
              const isActive = item.id === activeCase.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`relative w-full rounded-xl px-3 py-3 flex items-center gap-3 text-left transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-[#111111] hover:bg-white/70'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-exp-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#0D0D0F] shadow-sm"
                    />
                  )}
                  <span className="relative z-10 w-9 h-9 rounded-full overflow-hidden shrink-0">
                    <ClientPersonAvatar
                      variant={avatarVariantMap[item.id]}
                      className="w-9 h-9"
                    />
                  </span>
                  <div className="relative z-10 min-w-0">
                    <p
                      className={`text-[15px] font-semibold tracking-tight truncate ${
                        isActive ? 'text-white' : 'text-[#111111]'
                      }`}
                    >
                      {item.brand}
                    </p>
                    <p
                      className={`text-[11px] truncate ${
                        isActive ? 'text-neutral-400' : 'text-[#71717A]'
                      }`}
                    >
                      {item.project}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right Experience & Metrics Card */}
          <div
            className="lg:col-span-9 rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative transition-colors duration-300 mt-4 lg:mt-0"
            style={{ backgroundColor: activeCase.bg }}
          >
            {/* Top Role Info & CTA */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <motion.span
                  key={`av-${activeCase.id}`}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden shrink-0 shadow-sm -mt-8 sm:-mt-9 ring-4 ring-white/40"
                >
                  <ClientPersonAvatar
                    variant={avatarVariantMap[activeCase.id]}
                    className="w-full h-full"
                  />
                </motion.span>
                <div>
                  <p
                    className="text-[13px] font-semibold"
                    style={{ color: activeCase.textColor }}
                  >
                    {activeCase.person}
                  </p>
                  <p
                    className="text-[12px] opacity-85"
                    style={{ color: activeCase.subTextColor }}
                  >
                    {activeCase.role}
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenProject}
                className="rounded-full bg-white px-4 py-2 text-[12px] font-medium text-[#111111] shadow-xs inline-flex items-center gap-1.5 hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                <span>{activeCase.cta}</span>
                <span aria-hidden="true" className="text-[10px]">
                  ↗
                </span>
              </motion.button>
            </div>

            {/* Animated Role Highlight Quote */}
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={activeCase.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
                className="my-7 sm:my-9 text-[clamp(1.4rem,2.6vw,2.35rem)] font-medium leading-[1.22] tracking-[-0.025em] max-w-[780px]"
                style={{ color: activeCase.textColor }}
              >
                {activeCase.quoteBefore}
                <span
                  className="px-2 py-0.5 rounded-sm box-decoration-clone"
                  style={{
                    backgroundColor: activeCase.highlightBg,
                    color: activeCase.highlightText,
                  }}
                >
                  {activeCase.quoteHighlight}
                </span>
                {activeCase.quoteAfter}
              </motion.blockquote>
            </AnimatePresence>

            {/* 3 White Metric Cards with animated bars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {activeCase.metrics.map((metric) => (
                <div
                  key={`${activeCase.id}-${metric.label}`}
                  className="rounded-xl bg-white p-4 flex flex-col justify-between min-h-[124px] shadow-xs"
                >
                  <p className="text-[12px] font-medium text-[#111111]">
                    {metric.label}
                  </p>

                  <div className="mt-3">
                    <motion.p
                      key={`${activeCase.id}-${metric.value}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="text-3xl sm:text-[34px] font-medium tracking-tight leading-none"
                      style={{ color: activeCase.textColor }}
                    >
                      {metric.value}
                    </motion.p>
                    <p className="mt-1.5 text-[11px] text-[#71717A]">
                      {metric.sub}
                    </p>
                  </div>

                  <div
                    className="mt-3 h-1.5 w-full rounded-full overflow-hidden flex"
                    style={{ backgroundColor: activeCase.barTrack }}
                  >
                    <motion.div
                      key={`${activeCase.id}-bar-${metric.label}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.progress}%` }}
                      transition={{ type: 'spring', stiffness: 140, damping: 20 }}
                      className={`h-full rounded-full ${
                        metric.alignRight ? 'ml-auto' : ''
                      }`}
                      style={{ backgroundColor: activeCase.barColor }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
