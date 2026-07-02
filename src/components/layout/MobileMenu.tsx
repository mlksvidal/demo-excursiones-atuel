/**
 * MobileMenu.tsx — Overlay de navegación mobile
 * Full-screen overlay con links de anclaje.
 * Foco atrapado dentro del modal mientras está abierto.
 */

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

interface MobileMenuProps {
  open: boolean
  links: { label: string; href: string }[]
  onClose: () => void
  onNavigate: (href: string) => void
}

export default function MobileMenu({ open, links, onClose, onNavigate }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // Foco al botón de cierre cuando se abre
  useEffect(() => {
    if (open) {
      setTimeout(() => closeRef.current?.focus(), 50)
    }
  }, [open])

  // Focus trap
  useEffect(() => {
    if (!open) return
    const container = menuRef.current
    if (!container) return

    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const focusable = Array.from(container.querySelectorAll<HTMLElement>(focusableSelector))
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleTab)
    return () => window.removeEventListener('keydown', handleTab)
  }, [open])

  return (
    <div
      id="mobile-menu"
      ref={menuRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-modal)',
        background: 'rgba(6, 6, 16, 0.97)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 'var(--s-lg)',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        opacity: open ? 1 : 0,
        transition: 'transform 0.3s var(--ease-smooth), opacity 0.3s ease',
        pointerEvents: open ? 'auto' : 'none',
      }}
    >
      {/* Botón cerrar */}
      <button
        ref={closeRef}
        aria-label="Cerrar menú"
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '1.5rem',
          right: '1.5rem',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--color-text)',
          padding: '10px',
        }}
      >
        <X size={28} aria-hidden="true" />
      </button>

      {/* Logo */}
      <div
        style={{
          position: 'absolute',
          top: '1.5rem',
          left: '1.5rem',
          fontFamily: 'var(--font)',
          fontWeight: 700,
          fontSize: '1.3rem',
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
      </div>

      {/* Links */}
      <nav aria-label="Menú mobile">
        <ul
          style={{
            listStyle: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--s-md)',
          }}
        >
          {links.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(link.href)
                }}
                className="touch-target"
                style={{
                  fontFamily: 'var(--font)',
                  fontSize: 'clamp(1.8rem, 8vw, 3rem)',
                  fontWeight: 600,
                  color: 'var(--color-text)',
                  letterSpacing: '-0.02em',
                  textDecoration: 'none',
                  opacity: open ? 1 : 0,
                  transform: open ? 'translateY(0)' : 'translateY(24px)',
                  transition: `opacity 0.4s ease ${i * 0.06 + 0.1}s, transform 0.4s var(--ease-smooth) ${i * 0.06 + 0.1}s`,
                  display: 'block',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.color = 'var(--color-result)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.color = 'var(--color-text)'
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* CTA */}
      <a
        href="#booking"
        onClick={(e) => {
          e.preventDefault()
          onNavigate('#booking')
        }}
        className="touch-target"
        style={{
          fontFamily: 'var(--font)',
          fontWeight: 600,
          fontSize: 'var(--t-base)',
          color: '#060610',
          background: 'var(--color-result)',
          padding: '14px 36px',
          borderRadius: 'var(--pill)',
          textDecoration: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          opacity: open ? 1 : 0,
          transform: open ? 'translateY(0)' : 'translateY(24px)',
          transition: `opacity 0.4s ease ${links.length * 0.06 + 0.1}s, transform 0.4s var(--ease-smooth) ${links.length * 0.06 + 0.1}s`,
        }}
      >
        Reservá tu excursión
      </a>

      {/* Micro-copy */}
      <p
        className="status-line"
        style={{
          position: 'absolute',
          bottom: '2rem',
          opacity: open ? 0.5 : 0,
          transition: 'opacity 0.4s ease 0.5s',
        }}
      >
        sistema: activo · temporada: abierta
      </p>
    </div>
  )
}
