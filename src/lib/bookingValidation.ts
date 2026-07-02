/**
 * bookingValidation.ts — Validación del formulario de reserva mock
 */

import type { BookingFormData, BookingErrors } from '@/types'

export function validateBooking(data: BookingFormData): BookingErrors {
  const errors: BookingErrors = {}

  // Excursión requerida
  if (!data.excursionId || data.excursionId.trim() === '') {
    errors.excursionId = 'Seleccioná una excursión'
  }

  // Fecha: requerida y futura
  if (!data.fecha || data.fecha.trim() === '') {
    errors.fecha = 'Seleccioná una fecha'
  } else {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const selected = new Date(data.fecha + 'T00:00:00')
    if (isNaN(selected.getTime())) {
      errors.fecha = 'Fecha inválida'
    } else if (selected < today) {
      errors.fecha = 'La fecha debe ser hoy o en el futuro'
    }
  }

  // Personas: entre 1 y 20
  if (!data.personas || isNaN(data.personas)) {
    errors.personas = 'Ingresá el número de personas'
  } else if (data.personas < 1) {
    errors.personas = 'Mínimo 1 persona'
  } else if (data.personas > 20) {
    errors.personas = 'Máximo 20 personas por reserva'
  }

  return errors
}

export function isValid(errors: BookingErrors): boolean {
  return Object.keys(errors).length === 0
}

/** Fecha mínima para el input date (hoy en formato YYYY-MM-DD) */
export function todayString(): string {
  const d = new Date()
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}
