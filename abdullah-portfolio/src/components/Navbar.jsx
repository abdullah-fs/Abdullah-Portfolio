import { useState } from 'react'
import { FaPhoneAlt, FaBars, FaTimes } from 'react-icons/fa'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Skills', href: '#skills' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#home" className="text-2xl font-bold">
          <span className="text-accent">A</span>bdullah
        </a>

        <ul className="hidden gap-8 md:flex">
          {links.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="font-medium transition-colors hover:text-accent">
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <a href="tel:+923138056055" className="hidden items-center gap-2 text-sm text-accent md:flex">
          <FaPhoneAlt /> +92 3138056055
        </a>

        <button
          className="text-2xl md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col gap-4 border-t border-white/10 px-5 py-4 md:hidden">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block font-medium hover:text-accent"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}