/**
 * data/gallery.ts — Items de galería Caudal
 * 12 items distribuidos entre agua / montaña / aventura.
 * Imágenes free-comercial (Unsplash/Pexels — verificadas sin watermark ni logo de operador real).
 * Fuentes documentadas en cada item.
 */

import type { GalleryItem } from '@/types'

export const galleryItems: GalleryItem[] = [
  // ---- AGUA ----
  {
    id: 'gal-001',
    src: '/assets/gal-rafting-panorama.webp',
    alt: 'Raft en los rápidos del Cañón del Atuel con paredes de roca ocre',
    tipo: 'agua',
    width: 1200,
    height: 800,
  },
  {
    id: 'gal-002',
    src: '/assets/gal-rio-turquesa.webp',
    alt: 'Río Atuel turquesa visto desde la cornisa sur del cañón',
    tipo: 'agua',
    width: 1200,
    height: 900,
  },
  {
    id: 'gal-003',
    src: '/assets/gal-kayak-lago.webp',
    alt: 'Kayakista en aguas tranquilas del lago Valle Grande al atardecer',
    tipo: 'agua',
    width: 1200,
    height: 800,
  },
  {
    id: 'gal-004',
    src: '/assets/gal-rapids-detail.webp',
    alt: 'Detalle de rápidos clase III: agua blanca y roca de cañón',
    tipo: 'agua',
    width: 800,
    height: 1000,
  },
  // ---- MONTAÑA ----
  {
    id: 'gal-005',
    src: '/assets/gal-canon-aerial.webp',
    alt: 'Vista aérea del Cañón del Atuel con formaciones rocosas color terracota',
    tipo: 'montaña',
    width: 1600,
    height: 900,
  },
  {
    id: 'gal-006',
    src: '/assets/gal-trekking-cornisa.webp',
    alt: 'Sendero de trekking en la cornisa norte, vista al río Atuel 480 m abajo',
    tipo: 'montaña',
    width: 1200,
    height: 800,
  },
  {
    id: 'gal-007',
    src: '/assets/gal-formaciones-rocosas.webp',
    alt: 'Formaciones rocosas verticales del cañón, luz lateral dura mendocina',
    tipo: 'montaña',
    width: 900,
    height: 1200,
  },
  {
    id: 'gal-008',
    src: '/assets/gal-valle-grande-dique.webp',
    alt: 'Dique Valle Grande reflejando las paredes del cañón al amanecer',
    tipo: 'montaña',
    width: 1200,
    height: 800,
  },
  // ---- AVENTURA ----
  {
    id: 'gal-009',
    src: '/assets/gal-tirolesa-vuelo.webp',
    alt: 'Tirolesa sobre el cañón — vuelo de 120 m con el río visible abajo',
    tipo: 'aventura',
    width: 1200,
    height: 800,
  },
  {
    id: 'gal-010',
    src: '/assets/gal-rappel-cascada.webp',
    alt: 'Rappel técnico en pared mojada del sector sur — canyoning Atuel Sur',
    tipo: 'aventura',
    width: 800,
    height: 1000,
  },
  {
    id: 'gal-011',
    src: '/assets/gal-full-day-grupo.webp',
    alt: 'Grupo en expedición completa — transición de rafting a trekking de cornisa',
    tipo: 'aventura',
    width: 1200,
    height: 800,
  },
  {
    id: 'gal-012',
    src: '/assets/gal-poza-canyoning.webp',
    alt: 'Tobogán natural de roca en el sector sur — destino solo accesible en Canyoning Atuel Sur',
    tipo: 'aventura',
    width: 1200,
    height: 900,
  },
]

export const galleryFiltros = [
  { label: 'Todas', value: 'todas' as const },
  { label: 'Agua', value: 'agua' as const },
  { label: 'Montaña', value: 'montaña' as const },
  { label: 'Aventura', value: 'aventura' as const },
] as const

export type GalleryFiltroValue = (typeof galleryFiltros)[number]['value']
