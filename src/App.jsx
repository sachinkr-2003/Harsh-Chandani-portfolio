import { MotionConfig } from 'framer-motion'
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
import Services from './components/Services'
import SkillsSection from './components/SkillsSection'
import StartProjectModal from './components/StartProjectModal'
import StudioBento from './components/StudioBento'
import WhatChanged from './components/WhatChanged'

function App() {
  const [isProjectOpen, setIsProjectOpen] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111111] overflow-x-clip relative">
        <CustomCursor />
        <Navbar onOpenProject={() => setIsProjectOpen(true)} />
        <main>
          <Hero onOpenProject={() => setIsProjectOpen(true)} />
          <FeaturedWork onOpenProject={() => setIsProjectOpen(true)} />
          <StudioBento />
          <Services onOpenProject={() => setIsProjectOpen(true)} />
          <SkillsSection />
          <Clients onOpenProject={() => setIsProjectOpen(true)} />
          <WhatChanged onOpenProject={() => setIsProjectOpen(true)} />
          <Plans onOpenProject={() => setIsProjectOpen(true)} />
          <News />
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
