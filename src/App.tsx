/**
 * App.tsx — Shell principal de Caudal
 * Wrappea con SmoothScrollProvider y renderiza Home.
 * Scaffold mínimo: placeholder activo hasta que frontend-developer implemente secciones.
 */

import { SmoothScrollProvider } from '@/providers/SmoothScrollProvider'
import Home from '@/pages/Home'

export default function App() {
  return (
    <SmoothScrollProvider>
      <Home />
    </SmoothScrollProvider>
  )
}
