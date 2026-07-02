/**
 * Hero.tsx — Hero inmersivo Caudal [PREMIUM]
 * - Imagen de fondo a sangre (100svh) con overlay dark Inkbrand
 * - Headline Space Grotesk heroico con clip-path reveal (GSAP)
 * - Micro-copy en mono (voz lab)
 * - CTA → ancla #booking
 * - Scroll cue animado (CSS float, desactivado en reduced-motion)
 * - Dimensiones fijas en img para evitar layout shift (CLS=0)
 * - Parallax leve en desktop (desactivado en mobile + reduced-motion)
 */

import { useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap'
import { useSmoothScroll } from '@/providers/SmoothScrollProvider'

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLAnchorElement>(null)
  const monoRef = useRef<HTMLParagraphElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const { scrollTo } = useSmoothScroll()

  useEffect(() => {
    if (prefersReducedMotion()) {
      // Sin animación — mostrar todo inmediatamente
      return
    }

    const container = containerRef.current

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // Clip-path reveal en headline: de bottom a top
      tl.fromTo(
        headlineRef.current,
        { clipPath: 'inset(0 0 100% 0)', y: 20, opacity: 0 },
        { clipPath: 'inset(0 0 0% 0)', y: 0, opacity: 1, duration: 1.1 }
      )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.5'
        )
        .fromTo(
          monoRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 12, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6 },
          '-=0.2'
        )

      // Parallax sutil en imagen (solo desktop ≥768px)
      const isMobile = window.matchMedia('(max-width: 767px)').matches
      if (!isMobile && imgRef.current) {
        gsap.to(imgRef.current, {
          yPercent: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, container ?? undefined)

    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === container) t.kill()
      })
    }
  }, [])

  return (
    <section
      ref={containerRef}
      id="hero"
      aria-label="Caudal — Expediciones en el Cañón del Atuel"
      style={{
        position: 'relative',
        width: '100%',
        height: '100svh',
        minHeight: '560px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-end',
        overflow: 'hidden',
      }}
    >
      {/* Imagen de fondo — mobile y desktop */}
      <picture
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
        }}
      >
        <source media="(max-width: 767px)" srcSet="/assets/hero-mobile.webp" />
        <img
          ref={imgRef}
          src="/assets/hero-bg.webp"
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
            transformOrigin: 'center center',
          }}
        />
      </picture>

      {/* Overlay dark Inkbrand */}
      <div
        aria-hidden="true"
        className="overlay-hero"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
        }}
      />

      {/* Overlay adicional izquierda para legibilidad del texto */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background: 'linear-gradient(90deg, rgba(6,6,16,0.6) 0%, transparent 70%)',
        }}
      />

      {/* Blobs difusos — ambiente cromático sobre la imagen */}
      <div aria-hidden="true" className="hero-blob hero-blob--a" style={{ zIndex: 2 }} />
      <div aria-hidden="true" className="hero-blob hero-blob--b" style={{ zIndex: 2 }} />
      <div aria-hidden="true" className="hero-blob hero-blob--c" style={{ zIndex: 2 }} />

      {/* Contenido */}
      <div
        className="wrap"
        style={{
          position: 'relative',
          zIndex: 2,
          paddingBottom: 'var(--s-xl)',
          maxWidth: 'calc(var(--wrap) + 2 * var(--gutter))',
          width: '100%',
        }}
      >
        {/* Micro-copy status line */}
        <p
          ref={monoRef}
          className="status-line"
          style={{ marginBottom: 'var(--s-sm)' }}
        >
          expediciones · cañón del atuel · san rafael, mendoza
        </p>

        {/* Headline principal */}
        <h1
          ref={headlineRef}
          style={{
            fontFamily: 'var(--font)',
            fontSize: 'var(--t-hero)',
            fontWeight: 700,
            lineHeight: 0.92,
            letterSpacing: '-0.04em',
            color: '#FFFFFF',
            marginBottom: 'var(--s-md)',
            maxWidth: '14ch',
          }}
        >
          El cañón
          <br />
          no perdona.
        </h1>

        {/* Subtítulo */}
        <p
          ref={subRef}
          style={{
            fontFamily: 'var(--font-sec)',
            fontSize: 'var(--t-lg)',
            fontWeight: 300,
            color: 'rgba(228, 228, 242, 0.85)',
            maxWidth: '44ch',
            lineHeight: 1.5,
            marginBottom: 'var(--s-lg)',
          }}
        >
          Rafting, kayak, trekking, tirolesa y canyoning.
          <br />
          Guías certificados FETRAM. Terreno validado.
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--s-sm)', alignItems: 'center' }}>
          <a
            ref={ctaRef}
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
            Reservá tu excursión
          </a>

          <a
            href="#excursiones"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('#excursiones', { offset: -80 })
            }}
            className="touch-target"
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 500,
              fontSize: 'var(--t-sm)',
              color: 'rgba(228, 228, 242, 0.75)',
              textDecoration: 'underline',
              textDecorationColor: 'rgba(228, 228, 242, 0.3)',
              textUnderlineOffset: '4px',
              padding: '14px 0',
              transition: 'color var(--dur-fast)',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.color = '#FFFFFF'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.color = 'rgba(228, 228, 242, 0.75)'
            }}
          >
            Ver recorridos &rarr;
          </a>
        </div>

        {/* Estadísticas rápidas */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--s-lg)',
            marginTop: 'var(--s-xl)',
            borderTop: '1px solid rgba(228,228,242,0.12)',
            paddingTop: 'var(--s-md)',
          }}
        >
          {[
            { val: '6', label: 'excursiones' },
            { val: '8 km', label: 'de río clase III' },
            { val: '480 m', label: 'de desnivel' },
          ].map(({ val, label }) => (
            <div key={label}>
              <div
                style={{
                  fontFamily: 'var(--font)',
                  fontWeight: 700,
                  fontSize: 'var(--t-xl)',
                  color: 'var(--color-result)',
                  lineHeight: 1,
                }}
              >
                {val}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--t-xs)',
                  color: 'rgba(228,228,242,0.55)',
                  marginTop: '4px',
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 'var(--s-md)',
          right: 'var(--s-lg)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          animation: 'inkfloat 3.8s ease-in-out infinite',
          opacity: 0.55,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(228,228,242,0.6)',
            writingMode: 'vertical-rl',
          }}
        >
          scroll
        </span>
        <ChevronDown size={16} style={{ color: 'rgba(228,228,242,0.5)' }} />
      </div>
    </section>
  )
}
