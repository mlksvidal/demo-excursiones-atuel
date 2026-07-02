/**
 * Section.tsx — Wrapper de sección con scroll-margin para anclas
 * Aplica scroll-margin-top para compensar navbar sticky.
 * forwardRef para que Excursions y Experience puedan usar gsap.context() sobre la sección.
 */

import { forwardRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
  style?: CSSProperties
  'aria-label'?: string
  dark?: boolean // fondo alternado
}

const Section = forwardRef<HTMLElement, SectionProps>(function Section(
  { id, children, className, style, 'aria-label': ariaLabel, dark = false },
  ref
) {
  return (
    <section
      id={id}
      ref={ref}
      aria-label={ariaLabel}
      style={{
        scrollMarginTop: 'var(--scroll-pad-top)',
        background: dark ? 'var(--color-dark)' : 'var(--color-bg)',
        ...style,
      }}
      className={className}
    >
      {children}
    </section>
  )
})

export default Section
