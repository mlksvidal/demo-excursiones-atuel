/**
 * Navbar.tsx — Navegación sticky Caudal
 * - Transparente → glass al scrollear
 * - Desktop: links inline
 * - Mobile (<768px): hamburger → MobileMenu overlay
 * - CTA "Reservá" → ancla #booking
 */

import { useState, useEffect, useCallback } from 'react'
import { Menu } from 'lucide-react'
import MobileMenu from './MobileMenu'
import { useSmoothScroll } from '@/providers/SmoothScrollProvider'

const NAV_LINKS = [
  { label: 'Excursiones', href: '#excursiones' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Mapa', href: '#mapa' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollTo } = useSmoothScroll()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Cerrar menú con Esc
  useEffect(() => {
    if (!menuOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [menuOpen])

  // Bloquear scroll del body cuando el menú está abierto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNavClick = useCallback(
    (href: string) => {
      scrollTo(href, { offset: -72 })
    },
    [scrollTo]
  )

  const handleMobileNavClick = useCallback(
    (href: string) => {
      setMenuOpen(false)
      setTimeout(() => {
        scrollTo(href, { offset: -72 })
      }, 320)
    },
    [scrollTo]
  )

  return (
    <>
      <header
        role="banner"
        className={isScrolled ? 'navbar-glass' : ''}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          width: '100%',
          zIndex: 'var(--z-sticky)',
          transition: 'background 0.35s ease, border-color 0.35s ease',
          background: isScrolled ? undefined : 'transparent',
          border: isScrolled ? undefined : 'none',
        }}
      >
        <div
          className="wrap"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 'var(--nav-height)',
          }}
        >
          {/* Logo wordmark */}
          <a
            href="#"
            aria-label="Caudal — Inicio"
            onClick={(e) => {
              e.preventDefault()
              scrollTo(0)
            }}
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
              letterSpacing: '-0.03em',
              color: 'var(--color-text)',
              display: 'flex',
              alignItems: 'center',
              gap: '3px',
            }}
          >
            Caudal
            <span
              aria-hidden="true"
              style={{
                display: 'inline-block',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--color-result)',
                marginBottom: '2px',
              }}
            />
          </a>

          {/* Desktop nav */}
          <nav
            aria-label="Navegación principal"
            style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-md)' }}
            className="hidden-mobile"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link.href)
                }}
                className="touch-target"
                style={{
                  fontFamily: 'var(--font)',
                  fontSize: 'var(--t-sm)',
                  fontWeight: 500,
                  color: 'var(--color-muted)',
                  transition: 'color var(--dur-fast)',
                  textDecoration: 'underline',
                  textDecorationColor: 'transparent',
                  textUnderlineOffset: '3px',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.color = 'var(--color-text)'
                  el.style.textDecorationColor = 'var(--color-process)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.color = 'var(--color-muted)'
                  el.style.textDecorationColor = 'transparent'
                }}
              >
                {link.label}
              </a>
            ))}

            {/* CTA Reservá */}
            <a
              href="#booking"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick('#booking')
              }}
              className="touch-target"
              style={{
                fontFamily: 'var(--font)',
                fontSize: 'var(--t-sm)',
                fontWeight: 600,
                color: '#060610',
                background: 'var(--color-result)',
                padding: '8px 20px',
                borderRadius: 'var(--pill)',
                transition: 'opacity var(--dur-fast), transform var(--dur-fast)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.opacity = '0.88'
                el.style.transform = 'translateY(-1px)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.opacity = '1'
                el.style.transform = 'translateY(0)'
              }}
            >
              Reservá
            </a>
          </nav>

          {/* Hamburger mobile */}
          <button
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="show-mobile touch-target"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-text)',
              padding: '10px',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>

        {/* Skip link */}
        <a href="#main-content" className="skip-link">
          Ir al contenido
        </a>
      </header>

      {/* Mobile menu overlay */}
      <MobileMenu
        open={menuOpen}
        links={NAV_LINKS}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleMobileNavClick}
      />

      {/* CSS para mostrar/ocultar según breakpoint */}
      <style>{`
        .hidden-mobile { display: flex; }
        .show-mobile   { display: none; }

        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: flex !important; }
        }
      `}</style>
    </>
  )
}
