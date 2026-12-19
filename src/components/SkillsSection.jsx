import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { skillsData } from '../data/portfolioData'
import Reveal from './Reveal'
import { ToolLogo } from './ToolLogos'

const toolTabs = ['All', 'Design', 'Gen AI', 'Video']

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState('All')

  const filteredTools =
    activeTab === 'All'
      ? skillsData.tools
      : skillsData.tools.filter((t) => t.category === activeTab)

  return (
    <section
      id="skills"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-20"
    >
      <Reveal>
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex items-start gap-1.5">
            <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] font-semibold tracking-[-0.03em] leading-none text-[#111111]">
              {skillsData.heading}
            </h2>
            <span className="text-[12px] font-medium text-[#71717A] mt-1 tabular-nums">
              {skillsData.count}
            </span>
          </div>

          <p className="text-[12px] sm:text-[13px] text-[#71717A] leading-snug whitespace-pre-line sm:text-right">
            {skillsData.subtitle}
          </p>
        </div>

        {/* Two Skill Category Cards: Design Skills & Gen AI Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-3">
          <div className="rounded-2xl bg-[#FCE068] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-[18px] sm:text-[20px] font-semibold tracking-tight text-[#3F2E00]">
                Design Skills
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#111111]">
                09 Core
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {skillsData.designSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-white/90 px-3.5 py-1.5 text-[12px] sm:text-[13px] font-medium text-[#111111] shadow-2xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#C4B5FD] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-[18px] sm:text-[20px] font-semibold tracking-tight text-[#1E1B4B]">
                Generative AI Skills
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#111111]">
                06 Core
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {skillsData.genAiSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-white/90 px-3.5 py-1.5 text-[12px] sm:text-[13px] font-medium text-[#111111] shadow-2xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Software & AI Tools with Actual Logos */}
        <div className="rounded-2xl bg-[#F4F4F5] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="text-[17px] sm:text-[19px] font-semibold tracking-tight text-[#111111]">
                Software &amp; AI Tools
              </h3>
              <p className="text-[12px] text-[#71717A]">
                Daily creative stack across graphic design, generative AI, and video editing.
              </p>
            </div>

            <div className="inline-flex items-center rounded-full bg-white p-1 shadow-2xs">
              {toolTabs.map((tab) => {
                const active = activeTab === tab
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`relative rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#52525B] hover:text-[#111111]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skills-tool-tab"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#111111]"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-2.5"
          >
            <AnimatePresence mode="popLayout">
              {filteredTools.map((tool) => (
                <motion.div
                  layout
                  key={tool.id}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.2 }}
                  whileHover={{ y: -2 }}
                  className="rounded-xl bg-white px-3.5 py-3 flex items-center gap-3 shadow-2xs hover:shadow-sm transition-shadow"
                >
                  <ToolLogo id={tool.id} />
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-[#111111] truncate">
                      {tool.name}
                    </p>
                    <p className="text-[11px] text-[#71717A]">{tool.category}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </Reveal>
    </section>
  )
}
