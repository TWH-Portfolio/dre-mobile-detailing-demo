import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Services', id: 'services' },
  { label: 'Why Us', id: 'why-us' },
  { label: 'Process', id: 'process' },
  { label: 'Reviews', id: 'reviews' },
  { label: 'Contact', id: 'contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function scrollTo(id: string) {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-bg/95 backdrop-blur-md border-b border-border-subtle' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-heading text-xl font-semibold text-cream">
          DRE<span className="text-gold">.</span>
        </a>

        {/* Desktop */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => scrollTo(link.id)}
                className="font-body text-sm font-medium uppercase tracking-wide text-muted transition-colors hover:text-gold"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <a
          href="tel:8082710578"
          className="hidden rounded-sm bg-gold px-5 py-2.5 font-body text-xs font-semibold uppercase tracking-wide text-bg transition-all hover:bg-gold-hover hover:shadow-glow md:inline-block"
        >
          (808) 271-0578
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-6 bg-cream transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-cream transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-cream transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-border-subtle bg-bg/98 backdrop-blur-md md:hidden">
          <ul className="flex flex-col items-center gap-6 py-8">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className="font-body text-sm font-medium uppercase tracking-wide text-cream transition-colors hover:text-gold"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <a
                href="tel:8082710578"
                className="rounded-sm bg-gold px-6 py-3 font-body text-xs font-semibold uppercase tracking-wide text-bg"
              >
                Call Now
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
