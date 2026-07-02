/**
 * Home.tsx — Página principal de Caudal
 * Orden narrativo: Hero → Excursiones → Galería → Experiencia → Mapa → Booking → Footer
 * Conecta el pre-select de excursión entre catálogo y booking flow.
 */

import { useState, useEffect } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import Excursions from '@/components/sections/Excursions'
import Gallery from '@/components/sections/Gallery'
import Experience from '@/components/sections/Experience'
import MapSection from '@/components/sections/MapSection'
import Booking from '@/components/sections/Booking'
import { ScrollTrigger } from '@/lib/gsap'

export default function Home() {
  const [selectedExcursionId, setSelectedExcursionId] = useState<string | undefined>(undefined)

  // Refresh ScrollTrigger tras montar (necesario para calcular alturas correctas)
  useEffect(() => {
    const id = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 100)
    return () => clearTimeout(id)
  }, [])

  return (
    <>
      <Navbar />

      <main id="main-content">
        <Hero />
        <Excursions onSelectExcursion={setSelectedExcursionId} />
        <Gallery />
        <Experience />
        <MapSection />
        <Booking selectedExcursionId={selectedExcursionId} />
      </main>

      <Footer />
    </>
  )
}
