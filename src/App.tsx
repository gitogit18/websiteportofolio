import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Contact from './components/Contact'
import CreativePortfolio from './components/CreativePortfolio'
import useScrollReveal from './hooks/useScrollReveal'
import './styles/layout.css'

function App() {
  const [isCreative, setIsCreative] = useState(false)
  useScrollReveal(isCreative)

  return (
    <div className="portfolio-shell">
      <Navbar
        isCreative={isCreative}
        onTogglePortfolio={() => setIsCreative((previous) => !previous)}
      />

      <div className="book-scene">
        <div className={`book ${isCreative ? 'is-flipped' : ''}`}>
          <div className="book-face book-front">
            <main>
              <Hero />
              <Projects />
              <About />
              <Skills />
              <Contact />
            </main>
          </div>

          <div className="book-face book-back">
            <CreativePortfolio />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
