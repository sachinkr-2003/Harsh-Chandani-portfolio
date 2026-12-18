import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { studioData } from '../data/portfolioData'
import { JonasAvatar, LeaAvatar, NicoAvatar } from './Avatars'
import Reveal from './Reveal'

function CursorTag({ name, bg, textColor, Avatar, className = '', drift = {} }) {
  return (
    <motion.div
      animate={drift}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className={`hidden lg:inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-[0_6px_18px_rgba(0,0,0,0.14)] select-none pointer-events-none border border-white/60 ${className}`}
      style={{ backgroundColor: bg, color: textColor }}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        className="absolute -top-3.5 -left-3.5 drop-shadow-sm"
        aria-hidden="true"
      >
        <path
          d="M4 3L20 10L12.5 13L9.5 20.5L4 3Z"
          fill={bg}
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <span className="w-4 h-4 rounded-full overflow-hidden shrink-0">
        <Avatar className="w-4 h-4" />
      </span>
      <span>{name}</span>
    </motion.div>
  )
}

function BrandMarks() {
  const tags = ['Figma', 'Midjourney', 'Higgsfield', 'OpenArt', 'Sora']
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 py-2 text-[#111111]">
      {tags.map((tag, idx) => (
        <motion.span
          key={tag}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.06, duration: 0.35 }}
          whileHover={{ y: -2, scale: 1.05 }}
          className="rounded-md bg-white/80 px-2 py-1 text-[10px] font-bold shadow-2xs cursor-default"
        >
          {tag}
        </motion.span>
      ))}
    </div>
  )
}

