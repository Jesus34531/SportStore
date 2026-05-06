import { useState } from 'react'
import './Navbar.css'

type Page = 'home' | 'guantes' | 'camisolas' | 'otros'

interface NavbarProps {
  currentPage: Page
  setCurrentPage: (page: Page) => void
}

const navLinks: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Guantes', page: 'guantes' },
  { label: 'Camisolas', page: 'camisolas' },
  { label: 'Otros', page: 'otros' },
]

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNav = (page: Page) => {
    setCurrentPage(page)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <button className="navbar-logo" onClick={() => handleNav('home')}>
          <span className="logo-icon">⚔</span>
          <span className="logo-text">FIGHT<span>ZONE</span></span>
        </button>

        {/* Desktop links */}
        <ul className="navbar-links">
          {navLinks.map(({ label, page }) => (
            <li key={page}>
              <button
                className={`nav-link ${currentPage === page ? 'active' : ''}`}
                onClick={() => handleNav(page)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA Desktop */}
        <button className="navbar-cta">Contactar</button>

        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navLinks.map(({ label, page }) => (
          <button
            key={page}
            className={`mobile-link ${currentPage === page ? 'active' : ''}`}
            onClick={() => handleNav(page)}
          >
            {label}
          </button>
        ))}
        <button className="mobile-cta">Contactar</button>
      </div>
    </nav>
  )
}