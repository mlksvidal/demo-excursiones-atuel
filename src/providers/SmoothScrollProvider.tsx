/**
 * SmoothScrollProvider.tsx
 * Inicializa Lenis (smooth scroll) y lo sincroniza con el RAF de GSAP.
 * - Lenis RAF → ScrollTrigger.update en el mismo tick → sin doble RAF, sin jank
 * - Respeta prefers-reduced-motion: desactiva Lenis, usa scroll nativo
 * - Expone scrollTo para scroll programático (anchors suaves)
 */

import { createContext, useContext, useEffect, useRef, useCallback, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/gsap'

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, options?: { offset?: number }) => void
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
})

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (prefersReducedMotion()) {
      return
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis

    gsap.ticker.add((time: number) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    lenis.on('scroll', ScrollTrigger.update)

    return () => {
      lenis.destroy()
      lenisRef.current = null
      gsap.ticker.lagSmoothing(500, 33)
    }
  }, [])

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, options?: { offset?: number }) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: options?.offset ?? 0,
        })
      } else {
        if (typeof target === 'string') {
          const el = document.querySelector(target)
          el?.scrollIntoView({ behavior: 'smooth' })
        } else if (typeof target === 'number') {
          window.scrollTo({ top: target, behavior: 'smooth' })
        } else {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      }
    },
    []
  )

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  )
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}
