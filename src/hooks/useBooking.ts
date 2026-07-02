/**
 * useBooking.ts — Hook de estado del booking flow mock
 * Máquina de estados: idle → loading → success
 * Validación inline. Delay simulado de 1.2s. Reset a idle.
 */

import { useState, useCallback } from 'react'
import { validateBooking, isValid } from '@/lib/bookingValidation'
import type { BookingFormData, BookingErrors, BookingStatus } from '@/types'

const INITIAL_FORM: BookingFormData = {
  excursionId: '',
  fecha: '',
  personas: 1,
}

export function useBooking(initialExcursionId?: string) {
  const [formData, setFormData] = useState<BookingFormData>({
    ...INITIAL_FORM,
    excursionId: initialExcursionId ?? '',
  })
  const [errors, setErrors] = useState<BookingErrors>({})
  const [status, setStatus] = useState<BookingStatus>('idle')

  const setField = useCallback(
    <K extends keyof BookingFormData>(field: K, value: BookingFormData[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }))
      // Limpiar error del campo al editar
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    },
    []
  )

  const selectExcursion = useCallback((id: string) => {
    setFormData((prev) => ({ ...prev, excursionId: id }))
    setErrors((prev) => {
      const next = { ...prev }
      delete next.excursionId
      return next
    })
  }, [])

  const submit = useCallback(async () => {
    const newErrors = validateBooking(formData)

    if (!isValid(newErrors)) {
      setErrors(newErrors)
      return
    }

    setErrors({})
    setStatus('loading')

    // Simular delay de backend (~1.2s)
    await new Promise<void>((resolve) => setTimeout(resolve, 1200))

    setStatus('success')
  }, [formData])

  const reset = useCallback(() => {
    setFormData(INITIAL_FORM)
    setErrors({})
    setStatus('idle')
  }, [])

  return {
    formData,
    errors,
    status,
    setField,
    selectExcursion,
    submit,
    reset,
  }
}