export default function StudioBento() {
  const { stats, teamCard, whoDoesWhatLabel } = studioData
  const [activeMemberId, setActiveMemberId] = useState('genai')

  const activeMember =
    teamCard.members.find((m) => m.id === activeMemberId) ?? teamCard.members[1]

  const memberAvatarMap = {
    design: NicoAvatar,
    genai: LeaAvatar,
    tools: JonasAvatar,
  }

  return (
    <section
      id="studio"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20"
    >
      {/* Statement + Floating Multiplayer Cursors */}
      <Reveal>
        <div className="relative flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-10">
          <div className="relative max-w-[980px]">
            <h2 className="text-[clamp(1.5rem,2.7vw,2.55rem)] font-medium leading-[1.2] tracking-[-0.03em]">
              <span className="text-[#111111]">Harsh Chandani</span>{' '}
              <span className="text-[#8A8A8E]">is a</span>{' '}
              <span className="text-[#111111]">
                graphic designer &amp; Gen AI expert
              </span>{' '}
              <span className="text-[#8A8A8E]">in Hyderabad. Crafting</span>{' '}
              <span className="text-[#111111]">brand identities,</span>{' '}
              <span className="text-[#8A8A8E]">producing</span>{' '}
              <span className="text-[#111111]">AI videos &amp; banners,</span>{' '}
              <span className="text-[#8A8A8E]">and scaling</span>{' '}
              <span className="text-[#111111]">
                social campaigns built for real audiences.
              </span>
            </h2>

            {/* Organic drifting multiplayer cursor badges */}
            <CursorTag
              name="Design"
              bg="#C4B5FD"
              textColor="#1E1B4B"
              Avatar={NicoAvatar}
              drift={{ x: [0, 10, -5, 0], y: [0, -8, 4, 0] }}
              className="absolute left-[43%] top-[36%]"
            />
            <CursorTag
              name="Gen AI"
              bg="#FCE068"
              textColor="#422006"
              Avatar={LeaAvatar}
              drift={{ x: [0, -10, 6, 0], y: [0, 6, -6, 0] }}
              className="absolute left-[34%] -bottom-5"
            />
            <CursorTag
              name="Prompts"
              bg="#F9A8D4"
              textColor="#831843"
              Avatar={JonasAvatar}
              drift={{ x: [0, -7, 7, 0], y: [0, -9, 3, 0] }}
              className="absolute right-2 xl:-right-10 top-[42%]"
            />
          </div>

          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href="#changed"
            className="shrink-0 self-start inline-flex items-center gap-2.5 rounded-full bg-[#F4F4F5] hover:bg-neutral-200 transition-colors px-3.5 py-2 text-[13px] font-medium text-[#111111]"
          >
            <span className="flex -space-x-1.5">
              <span className="w-6 h-6 rounded-full overflow-hidden ring-2 ring-white bg-[#FCE068]">
                <NicoAvatar className="w-6 h-6" />
              </span>
              <span className="w-6 h-6 rounded-full overflow-hidden ring-2 ring-white">
                <LeaAvatar className="w-6 h-6" />
              </span>
              <span className="w-6 h-6 rounded-full overflow-hidden ring-2 ring-white">
                <JonasAvatar className="w-6 h-6" />
              </span>
            </span>
            <span>{whoDoesWhatLabel}</span>
            <span aria-hidden="true" className="text-[11px]">
              ↗
            </span>
          </motion.a>
        </div>
      </Reveal>

      {/* Metrics & Skills Bento Grid */}
      <Reveal delay={80}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* Left 8 columns */}
          <div className="lg:col-span-8 flex flex-col gap-3">
            {/* Top Row: 30+ (Purple) + 16+ (Yellow) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              {/* 30+ Purple Card */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                className="md:col-span-7 bg-[#C4B5FD] rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-h-[240px] relative overflow-hidden hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)] transition-shadow"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-5xl sm:text-[54px] font-semibold tracking-tight leading-none text-[#111111]">
                    {stats.shops.value}
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full bg-white pl-1.5 pr-3 py-1 text-[11px] sm:text-[12px] font-medium text-[#111111] shadow-xs">
                    <img
                      src={stats.shops.projectThumb}
                      alt=""
                      className="w-5 h-5 rounded-full object-cover"
                    />
                    <span>{stats.shops.projectBadge}</span>
                    <span className="text-[10px] text-neutral-400">
                      {stats.shops.projectTag}
                    </span>
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-6">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {stats.shops.cities.map((city) => (
                        <span
                          key={city.name}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#111111]"
                        >
                          <span>{city.name}</span>
                          <span className="text-neutral-400">{city.count}</span>
                        </span>
                      ))}
                    </div>

                    <div>
                      <p className="text-[13px] font-medium text-[#111111]">
                        {stats.shops.title}
                      </p>
                      <p className="text-[12px] text-[#3B0764]/75">
                        {stats.shops.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Animated Bar Chart 22 -> 26 */}
                  <div className="flex items-end gap-1.5 h-[105px] sm:h-[135px] shrink-0 pt-2">
                    {stats.shops.bars.map((bar, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${bar.height}%` }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          type: 'spring',
                          stiffness: 180,
                          damping: 22,
                          delay: idx * 0.08,
                        }}
                        className="w-7 sm:w-8 rounded-t-lg flex flex-col items-center justify-start pt-1.5 text-[10px] font-medium overflow-hidden"
                        style={{
                          backgroundColor: bar.active ? '#0D0D0F' : '#A799EB',
                          color: bar.active ? '#FFFFFF' : '#3B0764',
                        }}
                      >
                        {bar.label && <span>{bar.label}</span>}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* 16+ Yellow Card */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                className="md:col-span-5 bg-[#FCE068] rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-h-[240px]"
              >
                <div className="flex items-start justify-between">
                  <span className="text-5xl sm:text-[54px] font-semibold tracking-tight leading-none text-[#111111]">
                    {stats.brands.value}
                  </span>

                  <motion.span
                    animate={{ rotate: [0, 12, -12, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-lg inline-block"
                    aria-hidden="true"
                  >
                    🎨
                  </motion.span>
                </div>

                <div className="my-4">
                  <BrandMarks />
                </div>

                <div>
                  <p className="text-[13px] font-medium text-[#111111]">
                    {stats.brands.title}
                  </p>
                  <p className="text-[12px] text-[#422006]/75">
                    {stats.brands.subtitle}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Bottom Row: 5 Certs (Sky Blue) + 4+ yrs (Pink) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              {/* 5 Certifications Sky Blue Card */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                className="md:col-span-4 bg-[#A5D8FF] rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-h-[230px]"
              >
                <div className="flex items-start justify-between">
                  <span className="text-5xl sm:text-[54px] font-semibold tracking-tight leading-none text-[#111111]">
                    {stats.awards.value}
                  </span>
                  <motion.span
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-lg inline-block"
                    aria-hidden="true"
                  >
                    🏆
                  </motion.span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 my-4">
                  {stats.awards.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#111111]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <div>
                  <p className="text-[13px] font-medium text-[#111111]">
                    {stats.awards.title}
                  </p>
                  <p className="text-[12px] text-[#0C4A6E]/75">
                    {stats.awards.subtitle}
                  </p>
                </div>
              </motion.div>

              {/* 4+ yrs Pink Card */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                className="md:col-span-8 bg-[#F9A8D4] rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-h-[230px] relative overflow-hidden hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)] transition-shadow"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-5xl sm:text-[54px] font-semibold tracking-tight leading-none text-[#111111]">
                    {stats.tickets.value}
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full bg-white pl-1.5 pr-3 py-1 text-[11px] sm:text-[12px] font-medium text-[#111111] shadow-xs">
                    <span className="w-5 h-5 rounded-full bg-[#111111] flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-[#F43F5E]" />
                    </span>
                    <span>{stats.tickets.projectBadge}</span>
                    <span className="text-[10px] text-neutral-400">
                      {stats.tickets.projectTag}
                    </span>
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-4">
                  <div className="flex flex-col gap-3">
                    <span className="inline-flex w-fit rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#111111]">
                      {stats.tickets.pill}
                    </span>

                    <div>
                      <p className="text-[13px] font-medium text-[#111111]">
                        {stats.tickets.title}
                      </p>
                      <p className="text-[12px] text-[#831843]/75">
                        {stats.tickets.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Animated Journey Comparison Bars */}
                  <div className="flex items-end gap-1.5 shrink-0 h-[132px]">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: 60 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ type: 'spring', stiffness: 180, damping: 22, delay: 0.1 }}
                      className="w-24 sm:w-28 rounded-t-lg bg-[#DB8DB7] px-3 py-2 flex flex-col justify-between text-[#500724] overflow-hidden"
                    >
                      <span className="text-[10px] font-medium">
                        {stats.tickets.beforeLabel}
                      </span>
                      <span className="text-base font-semibold leading-none">
                        {stats.tickets.beforeValue}
                      </span>
                    </motion.div>

                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: 132 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ type: 'spring', stiffness: 180, damping: 22, delay: 0.22 }}
                      className="w-24 sm:w-28 rounded-t-lg bg-[#0D0D0F] px-3 py-2.5 flex flex-col justify-start gap-1 text-white overflow-hidden"
                    >
                      <span className="text-[10px] text-neutral-400 font-medium">
                        {stats.tickets.afterLabel}
                      </span>
                      <span className="text-lg font-semibold leading-none">
                        {stats.tickets.afterValue}
                      </span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right 4 columns: Interactive Core Skills Black Card */}
          <div className="lg:col-span-4 bg-[#0D0D0F] text-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-h-[480px]">
            <div>
              <h3 className="text-[26px] sm:text-[30px] font-semibold leading-[1.1] tracking-tight whitespace-pre-line">
                {teamCard.heading}
              </h3>
              <p className="mt-3 text-[13px] text-neutral-400 leading-relaxed max-w-[320px]">
                {teamCard.description}
              </p>
            </div>

            {/* Interactive Skill Group Switcher with sliding layoutId pill */}
            <div className="my-6 flex flex-col gap-1.5">
              {teamCard.members.map((member) => {
                const isActive = member.id === activeMemberId
                const Avatar = memberAvatarMap[member.id]

                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => setActiveMemberId(member.id)}
                    className={`relative w-full flex items-center justify-between rounded-xl px-3 py-2 text-left transition-colors cursor-pointer ${
                      isActive ? 'text-[#111111]' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-skill-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-white shadow-sm"
                      />
                    )}

                    <span className="relative z-10 flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full overflow-hidden shrink-0 bg-[#FCE068]">
                        <Avatar className="w-7 h-7" />
                      </span>
                      <span
                        className={`text-[18px] sm:text-[20px] font-semibold tracking-tight ${
                          isActive ? 'text-[#111111]' : 'text-neutral-400'
                        }`}
                      >
                        {member.name}
                      </span>
                    </span>

                    {isActive && (
                      <span className="relative z-10 text-orange-500 text-sm" aria-hidden="true">
                        ✏️
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            {/* Bottom Active Skills Details with AnimatePresence */}
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMember.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-start gap-2.5"
                >
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#22C55E] ring-3 ring-[#22C55E]/25 shrink-0" />
                  <div className="text-[12px] leading-snug">
                    <p className="font-medium text-white">{activeMember.status}</p>
                    <p className="text-neutral-400">{activeMember.role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href="#changed"
                className="mt-4 inline-flex items-center rounded-full bg-white text-[#111111] px-4 py-2 text-[13px] font-medium hover:bg-neutral-200 transition-colors"
              >
                {teamCard.buttonLabel}
              </motion.a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
