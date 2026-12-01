import React, { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/squad', label: 'Squad' },
  { to: '/join', label: 'Join Us' },
  { to: '/contact', label: 'Contact' },
]

const linkClass = (base) => ({ isActive }) => `${base} ${isActive ? 'is-active' : ''}`

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setIsOpen(false), [pathname])

  return (
    <header className="site-nav">
      <NavLink to="/" className="site-nav__logo" aria-label="TuS Cricket home">
        <img src="/logo.png" alt="" />
      </NavLink>

      <nav className="site-nav__pill" aria-label="Main">
        {LINKS.map(({ to, label }) => (
          <NavLink key={to} to={to} end className={linkClass('site-nav__link')}>{label}</NavLink>
        ))}
      </nav>

      <button
        className="site-nav__toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {isOpen && (
        <nav className="site-nav__sheet" aria-label="Mobile">
          {LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end className={linkClass('site-nav__sheet-link')}>{label}</NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Navbar
