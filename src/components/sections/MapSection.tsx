/**
 * MapSection.tsx — Mapa del Cañón del Atuel (OpenStreetMap, sin API key)
 * Lazy: el iframe solo carga cuando entra en viewport (IntersectionObserver).
 * Zona centrada: Cañón del Atuel / Valle Grande, San Rafael, Mendoza.
 * Coordenadas verificadas: lat -34.79 / lon -68.41 (Valle Grande / entrada del cañón)
 */

import { useRef, useState, useEffect } from 'react'
import { MapPin } from 'lucide-react'
import Section from '@/components/layout/Section'

export default function MapSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoaded(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' } // cargar un poco antes de entrar en viewport
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // OpenStreetMap embed — Cañón del Atuel, Valle Grande, San Rafael
  // bbox: lon_min,lat_min,lon_max,lat_max
  // Zona: entrada cañón hasta Valle Grande
  const mapSrc =
    'https://www.openstreetmap.org/export/embed.html?bbox=-68.55,-34.95,-68.25,-34.65&layer=mapnik&marker=-34.79,-68.41'

  return (
    <Section
      id="mapa"
      aria-label="Mapa del Cañón del Atuel"
      dark={false}
      style={{ paddingBlock: 'var(--s-xl)' }}
    >
      <div className="wrap">
        {/* Header */}
        <div
          style={{
            marginBottom: 'var(--s-lg)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--s-md)',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
            <p className="section-number">04 — Ubicación</p>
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
              Cañón del Atuel.
            </h2>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-sec)',
                fontSize: 'var(--t-sm)',
                color: 'var(--color-muted)',
              }}
            >
              <MapPin size={14} aria-hidden="true" />
              Ruta Provincial 173 — San Rafael, Mendoza, Argentina
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', textAlign: 'right' }}>
            {[
              { mono: 'distancia de San Rafael', val: '36 km' },
              { mono: 'altitud base', val: '900 m s.n.m.' },
              { mono: 'longitud del cañón', val: '70 km' },
            ].map(({ mono, val }) => (
              <div key={mono} style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <span className="status-line">{mono}:</span>
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 600,
                    fontSize: 'var(--t-sm)',
                    color: 'var(--color-result)',
                  }}
                >
                  {val}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Mapa */}
        <div
          ref={containerRef}
          style={{
            position: 'relative',
            width: '100%',
            height: '420px',
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            overflow: 'hidden',
          }}
        >
          {loaded ? (
            <iframe
              title="Mapa del Cañón del Atuel — OpenStreetMap"
              src={mapSrc}
              width="100%"
              height="100%"
              style={{
                border: 'none',
                display: 'block',
                colorScheme: 'normal',
              }}
              loading="lazy"
              referrerPolicy="no-referrer"
              sandbox="allow-scripts allow-same-origin"
            />
          ) : (
            // Placeholder hasta que entre en viewport
            <div
              aria-hidden="true"
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: 'var(--s-sm)',
              }}
            >
              <MapPin
                size={32}
                style={{ color: 'var(--color-muted)', opacity: 0.4 }}
                aria-hidden="true"
              />
              <p className="status-line">cargando mapa...</p>
            </div>
          )}

          {/* Overlay label */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              background: 'rgba(6,6,16,0.85)',
              backdropFilter: 'blur(8px)',
              padding: '6px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              pointerEvents: 'none',
            }}
          >
            <MapPin size={12} style={{ color: 'var(--color-result)' }} aria-hidden="true" />
            <span className="status-line">cañón del atuel · san rafael, mendoza</span>
          </div>
        </div>

        <p
          style={{
            fontFamily: 'var(--font-sec)',
            fontSize: 'var(--t-xs)',
            color: 'var(--color-muted)',
            marginTop: 'var(--s-xs)',
          }}
        >
          Mapa:{' '}
          <a
            href="https://www.openstreetmap.org/?mlat=-34.79&mlon=-68.41#map=11/-34.79/-68.41"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--color-process)', textDecoration: 'underline', textUnderlineOffset: '2px' }}
          >
            OpenStreetMap
          </a>{' '}
          — datos &copy; colaboradores OpenStreetMap
        </p>
      </div>
    </Section>
  )
}
