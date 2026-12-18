import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useEffect, useState } from 'react'
import { allWorkCta, archiveProjects, featuredProjects } from '../data/portfolioData'

const filterTabs = ['All', 'AI Videos', 'Banners', 'Social Media', 'Branding']

function ProjectCard({ project, className = '', index = 0, onSelect }) {
  const [imgError, setImgError] = useState(false)
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [3, -3]), {
    stiffness: 240,
    damping: 26,
  })
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-3, 3]), {
    stiffness: 240,
    damping: 26,
  })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width)
    mouseY.set((e.clientY - rect.top) / rect.height)
  }

  const handleMouseLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(project)}
      data-cursor="Inspect ↗"
      data-cursor-color={project.categoryBg}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        type: 'spring',
        stiffness: 220,
        damping: 24,
        delay: index * 0.08,
      }}
      whileHover={{ y: -5 }}
      className={`group relative rounded-2xl sm:rounded-[20px] overflow-hidden bg-gradient-to-br ${project.fallbackGradient} cursor-pointer block text-left w-full shadow-xs hover:shadow-[0_24px_50px_rgba(0,0,0,0.16)] transition-shadow duration-300 ${className}`}
    >
      {!imgError && (
        <img
          src={project.image}
          alt={`${project.title} — ${project.client}`}
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-black/20 pointer-events-none" />

      {/* Top Pills */}
      <div className="relative z-10 flex items-center justify-between p-3.5 sm:p-4">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium shadow-xs transition-transform duration-300 group-hover:translate-y-0.5"
          style={{
            backgroundColor: project.categoryBg,
            color: project.categoryText,
          }}
        >
          {project.categoryEmoji && <span>{project.categoryEmoji}</span>}
          <span>{project.category}</span>
        </span>

        <span className="inline-flex items-center rounded-full bg-black/45 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-white">
          {project.badgeRight}
        </span>
      </div>

      {/* Bottom Pills */}
      <div className="absolute bottom-0 inset-x-0 z-10 flex flex-wrap items-center justify-between gap-2 p-3.5 sm:p-4">
        <span
          className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[12px] sm:text-[13px] font-medium shadow-sm transition-transform duration-200 group-hover:translate-x-1"
          style={{
            backgroundColor: project.titleBg,
            color: project.titleText,
          }}
        >
          <span className="font-semibold">{project.title}</span>
          <span style={{ color: project.titleSubText }}>{project.client}</span>
          <span
            aria-hidden="true"
            className="text-[11px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            ↗
          </span>
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#111111] px-3.5 py-2 text-[12px] sm:text-[13px] font-medium shadow-sm">
          <span>{project.metricEmoji}</span>
          <span>{project.metricText}</span>
        </span>
      </div>
    </motion.button>
  )
}

function ProjectDetailModal({ project, onClose, onStartSimilar }) {
  useEffect(() => {
    if (!project) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[115] bg-black/55 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[820px] rounded-3xl overflow-hidden bg-white shadow-[0_28px_80px_rgba(0,0,0,0.38)] my-auto"
          >
            {/* Top Artwork Preview */}
            <div className="relative h-56 sm:h-72 bg-[#0D0D0F] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25" />

              <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium shadow-xs"
                  style={{
                    backgroundColor: project.categoryBg,
                    color: project.categoryText,
                  }}
                >
                  <span>{project.categoryEmoji}</span>
                  <span>{project.category}</span>
                </span>

                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-white text-[#111111] px-4 py-1.5 text-[12px] font-medium shadow-sm cursor-pointer"
                >
                  Close
                </motion.button>
              </div>

              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2 text-white">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/80">{project.client}</p>
                </div>
                <span className="rounded-full bg-white text-[#111111] px-3 py-1 text-[12px] font-medium">
                  {project.metricEmoji} {project.metricText}
                </span>
              </div>
            </div>

            {/* Case Study Details */}
            <div className="p-5 sm:p-6">
              <p className="text-[14px] text-[#3F3F46] leading-relaxed">
                {project.summary}
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#F4F4F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                    Deliverables
                  </p>
                  <ul className="mt-2.5 flex flex-col gap-2 text-[13px] text-[#111111]">
                    {project.deliverables?.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <span className="text-[#8B5CF6] font-bold">✓</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#F4F4F5] p-4 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                      Tools &amp; AI Stack
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {project.tools?.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[#111111] shadow-2xs"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => {
                      onClose()
                      onStartSimilar?.()
                    }}
                    className="mt-4 w-full rounded-xl bg-[#0D0D0F] text-white py-2.5 px-4 text-[13px] font-medium hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Start a similar project ↗
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function FeaturedWork({ onOpenProject }) {
  const [showAll, setShowAll] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const tallProject = featuredProjects[0]
  const stackedProjects = featuredProjects.slice(1)

  const filteredArchive =
    activeFilter === 'All'
      ? archiveProjects
      : archiveProjects.filter((p) => p.filterTag === activeFilter)

  return (
    <section
      id="work"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Left Tall Card */}
        <ProjectCard
          project={tallProject}
          index={0}
          onSelect={setSelectedProject}
          className="lg:col-span-8 min-h-[340px] sm:min-h-[500px] lg:h-[640px]"
        />

        {/* Right Stacked Cards */}
        <div className="lg:col-span-4 flex flex-col gap-3 lg:h-[640px]">
          {stackedProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx + 1}
              onSelect={setSelectedProject}
              className="flex-1 min-h-[220px] sm:min-h-[250px]"
            />
          ))}
        </div>
      </div>

      {/* Centered "All work" Toggle Pill (No external link!) */}
      <div className="mt-12 sm:mt-14 flex justify-center">
        <motion.button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
          data-cursor={showAll ? 'Collapse ↑' : 'Expand 06 ↓'}
          data-cursor-color="#FCE068"
          className="bg-[#111111] text-white rounded-full pl-7 pr-6 py-3.5 inline-flex items-center gap-3.5 shadow-[0_14px_30px_rgba(0,0,0,0.14)] hover:bg-neutral-900 cursor-pointer"
        >
          <span className="text-[22px] sm:text-[28px] font-semibold tracking-tight leading-none">
            {showAll ? 'Hide work' : allWorkCta.label}
          </span>

          <span className="relative w-12 h-9 rounded-full overflow-hidden bg-[#312E81] shrink-0 flex items-center justify-center border border-white/15">
            <img
              src={allWorkCta.thumb}
              alt=""
              className="w-full h-full object-cover opacity-90"
            />
            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-semibold text-white bg-black/25">
              AI
            </span>
          </span>

          <span className="text-[12px] font-medium text-neutral-300 self-start mt-0.5 tabular-nums">
            {allWorkCta.count}
          </span>
        </motion.button>
      </div>

      {/* Expandable Interactive All Work Grid (Self-Contained Archive) */}
      <AnimatePresence initial={false}>
        {showAll && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-8">
              {/* Filter Chips */}
              <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                {filterTabs.map((tab) => {
                  const active = activeFilter === tab
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveFilter(tab)}
                      className={`relative rounded-full px-4 py-2 text-[12px] sm:text-[13px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'text-white'
                          : 'bg-[#F4F4F5] text-[#111111] hover:bg-neutral-200'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="work-filter-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#111111] -z-10"
                        />
                      )}
                      {tab}
                    </button>
                  )
                })}
              </div>

              {/* 6-Project Archive Grid */}
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredArchive.map((project, idx) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={idx}
                      onSelect={setSelectedProject}
                      className="min-h-[280px]"
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* In-Page Case Study Lightbox */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={onOpenProject}
      />
    </section>
  )
}
