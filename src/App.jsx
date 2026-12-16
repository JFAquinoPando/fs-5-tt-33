import { useEffect, useState } from 'react'
import { hacerPeticion } from './hooks/usePeticion'
import { Blog } from './pages/Blog'

const API_URL = import.meta.env.VITE_API_URL
const FUNCION_PETICION = import.meta.env.VITE_FUNCION_PETICION

function App() {
  const [publicacionesUsar, setPublicacionesUsar] = useState([])

  useEffect(function () {
    hacerPeticion(`${API_URL}/publicaciones`, FUNCION_PETICION).then(
      function (datos) {
        setPublicacionesUsar(Array.isArray(datos) ? datos : [])
      }
    )
  }, [])

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Blog publicaciones={publicacionesUsar} />
    </main>
  )
}

export default App
