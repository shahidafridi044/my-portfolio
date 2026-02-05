import { useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Skills } from './components/sections/Skills'
import { LeetCodeStats } from './components/sections/LeetCodeStats'
import { Projects } from './components/sections/Projects'
import { Education } from './components/sections/Education'
import { Internship } from './components/sections/Internship'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import portfolioData from './data/portfolio.json'

import { Background } from './components/ui/Background'

function App() {
  const { name, title, tagline } = portfolioData.personalInfo

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary/30 selection:text-white relative">
      <Helmet>
        <title>{name} | {title}</title>
        <meta name="description" content={tagline} />
      </Helmet>

      <Background />
      <Navbar />

      <main className="space-y-0 relative z-10">
        <Hero />
        <Skills />
        <LeetCodeStats />
        <Projects />
        <div className="bg-black/20">
          <Education />
          <Internship />
        </div>
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
