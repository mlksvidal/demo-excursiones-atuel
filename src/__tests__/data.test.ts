/**
 * data.test.ts — Tarea 2: validación de datos mock
 */

import { describe, it, expect } from 'vitest'
import { excursiones } from '@/data/excursions'
import { galleryItems } from '@/data/gallery'
import type { TipoFiltro, Dificultad } from '@/types'

const VALID_TIPOS: TipoFiltro[] = ['agua', 'montaña', 'aventura']
const VALID_DIFICULTADES: Dificultad[] = ['iniciante', 'moderado', 'difícil', 'moderado-difícil']

describe('excursiones mock', () => {
  it('tiene al menos 4 excursiones', () => {
    expect(excursiones.length).toBeGreaterThanOrEqual(4)
  })

  it('todos los tipoFiltro son válidos', () => {
    excursiones.forEach((e) => {
      expect(VALID_TIPOS).toContain(e.tipoFiltro)
    })
  })

  it('todas las dificultades son válidas', () => {
    excursiones.forEach((e) => {
      expect(VALID_DIFICULTADES).toContain(e.dificultad)
    })
  })

  it('cada excursión tiene los 4 campos clave', () => {
    excursiones.forEach((e) => {
      expect(e.precio_desde).toBeGreaterThan(0)
      expect(e.duracion).toBeTruthy()
      expect(e.dificultad).toBeTruthy()
      expect(e.incluye.length).toBeGreaterThan(0)
    })
  })

  it('todos los IDs son únicos', () => {
    const ids = excursiones.map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('todos los slugs son únicos', () => {
    const slugs = excursiones.map((e) => e.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('precios son en ARS y positivos', () => {
    excursiones.forEach((e) => {
      expect(e.moneda).toBe('ARS')
      expect(e.precio_desde).toBeGreaterThan(0)
    })
  })
})

describe('galleryItems mock', () => {
  it('tiene al menos 9 items de galería', () => {
    expect(galleryItems.length).toBeGreaterThanOrEqual(9)
  })

  it('todos los tipos de filtro están representados', () => {
    const tipos = new Set(galleryItems.map((g) => g.tipo))
    expect(tipos.has('agua')).toBe(true)
    expect(tipos.has('montaña')).toBe(true)
    expect(tipos.has('aventura')).toBe(true)
  })

  it('todos los items tienen src y alt', () => {
    galleryItems.forEach((g) => {
      expect(g.src).toBeTruthy()
      expect(g.alt).toBeTruthy()
    })
  })
})
