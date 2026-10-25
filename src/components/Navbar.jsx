import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import './Navbar.css'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/research', label: 'Research' },
  { to: '/projects', label: 'Projects' },
  { to: '/publications', label: 'Publications' },
  { to: '/about', label: 'About' },
]

const menus = [
  {
    label: 'Resources',
    links: [
      { to: '/blog', label: 'Blog' },
      { to: '/tutorials', label: 'Tutorials' },
    ],
  },
  {
    label: 'Updates',
    links: [
      { to: '/notices', label: 'Notices' },
      { to: '/news', label: 'News' },
      { to: '/gallery', label: 'Gallery' },
    ],
  },
]

const contactLink = { to: '/contact', label: 'Contact' }

function linkClass({ isActive }) {
  return `navbar__link${isActive ? ' navbar__link--active' : ''}`
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const progressRef = useRef(null)
  const navRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(window.scrollY > 16)
      progressRef.current?.style.setProperty('--progress', max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close an open dropdown when clicking anywhere outside the nav.
  useEffect(() => {
    function onPointerDown(event) {
      if (navRef.current && !navRef.current.contains(event.target)) setOpenMenu(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])

  function closeMenus() {
    setOpen(false)
    setOpenMenu(null)
  }

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Logo />

        <button
          type="button"
          className="navbar__toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav ref={navRef} className={`navbar__links${open ? ' navbar__links--open' : ''}`}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass} onClick={closeMenus}>
              {link.label}
            </NavLink>
          ))}

          {menus.map((menu) => {
            const isOpen = openMenu === menu.label
            const isActive = menu.links.some((link) => pathname.startsWith(link.to))
            return (
              <div key={menu.label} className={`navbar__menu${isOpen ? ' navbar__menu--open' : ''}`}>
                <button
                  type="button"
                  className={`navbar__link navbar__menu-button${isActive ? ' navbar__link--active' : ''}`}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpenMenu(isOpen ? null : menu.label)}
                >
                  {menu.label}
                  <svg className="navbar__chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                <div className="navbar__submenu">
                  {menu.links.map((link) => (
                    <NavLink key={link.to} to={link.to} className="navbar__submenu-link" onClick={closeMenus}>
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            )
          })}

          <NavLink to={contactLink.to} className={linkClass} onClick={closeMenus}>
            {contactLink.label}
          </NavLink>
        </nav>
      </div>
      <div className="navbar__progress" ref={progressRef} aria-hidden="true" />
    </header>
  )
}

export default Navbar
