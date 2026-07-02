/**
 * types/index.ts — Dominio turismo Caudal
 * Tipos del dominio: Excursion, GalleryItem, BookingState.
 */

export type TipoFiltro = 'agua' | 'montaña' | 'aventura'

export type Dificultad = 'iniciante' | 'moderado' | 'difícil' | 'moderado-difícil'

export interface Excursion {
  id: string
  slug: string
  nombre: string
  tipoFiltro: TipoFiltro
  modalidad: string
  precio_desde: number
  moneda: 'ARS' | 'USD'
  por: 'persona' | 'grupo'
  duracion: string
  dificultad: Dificultad
  grupo_min: number
  grupo_max: number
  incluye: string[]
  descripcion_corta: string
  imagen: string // path relativo a /public/assets/
  tag_color: 'process' | 'transform' | 'result'
}

export interface GalleryItem {
  id: string
  src: string
  alt: string
  tipo: TipoFiltro
  width: number
  height: number
}

export type BookingStatus = 'idle' | 'loading' | 'success' | 'error'

export interface BookingFormData {
  excursionId: string
  fecha: string
  personas: number
}

export interface BookingErrors {
  excursionId?: string
  fecha?: string
  personas?: string
}

export interface BookingState {
  formData: BookingFormData
  errors: BookingErrors
  status: BookingStatus
}
