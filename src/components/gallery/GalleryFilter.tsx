/**
 * GalleryFilter.tsx — Barra de filtros de galería
 * Botones con aria-pressed. Estado activo visual.
 */

import { galleryFiltros, type GalleryFiltroValue } from '@/data/gallery'

interface GalleryFilterProps {
  active: GalleryFiltroValue
  onChange: (val: GalleryFiltroValue) => void
}

export default function GalleryFilter({ active, onChange }: GalleryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filtrar galería por tipo de excursión"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
      }}
    >
      {galleryFiltros.map((f) => {
        const isActive = f.value === active
        return (
          <button
            key={f.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(f.value)}
            className="touch-target"
            style={{
              fontFamily: 'var(--font)',
              fontWeight: isActive ? 600 : 400,
              fontSize: 'var(--t-sm)',
              letterSpacing: '0.04em',
              padding: '8px 20px',
              border: `1px solid ${isActive ? 'var(--color-result)' : 'var(--color-border)'}`,
              borderRadius: 'var(--pill)',
              background: isActive ? 'var(--color-result)' : 'transparent',
              color: isActive ? '#060610' : 'var(--color-muted)',
              cursor: 'pointer',
              transition: 'background var(--dur-fast), border-color var(--dur-fast), color var(--dur-fast), transform var(--dur-fast)',
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                const el = e.currentTarget as HTMLButtonElement
                el.style.borderColor = 'var(--color-text)'
                el.style.color = 'var(--color-text)'
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                const el = e.currentTarget as HTMLButtonElement
                el.style.borderColor = 'var(--color-border)'
                el.style.color = 'var(--color-muted)'
              }
            }}
          >
            {f.label}
          </button>
        )
      })}
    </div>
  )
}
