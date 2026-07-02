/**
 * Spinner.tsx — Loading spinner con tokens Inkbrand (no genérico del navegador)
 */

interface SpinnerProps {
  size?: number
  label?: string
}

export default function Spinner({ size = 32, label = 'Cargando...' }: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label={label}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        style={{ animation: 'spin 0.9s linear infinite' }}
      >
        <circle
          cx="16"
          cy="16"
          r="12"
          stroke="var(--color-border)"
          strokeWidth="2.5"
        />
        <path
          d="M16 4 A12 12 0 0 1 28 16"
          stroke="var(--color-result)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
