/**
 * Excursions.tsx — Catálogo de excursiones (grid responsive + reveal GSAP)
 * Grid: 1 col mobile → 2 tablet → 3 desktop
 * Reveal staggered on-scroll con ScrollTrigger.
 * "Reservá esta" → pre-selecciona en booking (via context + scroll).
 */

import { useRef, useEffect, useCallback, type RefObject } from 'react'
import { excursiones } from '@/data/excursions'
import ExcursionCard from '@/components/excursions/ExcursionCard'
import Section from '@/components/layout/Section'
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap'
import { useSmoothScroll } from '@/providers/SmoothScrollProvider'

interface ExcursionsProps {
  onSelectExcursion?: (id: string) => void
}

export default function Excursions({ onSelectExcursion }: ExcursionsProps) {
  const sectionRef = useRef<HTMLElement>(null) as RefObject<HTMLElement>
  const cardsRef = useRef<HTMLDivElement>(null)
  const { scrollTo } = useSmoothScroll()

  useEffect(() => {
    if (prefersReducedMotion() || !cardsRef.current) return

    const cards = Array.from(cardsRef.current.children) as HTMLElement[]
    if (cards.length === 0) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => {
      ctx.revert()
      ScrollTrigger.refresh()
    }
  }, [])

  const handleReservar = useCallback(
    (id: string) => {
      onSelectExcursion?.(id)
      setTimeout(() => {
        scrollTo('#booking', { offset: -80 })
      }, 80)
    },
    [onSelectExcursion, scrollTo]
  )

  return (
    <Section
      id="excursiones"
      aria-label="Catálogo de excursiones"
      ref={sectionRef}
      dark={false}
      style={{ paddingBlock: 'var(--s-xl)' }}
    >
      <div className="wrap">
        {/* Header de sección */}
        <div
          style={{
            marginBottom: 'var(--s-lg)',
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 'var(--s-sm)',
          }}
        >
          <p className="section-number">02 — Excursiones</p>
          <h2
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: 'var(--t-2xl)',
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: 'var(--color-text)',
              maxWidth: '18ch',
            }}
          >
            Seis rutas.
            <br />
            <span style={{ color: 'var(--color-result)' }}>Un solo cañón.</span>
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-sec)',
              fontSize: 'var(--t-base)',
              color: 'var(--color-muted)',
              maxWidth: '52ch',
              lineHeight: 1.6,
              marginTop: 'var(--s-xs)',
            }}
          >
            Desde iniciación hasta técnico. Cada excursión tiene un protocolo,
            un guía habilitado y un tramo del Atuel que le pertenece.
          </p>
        </div>

        {/* Grid de cards */}
        <div
          ref={cardsRef}
          className="excursion-grid"
          style={{ gap: 'var(--s-sm)' }}
        >
          {excursiones.map((exc, i) => (
            <ExcursionCard
              key={exc.id}
              excursion={exc}
              index={i}
              onReservar={handleReservar}
            />
          ))}
        </div>

        {/* CTA de sección */}
        <div
          style={{
            marginTop: 'var(--s-lg)',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <p className="status-line">
            temporada abr-oct · consultar disponibilidad invierno
          </p>
        </div>
      </div>
    </Section>
  )
}
