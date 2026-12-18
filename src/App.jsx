import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { useState } from 'react'
import Clients from './components/Clients'
import ContactCTA from './components/ContactCTA'
import CustomCursor from './components/CustomCursor'
import FeaturedWork from './components/FeaturedWork'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import News from './components/News'
import Plans from './components/Plans'
import RightNow from './components/RightNow'
import Services from './components/Services'
import SkillMarquee from './components/SkillMarquee'
import StartProjectModal from './components/StartProjectModal'
import StudioBento from './components/StudioBento'
import WhatChanged from './components/WhatChanged'

function ScrollProgressLine() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#F59E0B] z-[60] pointer-events-none"
    />
  )
}

function App() {
  const [isProjectOpen, setIsProjectOpen] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111111] overflow-x-clip relative">
        <CustomCursor />
        <ScrollProgressLine />
        <Navbar onOpenProject={() => setIsProjectOpen(true)} />
        <main>
          <Hero onOpenProject={() => setIsProjectOpen(true)} />
          <FeaturedWork onOpenProject={() => setIsProjectOpen(true)} />
          <SkillMarquee />
          <StudioBento />
          <Services onOpenProject={() => setIsProjectOpen(true)} />
          <Clients onOpenProject={() => setIsProjectOpen(true)} />
          <WhatChanged onOpenProject={() => setIsProjectOpen(true)} />
          <Plans onOpenProject={() => setIsProjectOpen(true)} />
          <News />
          <RightNow />
          <ContactCTA onOpenProject={() => setIsProjectOpen(true)} />
        </main>
        <Footer />
        <StartProjectModal
          isOpen={isProjectOpen}
          onClose={() => setIsProjectOpen(false)}
        />
      </div>
    </MotionConfig>
  )
}

export default App
