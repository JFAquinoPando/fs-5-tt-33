import { useEffect, useState } from 'react'
import { usePeticion } from './hooks/usePeticion'
import { Blog } from './pages/Blog'

function App() {
  const [publicacionesUsar, setPublicacionesUsar] = useState([])
  const { API_URL, FUNCION_PETICION } = import.meta.env

  useEffect(function () {
    usePeticion(`${API_URL}/productos`, FUNCION_PETICION).then(
      function (datos) {
        console.log("test");
        
        console.log(datos);
        setPublicacionesUsar(datos)
      }
    )

  }, [])

  return (
    <>
      <Blog publicaciones={publicacionesUsar} />
    </>
  )
}

export default App
