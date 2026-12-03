
import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Menu, X } from 'lucide-react'

interface NavbarProps {
    isCreative: boolean
  onTogglePortfolio: () => void
}

function Navbar({ isCreative, onTogglePortfolio}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navigation = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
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

      <div className="nav-actions">
        <button
        className="nav-creative"
        onClick={() => {
            setMenuOpen(false)
            onTogglePortfolio()
        }}
        >
        {isCreative ? 'Back to Developer' : 'Creative Portfolio'}
        {isCreative ? <ArrowLeft size={16} /> : <ArrowUpRight size={16} />}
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
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  )
}

export default Navbar
