/**
 * Gallery.tsx — Galería inmersiva con filtros [PREMIUM]
 * Grid responsive masonry-like con filtros agua/montaña/aventura.
 * Animación GSAP en cambio de filtro (fade + translate).
 * Lazy loading. Empty state si filtro sin resultados.
 * Lightbox simple al click.
 */

import { useState, useRef, useEffect, useCallback } from 'react'
import { X, ZoomIn } from 'lucide-react'
import { galleryItems, type GalleryFiltroValue } from '@/data/gallery'
import GalleryFilter from '@/components/gallery/GalleryFilter'
import Section from '@/components/layout/Section'
import EmptyState from '@/components/ui/EmptyState'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

export default function Gallery() {
  const [filtro, setFiltro] = useState<GalleryFiltroValue>('todas')
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const filteredItems = filtro === 'todas'
    ? galleryItems
    : galleryItems.filter((g) => g.tipo === filtro)

  // Animar items al cambiar filtro
  const animateIn = useCallback(() => {
    if (prefersReducedMotion() || !gridRef.current) return
    const items = Array.from(gridRef.current.children) as HTMLElement[]
    gsap.fromTo(
      items,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', stagger: 0.04 }
    )
  }, [])

  useEffect(() => {
    animateIn()
  }, [filtro, animateIn])

  const handleFiltroChange = useCallback((val: GalleryFiltroValue) => {
    setFiltro(val)
  }, [])

  // Cerrar lightbox con Esc
  useEffect(() => {
    if (!lightbox) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [lightbox])

  return (
    <>
      <Section
        id="galeria"
        aria-label="Galería de excursiones"
        dark
        style={{ paddingBlock: 'var(--s-xl)' }}
      >
        <div className="wrap">
          {/* Header */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 'var(--s-lg)',
              marginBottom: 'var(--s-lg)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
              <p className="section-number">03 — Galería</p>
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
                Terreno real.
                <br />
                <span style={{ color: 'var(--color-process)' }}>Sin filtros.</span>
              </h2>
            </div>

            {/* Filtros */}
            <GalleryFilter active={filtro} onChange={handleFiltroChange} />
          </div>

          {/* Grid */}
          {filteredItems.length === 0 ? (
            <EmptyState
              title="Sin resultados en este filtro"
              description='Probá con "Todas" o seleccioná otro tipo de excursión.'
              mono="estado: sin resultados · filtro activo"
            />
          ) : (
            <>
              <style>{`
                @media (min-width: 640px) {
                  #galeria-grid { columns: 2 !important; }
                }
                @media (min-width: 1024px) {
                  #galeria-grid { columns: 3 !important; }
                }
              `}</style>
              <div
                id="galeria-grid"
                ref={gridRef}
                style={{ columns: 1, columnGap: '8px' }}
              >
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      breakInside: 'avoid',
                      marginBottom: '8px',
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      background: 'var(--color-surface)',
                    }}
                    onClick={() => setLightbox({ src: item.src, alt: item.alt })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setLightbox({ src: item.src, alt: item.alt })
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Ver imagen: ${item.alt}`}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        transition: 'transform 0.4s var(--ease-smooth), filter 0.3s ease',
                      }}
                      onMouseEnter={(e) => {
                        const img = e.currentTarget as HTMLImageElement
                        img.style.transform = 'scale(1.04)'
                        img.style.filter = 'brightness(0.8)'
                        // Mostrar icono zoom
                        const icon = img.nextElementSibling as HTMLElement | null
                        if (icon) icon.style.opacity = '1'
                      }}
                      onMouseLeave={(e) => {
                        const img = e.currentTarget as HTMLImageElement
                        img.style.transform = 'scale(1)'
                        img.style.filter = 'brightness(1)'
                        const icon = img.nextElementSibling as HTMLElement | null
                        if (icon) icon.style.opacity = '0'
                      }}
                    />
                    {/* Hover zoom icon */}
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: 0,
                        transition: 'opacity 0.2s ease',
                        pointerEvents: 'none',
                      }}
                    >
                      <ZoomIn
                        size={32}
                        style={{ color: '#fff', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.5))' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </Section>

      {/* Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 'var(--z-modal)',
            background: 'rgba(3,3,8,0.96)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--s-md)',
          }}
          onClick={() => setLightbox(null)}
        >
          <button
            aria-label="Cerrar imagen"
            onClick={() => setLightbox(null)}
            style={{
              position: 'absolute',
              top: '1.5rem',
              right: '1.5rem',
              background: 'rgba(228,228,242,0.1)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text)',
              cursor: 'pointer',
              padding: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={22} aria-hidden="true" />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            style={{
              maxWidth: '90vw',
              maxHeight: '88vh',
              objectFit: 'contain',
              boxShadow: '0 0 80px rgba(0,0,0,0.8)',
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}
