/**
 * EmptyState.tsx — Estado vacío con branding Inkbrand (sin genérico)
 */

import { SearchX } from 'lucide-react'

interface EmptyStateProps {
  title: string
  description?: string
  mono?: string
}

export default function EmptyState({ title, description, mono }: EmptyStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--s-sm)',
        paddingBlock: 'var(--s-xl)',
        textAlign: 'center',
        border: '1px solid var(--color-border)',
        background: 'var(--color-surface)',
      }}
    >
      <SearchX
        size={40}
        aria-hidden="true"
        style={{ color: 'var(--color-muted)', opacity: 0.5 }}
      />
      <h3
        style={{
          fontFamily: 'var(--font)',
          fontWeight: 600,
          fontSize: 'var(--t-lg)',
          color: 'var(--color-text)',
        }}
      >
        {title}
      </h3>
      {description && (
        <p
          style={{
            fontFamily: 'var(--font-sec)',
            fontSize: 'var(--t-sm)',
            color: 'var(--color-muted)',
            maxWidth: '36ch',
          }}
        >
          {description}
        </p>
      )}
      {mono && (
        <p className="status-line" style={{ marginTop: 'var(--s-xs)' }}>
          {mono}
        </p>
      )}
    </div>
  )
}
