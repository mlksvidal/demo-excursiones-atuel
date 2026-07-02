/**
 * bookingValidation.test.ts — Tarea 8: tests de validación booking
 */

import { describe, it, expect } from 'vitest'
import { validateBooking, isValid, todayString } from '@/lib/bookingValidation'

function futureDate(daysFromNow = 1): string {
  const d = new Date()
  d.setDate(d.getDate() + daysFromNow)
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

function pastDate(daysAgo = 1): string {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

describe('validateBooking', () => {
  it('retorna error si excursionId está vacío', () => {
    const errors = validateBooking({ excursionId: '', fecha: futureDate(), personas: 2 })
    expect(errors.excursionId).toBeTruthy()
  })

  it('retorna error si fecha está vacía', () => {
    const errors = validateBooking({ excursionId: 'exc-001', fecha: '', personas: 2 })
    expect(errors.fecha).toBeTruthy()
  })

  it('retorna error si fecha es pasada', () => {
    const errors = validateBooking({ excursionId: 'exc-001', fecha: pastDate(2), personas: 2 })
    expect(errors.fecha).toBeTruthy()
  })

  it('retorna error si personas < 1', () => {
    const errors = validateBooking({ excursionId: 'exc-001', fecha: futureDate(), personas: 0 })
    expect(errors.personas).toBeTruthy()
  })

  it('retorna error si personas > 20', () => {
    const errors = validateBooking({ excursionId: 'exc-001', fecha: futureDate(), personas: 21 })
    expect(errors.personas).toBeTruthy()
  })

  it('no retorna errores con input válido', () => {
    const errors = validateBooking({
      excursionId: 'exc-001',
      fecha: futureDate(),
      personas: 3,
    })
    expect(Object.keys(errors).length).toBe(0)
  })

  it('acepta hoy como fecha válida', () => {
    const errors = validateBooking({
      excursionId: 'exc-001',
      fecha: todayString(),
      personas: 2,
    })
    expect(errors.fecha).toBeUndefined()
  })

  it('isValid retorna true cuando no hay errores', () => {
    expect(isValid({})).toBe(true)
  })

  it('isValid retorna false cuando hay errores', () => {
    expect(isValid({ excursionId: 'Error' })).toBe(false)
  })

  it('retorna múltiples errores al mismo tiempo', () => {
    const errors = validateBooking({ excursionId: '', fecha: '', personas: 0 })
    expect(errors.excursionId).toBeTruthy()
    expect(errors.fecha).toBeTruthy()
    expect(errors.personas).toBeTruthy()
  })
})
