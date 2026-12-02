
import { useState } from 'react'

import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react'

import {
  FaGithub,
  FaLinkedin,
} from 'react-icons/fa6'

import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navigation = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <main>
      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="brand">
          anggit<span>.</span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="https://www.linkedin.com/in/anggitosulistyo"
          target="_blank"
          rel="noreferrer"
          className="nav-contact"
        >
          Let's Connect <ArrowUpRight size={16} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">

          <div className="availability">
            <span className="availability-dot"></span>
            SOFTWARE DEVELOPER
          </div>

          <h1>
            Building digital
            <br />
            experiences through
            <br />
            <span>code.</span>
          </h1>

          <p className="hero-description">
            Hi, I'm Anggit. A software developer passionate about
            building mobile and web applications that solve
            real-world problems.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              Explore Projects
              <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="button-secondary">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/gitogit18"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={19} />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/anggitosulistyo"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={19} />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Developer Code Card */}
        <div className="hero-decoration">

          <div className="decoration-circle circle-one"></div>
          <div className="decoration-circle circle-two"></div>

          <div className="code-card">

            <div className="code-card-header">
              <span></span>
              <span></span>
              <span></span>
              <p>developer.ts</p>
            </div>

            <div className="code-content">
              <p>
                <span className="code-purple">const</span> developer = {'{'}
              </p>

              <p className="indent">
                name: <span className="code-green">'Anggit'</span>,
              </p>

              <p className="indent">
                role: <span className="code-green">'Software Developer'</span>,
              </p>

              <p className="indent">
                passion: <span className="code-green">'Building things'</span>,
              </p>

              <p className="indent">
                learning: <span className="code-green">true</span>,
              </p>

              <p>{'}'}</p>
            </div>

            <div className="code-card-footer">
              <span className="availability-dot"></span>
              Always learning, always building.
            </div>

          </div>
        </div>

        {/* Scroll Indicator */}
        <a href="#projects" className="scroll-indicator">
          <ArrowDown size={16} />
          SCROLL TO EXPLORE
        </a>

      </section>
    </main>
  )
}

export default App
