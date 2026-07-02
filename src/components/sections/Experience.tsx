/**
 * Experience.tsx — Sección Experiencia / Seguridad / Guías + CTA
 * Layout asimétrico Inkbrand. Iconos Lucide. Reveal on-scroll.
 */

import { useRef, useEffect, type RefObject } from 'react'
import { ShieldCheck, Award, Package, Binoculars } from 'lucide-react'
import Section from '@/components/layout/Section'
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap'
import { useSmoothScroll } from '@/providers/SmoothScrollProvider'

const BLOQUES = [
  {
    Icon: ShieldCheck,
    titulo: 'Protocolo de seguridad',
    copy: 'Cada excursión tiene un protocolo escrito, revisado y ejecutado en campo. Equipo de rescate presente en todas las actividades técnicas. Seguros de accidentes personales incluidos.',
    mono: 'norma: fetram · fasa nivel 2 · cobertura: activa',
  },
  {
    Icon: Award,
    titulo: 'Guías habilitados',
    copy: 'Todos los guías tienen matrícula provincial vigente y certificación FETRAM (agua) o FASA (verticales). Entrenamiento anual y revalidación de primeros auxilios.',
    mono: 'certificación: FETRAM / FASA · actualización: anual',
  },
  {
    Icon: Package,
    titulo: 'Equipamiento técnico',
    copy: 'Chalecos salvavidas certificados EN ISO 12402, cascos UIAA, neoprenos y arneses revisados antes de cada salida. Sin equipo de exhibición.',
    mono: 'revisión: previa a cada salida · norma: EN ISO 12402',
  },
  {
    Icon: Binoculars,
    titulo: 'Qué llevar',
    copy: 'Ropa cómoda, calzado cerrado y protector solar. Todo lo técnico lo ponemos nosotros. Para trekking largo: botines de montaña. Para agua: traje de baño debajo del neopreno.',
    mono: 'equipo técnico: incluido · ropa personal: propia',
  },
]

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null) as RefObject<HTMLElement>
  const bloquesRef = useRef<HTMLDivElement>(null)
  const { scrollTo } = useSmoothScroll()

  useEffect(() => {
    if (prefersReducedMotion() || !bloquesRef.current) return

    const items = Array.from(bloquesRef.current.children) as HTMLElement[]
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: bloquesRef.current,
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

  return (
    <Section
      id="experiencia"
      aria-label="Experiencia, seguridad y guías Caudal"
      ref={sectionRef}
      dark={false}
      style={{ paddingBlock: 'var(--s-xl)' }}
    >
      <div className="wrap">
        {/* Header asimétrico */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 'var(--s-lg)',
            marginBottom: 'var(--s-xl)',
          }}
        >
          <style>{`
            @media (min-width: 768px) {
              #exp-header {
                grid-template-columns: 1fr 1fr !important;
                align-items: end;
              }
            }
          `}</style>
          <div
            id="exp-header"
            style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--s-md)' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
              <p className="section-number">05 — Confianza</p>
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
                Cada excursión
                <br />
                <span style={{ color: 'var(--color-process)' }}>es un protocolo.</span>
              </h2>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                gap: 'var(--s-sm)',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-sec)',
                  fontSize: 'var(--t-base)',
                  color: 'var(--color-muted)',
                  lineHeight: 1.6,
                }}
              >
                No hay improvisación en terreno técnico.
                El cañón tiene sus propias reglas — Caudal las conoce.
              </p>
              <p className="status-line">
                guías: {'>'}10 años en el cañón · accidentes graves: 0
              </p>
            </div>
          </div>
        </div>

        {/* Bloques de confianza */}
        <div
          ref={bloquesRef}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 'var(--s-sm)',
          }}
        >
          <style>{`
            @media (min-width: 640px) {
              #exp-bloques { grid-template-columns: repeat(2, 1fr) !important; }
            }
            @media (min-width: 1024px) {
              #exp-bloques { grid-template-columns: repeat(4, 1fr) !important; }
            }
          `}</style>
          <div
            id="exp-bloques"
            ref={bloquesRef}
            style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--s-sm)' }}
          >
            {BLOQUES.map(({ Icon, titulo, copy, mono }) => (
              <div
                key={titulo}
                style={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  padding: 'var(--s-md)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--s-sm)',
                  transition: 'border-color var(--dur-mid)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement
                  el.style.borderColor = 'var(--color-process)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement
                  el.style.borderColor = 'var(--color-border)'
                }}
              >
                <Icon
                  size={28}
                  aria-hidden="true"
                  style={{ color: 'var(--color-result)', flexShrink: 0 }}
                />
                <h3
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 600,
                    fontSize: 'var(--t-base)',
                    color: 'var(--color-text)',
                    lineHeight: 1.2,
                  }}
                >
                  {titulo}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-sec)',
                    fontSize: 'var(--t-sm)',
                    color: 'var(--color-muted)',
                    lineHeight: 1.55,
                    flexGrow: 1,
                  }}
                >
                  {copy}
                </p>
                <p className="status-line">{mono}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA final */}
        <div
          style={{
            marginTop: 'var(--s-xl)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--s-md)',
            borderTop: '1px solid var(--color-border)',
            paddingTop: 'var(--s-lg)',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-sec)',
              fontSize: 'var(--t-lg)',
              color: 'var(--color-text)',
              maxWidth: '40ch',
              lineHeight: 1.4,
            }}
          >
            ¿Tenés dudas sobre qué excursión se adapta a tu nivel?
          </p>
          <a
            href="#booking"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('#booking', { offset: -80 })
            }}
            className="touch-target"
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 600,
              fontSize: 'var(--t-base)',
              color: '#060610',
              background: 'var(--color-result)',
              padding: '14px 32px',
              borderRadius: 'var(--pill)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              whiteSpace: 'nowrap',
              transition: 'opacity var(--dur-fast), transform var(--dur-fast)',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.opacity = '0.88'
              el.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.opacity = '1'
              el.style.transform = 'translateY(0)'
            }}
          >
            Consultá disponibilidad
          </a>
        </div>
      </div>
    </Section>
  )
}
