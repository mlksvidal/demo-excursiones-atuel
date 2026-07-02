/**
 * BookingForm.tsx — Formulario de reserva mock [PREMIUM]
 * Estados: idle (form) / loading (spinner) / success (confirmación)
 * Validación inline. Pre-selección desde catálogo. Sin emojis → iconos Lucide.
 * Touch targets ≥44px en mobile.
 */

import { useEffect, useRef } from 'react'
import { CheckCircle2, AlertCircle, Calendar, Users, ChevronDown } from 'lucide-react'
import { excursiones } from '@/data/excursions'
import { todayString } from '@/lib/bookingValidation'
import { useBooking } from '@/hooks/useBooking'
import Spinner from '@/components/ui/Spinner'

interface BookingFormProps {
  selectedExcursionId?: string
}

const INPUT_BASE: React.CSSProperties = {
  width: '100%',
  fontFamily: 'var(--font-sec)',
  fontSize: '16px', // ≥16px para evitar autozoom iOS
  color: 'var(--color-text)',
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  padding: '12px 16px',
  borderRadius: 0,
  outline: 'none',
  transition: 'border-color var(--dur-fast)',
  appearance: 'none',
  WebkitAppearance: 'none',
  minHeight: '44px',
}

const ERROR_STYLE: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  fontFamily: 'var(--font-sec)',
  fontSize: 'var(--t-xs)',
  color: '#FF5A5F',
  marginTop: '4px',
}

const LABEL_STYLE: React.CSSProperties = {
  fontFamily: 'var(--font)',
  fontWeight: 500,
  fontSize: 'var(--t-sm)',
  color: 'var(--color-muted)',
  display: 'block',
  marginBottom: '6px',
}

