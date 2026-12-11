import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  ['About', '/#about'],
  ['Rooms', '/#rooms'],
  ['Amenities', '/#amenities'],
  ['Gallery', '/#gallery'],
  ['Contact', '/#contact'],
]

export default function Header({ onBook }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [location.pathname])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header ${scrolled || menuOpen || location.pathname !== '/' ? 'is-solid' : ''}`}>
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Rove Inn Udaipur home" onClick={closeMenu}>
          <span className="brand-mark">R</span>
          <span className="brand-type"><strong>ROVE INN</strong><small>UDAIPUR · RAJASTHAN</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        </nav>
        <button className="header-book" type="button" onClick={() => { closeMenu(); onBook() }}>Book your stay <ArrowUpRight size={15} strokeWidth={1.7} /></button>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
          {links.map(([label, href], index) => <motion.a key={label} href={href} onClick={closeMenu} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.035 }}>{label}<ArrowUpRight size={15} /></motion.a>)}
          <button type="button" onClick={() => { closeMenu(); onBook() }}>Plan your stay <ArrowUpRight size={16} /></button>
        </motion.nav>}
      </AnimatePresence>
    </header>
  )
}