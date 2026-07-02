/**
 * Booking.tsx — Sección de reserva mock [PREMIUM]
 * Layout asimétrico: copy + datos a la izquierda, form a la derecha.
 * Reveal on-scroll: IntersectionObserver con clase CSS (sin GSAP adicional).
 */

import { useEffect, useRef } from 'react'
import Section from '@/components/layout/Section'
import BookingForm from '@/components/booking/BookingForm'

interface BookingProps {
  selectedExcursionId?: string
}

export default function Booking({ selectedExcursionId }: BookingProps) {
  const copyRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Aplicar estado inicial desde JS (contenido nunca invisible sin JS)
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const els = [copyRef.current, formRef.current].filter(Boolean) as HTMLElement[]
    els.forEach((el) => el.classList.add('reveal-on-scroll'))

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <Section
      id="booking"
      aria-label="Reservar excursión"
      dark
      style={{ paddingBlock: 'var(--s-xl)' }}
    >
      <div className="wrap">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 'var(--s-xl)',
          }}
        >
          <style>{`
            @media (min-width: 768px) {
              #booking-grid {
                grid-template-columns: 1fr 1fr !important;
              }
            }
          `}</style>
          <div id="booking-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--s-xl)' }}>
            {/* Copy izquierda */}
            <div ref={copyRef} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-md)' }}>
              <p className="section-number">05 — Reservá</p>
              <h2
                style={{
                  fontFamily: 'var(--font)',
                  fontWeight: 700,
                  fontSize: 'var(--t-2xl)',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.05,
                  color: 'var(--color-text)',
                }}
              >
                Terreno validado.
                <br />
                <span style={{ color: 'var(--color-result)' }}>Salís mañana.</span>
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-sec)',
                  fontSize: 'var(--t-base)',
                  color: 'var(--color-muted)',
                  maxWidth: '44ch',
                  lineHeight: 1.6,
                }}
              >
                Completá el formulario y un guía de Caudal te confirma disponibilidad
                en menos de 24 horas. Sin pago online — el cierre es por WhatsApp.
              </p>

              {/* Datos clave */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  marginTop: 'var(--s-sm)',
                }}
              >
                {[
                  { mono: 'respuesta', val: 'menos de 24 horas' },
                  { mono: 'pago', val: 'en efectivo o transferencia el día' },
                  { mono: 'cancelación', val: 'hasta 48 hs antes sin cargo' },
                  { mono: 'idioma', val: 'español / inglés básico' },
                ].map(({ mono, val }) => (
                  <div key={mono} style={{ display: 'flex', gap: 'var(--s-sm)' }}>
                    <span className="status-line" style={{ flexShrink: 0, width: '110px' }}>
                      {mono}:
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-sec)',
                        fontSize: 'var(--t-sm)',
                        color: 'var(--color-text)',
                      }}
                    >
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form derecha */}
            <div
              ref={formRef}
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                padding: 'var(--s-lg)',
                transitionDelay: '0.12s',
              }}
            >
              <BookingForm selectedExcursionId={selectedExcursionId} />
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
