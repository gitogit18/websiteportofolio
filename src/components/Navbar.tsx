import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Menu, X } from 'lucide-react'
import '../styles/navbar.css'

interface NavbarProps {
  isCreative: boolean
  onTogglePortfolio: () => void
}

function Navbar({ isCreative, onTogglePortfolio }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navigation = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ]

  const handlePortfolioToggle = () => {
    setMenuOpen(false)
    onTogglePortfolio()
  }

  return (
    <header className="navbar">
      <a href="#home" className="brand">
        anggit<span>.</span>
      </a>

      <nav
        className={`nav-links ${menuOpen ? 'active' : ''}`}
        id="main-navigation"
      >
        {navigation.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}

        {/* Mobile-only navigation actions */}
        <div className="nav-mobile-actions">
          <button
            className="nav-creative"
            onClick={handlePortfolioToggle}
          >
            {isCreative ? 'Back to Developer' : 'Creative Portfolio'}
            {isCreative ? (
              <ArrowLeft size={16} />
            ) : (
              <ArrowUpRight size={16} />
            )}
          </button>

          <a
            href="https://www.linkedin.com/in/anggitosulistyo"
            target="_blank"
            rel="noreferrer"
            className="nav-contact"
            onClick={() => setMenuOpen(false)}
          >
            Let's Connect <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>

      {/* Desktop navigation actions */}
      <div className="nav-actions">
        <button
          className="nav-creative"
          onClick={handlePortfolioToggle}
        >
          {isCreative ? 'Back to Developer' : 'Creative Portfolio'}
          {isCreative ? (
            <ArrowLeft size={16} />
          ) : (
            <ArrowUpRight size={16} />
          )}
        </button>

        <a
          href="https://www.linkedin.com/in/anggitosulistyo"
          target="_blank"
          rel="noreferrer"
          className="nav-contact"
        >
          Let's Connect <ArrowUpRight size={16} />
        </a>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  )
}

export default Navbar
