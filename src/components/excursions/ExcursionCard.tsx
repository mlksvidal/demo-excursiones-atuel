/**
 * ExcursionCard.tsx — Card de excursión Caudal
 * Muestra: imagen, nombre, badge tipo, precio ARS, duración, badge dificultad, incluye, CTA.
 * Sin border-radius en contenido (anti-pattern Inkbrand: angular).
 * Hover: translate + borde accent lateral izquierdo.
 */

import { Clock, Users, CheckCircle2 } from 'lucide-react'
import type { Excursion } from '@/types'

interface ExcursionCardProps {
  excursion: Excursion
  index?: number
  onReservar?: (id: string) => void
}

const DIFICULTAD_COLOR: Record<string, string> = {
  iniciante: 'var(--color-result)',
  moderado: 'var(--color-process)',
  'difícil': 'var(--color-transform)',
  'moderado-difícil': 'var(--color-transform)',
}

const TAG_BG: Record<string, string> = {
  process: 'var(--color-process-bg)',
  transform: 'var(--color-transform-bg)',
  result: 'var(--color-result-bg)',
}

const TAG_BD: Record<string, string> = {
  process: 'var(--color-process-bd)',
  transform: 'var(--color-transform-bd)',
  result: 'var(--color-result-bd)',
}

const TAG_COLOR: Record<string, string> = {
  process: 'var(--color-process)',
  transform: 'var(--color-transform)',
  result: 'var(--color-result)',
}

const TIPO_LABEL: Record<string, string> = {
  agua: 'Agua',
  montaña: 'Montaña',
  aventura: 'Aventura',
}

export default function ExcursionCard({ excursion, index = 0, onReservar }: ExcursionCardProps) {
  const difColor = DIFICULTAD_COLOR[excursion.dificultad] ?? 'var(--color-muted)'
  const numStr = String(index + 1).padStart(2, '0')

  return (
    <article
      aria-label={`Excursión: ${excursion.nombre}`}
      className="card-lift"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        cursor: 'default',
        position: 'relative',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'var(--color-process)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'var(--color-border)'
      }}
    >
      {/* Número decorativo */}
      <span
        aria-hidden="true"
        className="section-number"
        style={{
          position: 'absolute',
          top: '12px',
          right: '14px',
          zIndex: 2,
          background: 'rgba(6,6,16,0.75)',
          padding: '2px 8px',
        }}
      >
        {numStr}
      </span>

      {/* Imagen */}
      <div
        style={{
          position: 'relative',
          aspectRatio: '4 / 3',
          overflow: 'hidden',
          background: 'var(--color-dark)',
        }}
      >
        <img
          src={excursion.imagen}
          alt={`${excursion.nombre} — ${excursion.modalidad}`}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          className="card-img"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />
        {/* Vignette */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, transparent 50%, rgba(6,6,16,0.6) 100%)',
          }}
        />
      </div>

      {/* Contenido */}
      <div
        style={{
          padding: 'var(--s-md)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--s-sm)',
          flexGrow: 1,
        }}
      >
        {/* Badges */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {/* Badge tipo */}
          <span
            style={{
              fontFamily: 'var(--font)',
              fontSize: 'var(--t-xs)',
              fontWeight: 500,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '3px 10px',
              background: TAG_BG[excursion.tag_color],
              border: `1px solid ${TAG_BD[excursion.tag_color]}`,
              color: TAG_COLOR[excursion.tag_color],
            }}
          >
            {TIPO_LABEL[excursion.tipoFiltro]}
          </span>

          {/* Badge dificultad */}
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              fontWeight: 400,
              padding: '3px 10px',
              background: 'transparent',
              border: `1px solid ${difColor}`,
              color: difColor,
            }}
          >
            {excursion.dificultad}
          </span>
        </div>

        {/* Nombre y modalidad */}
        <div>
          <h3
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: 'var(--t-lg)',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              color: 'var(--color-text)',
              marginBottom: '4px',
            }}
          >
            {excursion.nombre}
          </h3>
          <p
            className="status-line"
          >
            {excursion.modalidad.toLowerCase()}
          </p>
        </div>

        {/* Descripción */}
        <p
          style={{
            fontFamily: 'var(--font-sec)',
            fontSize: 'var(--t-sm)',
            color: 'var(--color-muted)',
            lineHeight: 1.55,
          }}
        >
          {excursion.descripcion_corta}
        </p>

        {/* Datos rápidos */}
        <div style={{ display: 'flex', gap: 'var(--s-md)', flexWrap: 'wrap' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontFamily: 'var(--font-sec)',
              fontSize: 'var(--t-sm)',
              color: 'var(--color-muted)',
            }}
          >
            <Clock size={13} aria-hidden="true" />
            {excursion.duracion}
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontFamily: 'var(--font-sec)',
              fontSize: 'var(--t-sm)',
              color: 'var(--color-muted)',
            }}
          >
            <Users size={13} aria-hidden="true" />
            {excursion.grupo_min}–{excursion.grupo_max} pers.
          </div>
        </div>

        {/* Incluye */}
        <ul
          aria-label={`Qué incluye ${excursion.nombre}`}
          style={{
            listStyle: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '5px',
          }}
        >
          {excursion.incluye.slice(0, 3).map((item) => (
            <li
              key={item}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                fontFamily: 'var(--font-sec)',
                fontSize: 'var(--t-xs)',
                color: 'var(--color-muted)',
              }}
            >
              <CheckCircle2
                size={12}
                aria-hidden="true"
                style={{ color: 'var(--color-result)', flexShrink: 0, marginTop: '2px' }}
              />
              {item}
            </li>
          ))}
          {excursion.incluye.length > 3 && (
            <li
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--t-xs)',
                color: 'rgba(228,228,242,0.35)',
                marginLeft: '20px',
              }}
            >
              +{excursion.incluye.length - 3} más incluido
            </li>
          )}
        </ul>

        {/* Precio + CTA */}
        <div
          style={{
            marginTop: 'auto',
            paddingTop: 'var(--s-sm)',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--s-sm)',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--t-xs)',
                color: 'var(--color-muted)',
              }}
            >
              desde
            </div>
            <div
              style={{
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: 'var(--t-xl)',
                color: 'var(--color-result)',
                lineHeight: 1,
              }}
            >
              ${excursion.precio_desde.toLocaleString('es-AR')}
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 400,
                  fontSize: 'var(--t-xs)',
                  color: 'var(--color-muted)',
                  marginLeft: '4px',
                }}
              >
                ARS / {excursion.por}
              </span>
            </div>
          </div>

          <button
            type="button"
            aria-label={`Reservar ${excursion.nombre}`}
            onClick={() => onReservar?.(excursion.id)}
            className="touch-target"
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 600,
              fontSize: 'var(--t-sm)',
              color: '#060610',
              background: 'var(--color-result)',
              border: 'none',
              padding: '10px 22px',
              borderRadius: 'var(--pill)',
              cursor: 'pointer',
              transition: 'opacity var(--dur-fast), transform var(--dur-fast)',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement
              el.style.opacity = '0.88'
              el.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement
              el.style.opacity = '1'
              el.style.transform = 'translateY(0)'
            }}
          >
            Reservá esta
          </button>
        </div>
      </div>
    </article>
  )
}