export default function BookingForm({ selectedExcursionId }: BookingFormProps) {
  const { formData, errors, status, setField, selectExcursion, submit, reset } =
    useBooking(selectedExcursionId)

  const formRef = useRef<HTMLFormElement>(null)

  // Pre-selección cuando cambia desde el catálogo
  useEffect(() => {
    if (selectedExcursionId) {
      selectExcursion(selectedExcursionId)
    }
  }, [selectedExcursionId, selectExcursion])

  const today = todayString()

  if (status === 'success') {
    const exc = excursiones.find((e) => e.id === formData.excursionId)
    return (
      <div
        role="status"
        aria-live="polite"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--s-md)',
          padding: 'var(--s-xl)',
          textAlign: 'center',
          border: '1px solid var(--color-result)',
          background: 'var(--color-result-bg)',
        }}
      >
        <CheckCircle2
          size={48}
          aria-hidden="true"
          style={{ color: 'var(--color-result)' }}
        />
        <h3
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 700,
            fontSize: 'var(--t-xl)',
            color: 'var(--color-text)',
            letterSpacing: '-0.02em',
          }}
        >
          Solicitud registrada
        </h3>
        <p
          style={{
            fontFamily: 'var(--font-sec)',
            fontSize: 'var(--t-base)',
            color: 'var(--color-muted)',
            maxWidth: '40ch',
            lineHeight: 1.5,
          }}
        >
          Un guía de Caudal te va a confirmar disponibilidad en menos de 24h.
        </p>

        {/* Resumen de reserva */}
        <div
          style={{
            width: '100%',
            maxWidth: '320px',
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            padding: 'var(--s-md)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          {[
            { label: 'excursión', val: exc?.nombre ?? formData.excursionId },
            { label: 'fecha', val: formData.fecha },
            { label: 'personas', val: `${formData.personas} persona${formData.personas !== 1 ? 's' : ''}` },
            { label: 'precio estimado', val: exc ? `$${(exc.precio_desde * formData.personas).toLocaleString('es-AR')} ARS` : '—' },
          ].map(({ label, val }) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
              <span className="status-line">{label}</span>
              <span
                style={{
                  fontFamily: 'var(--font)',
                  fontWeight: 500,
                  fontSize: 'var(--t-sm)',
                  color: 'var(--color-text)',
                  textAlign: 'right',
                }}
              >
                {val}
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={reset}
          className="touch-target"
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 600,
            fontSize: 'var(--t-sm)',
            color: 'var(--color-text)',
            background: 'transparent',
            border: '1px solid var(--color-border)',
            padding: '12px 28px',
            borderRadius: 'var(--pill)',
            cursor: 'pointer',
            transition: 'border-color var(--dur-fast), color var(--dur-fast)',
            marginTop: 'var(--s-sm)',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLButtonElement
            el.style.borderColor = 'var(--color-text)'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLButtonElement
            el.style.borderColor = 'var(--color-border)'
          }}
        >
          Reservar otra excursión
        </button>

        <p className="status-line" style={{ marginTop: 'var(--s-xs)' }}>
          datos ficticios · demo inkbrand · sin backend real
        </p>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      aria-label="Formulario de reserva"
      onSubmit={(e) => {
        e.preventDefault()
        submit()
      }}
      noValidate
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-md)' }}
    >
      {/* Campo: Excursión */}
      <div>
        <label htmlFor="excursion-select" style={LABEL_STYLE}>
          Excursión
        </label>
        <div style={{ position: 'relative' }}>
          <select
            id="excursion-select"
            value={formData.excursionId}
            onChange={(e) => setField('excursionId', e.target.value)}
            aria-invalid={!!errors.excursionId}
            aria-describedby={errors.excursionId ? 'err-excursion' : undefined}
            disabled={status === 'loading'}
            style={{
              ...INPUT_BASE,
              paddingRight: '40px',
              cursor: 'pointer',
              borderColor: errors.excursionId ? '#FF5A5F' : 'var(--color-border)',
            }}
            onFocus={(e) => {
              const el = e.currentTarget as HTMLSelectElement
              el.style.borderColor = errors.excursionId ? '#FF5A5F' : 'var(--color-process)'
            }}
            onBlur={(e) => {
              const el = e.currentTarget as HTMLSelectElement
              el.style.borderColor = errors.excursionId ? '#FF5A5F' : 'var(--color-border)'
            }}
          >
            <option value="">-- Seleccioná una excursión --</option>
            {excursiones.map((exc) => (
              <option key={exc.id} value={exc.id}>
                {exc.nombre} — desde ${exc.precio_desde.toLocaleString('es-AR')} ARS
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            aria-hidden="true"
            style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              pointerEvents: 'none',
              color: 'var(--color-muted)',
            }}
          />
        </div>
        {errors.excursionId && (
          <p id="err-excursion" style={ERROR_STYLE} role="alert">
            <AlertCircle size={13} aria-hidden="true" />
            {errors.excursionId}
          </p>
        )}
      </div>

      {/* Campo: Fecha */}
      <div>
        <label htmlFor="fecha-input" style={LABEL_STYLE}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={14} aria-hidden="true" />
            Fecha
          </span>
        </label>
        <input
          id="fecha-input"
          type="date"
          value={formData.fecha}
          min={today}
          onChange={(e) => setField('fecha', e.target.value)}
          aria-invalid={!!errors.fecha}
          aria-describedby={errors.fecha ? 'err-fecha' : undefined}
          disabled={status === 'loading'}
          style={{
            ...INPUT_BASE,
            colorScheme: 'dark',
            borderColor: errors.fecha ? '#FF5A5F' : 'var(--color-border)',
          }}
          onFocus={(e) => {
            const el = e.currentTarget as HTMLInputElement
            el.style.borderColor = errors.fecha ? '#FF5A5F' : 'var(--color-process)'
          }}
          onBlur={(e) => {
            const el = e.currentTarget as HTMLInputElement
            el.style.borderColor = errors.fecha ? '#FF5A5F' : 'var(--color-border)'
          }}
        />
        {errors.fecha && (
          <p id="err-fecha" style={ERROR_STYLE} role="alert">
            <AlertCircle size={13} aria-hidden="true" />
            {errors.fecha}
          </p>
        )}
      </div>

      {/* Campo: Personas */}
      <div>
        <label htmlFor="personas-input" style={LABEL_STYLE}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Users size={14} aria-hidden="true" />
            Número de personas
          </span>
        </label>
        <input
          id="personas-input"
          type="number"
          min={1}
          max={20}
          value={formData.personas}
          onChange={(e) => setField('personas', Number(e.target.value))}
          aria-invalid={!!errors.personas}
          aria-describedby={errors.personas ? 'err-personas' : undefined}
          disabled={status === 'loading'}
          style={{
            ...INPUT_BASE,
            borderColor: errors.personas ? '#FF5A5F' : 'var(--color-border)',
          }}
          onFocus={(e) => {
            const el = e.currentTarget as HTMLInputElement
            el.style.borderColor = errors.personas ? '#FF5A5F' : 'var(--color-process)'
          }}
          onBlur={(e) => {
            const el = e.currentTarget as HTMLInputElement
            el.style.borderColor = errors.personas ? '#FF5A5F' : 'var(--color-border)'
          }}
        />
        {errors.personas && (
          <p id="err-personas" style={ERROR_STYLE} role="alert">
            <AlertCircle size={13} aria-hidden="true" />
            {errors.personas}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="touch-target"
        style={{
          fontFamily: 'var(--font)',
          fontWeight: 600,
          fontSize: 'var(--t-base)',
          color: status === 'loading' ? 'rgba(6,6,16,0.6)' : '#060610',
          background: 'var(--color-result)',
          border: 'none',
          padding: '14px 32px',
          borderRadius: 'var(--pill)',
          cursor: status === 'loading' ? 'not-allowed' : 'pointer',
          opacity: status === 'loading' ? 0.8 : 1,
          transition: 'opacity var(--dur-fast), transform var(--dur-fast)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          width: '100%',
        }}
        onMouseEnter={(e) => {
          if (status !== 'loading') {
            const el = e.currentTarget as HTMLButtonElement
            el.style.opacity = '0.88'
            el.style.transform = 'translateY(-1px)'
          }
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLButtonElement
          el.style.opacity = status === 'loading' ? '0.8' : '1'
          el.style.transform = 'translateY(0)'
        }}
      >
        {status === 'loading' ? (
          <>
            <Spinner size={20} label="Procesando reserva..." />
            Procesando...
          </>
        ) : (
          'Confirmar reserva'
        )}
      </button>

      <p className="status-line" style={{ textAlign: 'center' }}>
        sin tarjeta · sin pago online · confirmación por whatsapp
      </p>
    </form>
  )
}
