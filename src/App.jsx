import { useEffect, useState } from 'react'
import { BrowserRouter, Redirect, Route, Switch } from 'react-router-dom'
import { Menu } from './components/Menu'
import { hacerPeticion } from './hooks/usePeticion'
import { Acceso } from './pages/Acceso'
import { Blog } from './pages/Blog'
import { CrearPublicacion } from './pages/CrearPublicacion'
import { Publicacion } from './pages/Publicacion'
import { useAuthStore } from './store/useAuthStore'

const API_URL = import.meta.env.VITE_API_URL
const FUNCION_PETICION = import.meta.env.VITE_FUNCION_PETICION

function App() {
  const [publicacionesUsar, setPublicacionesUsar] = useState([])
  const usuario = useAuthStore((state) => state.usuario)

  useEffect(function () {
    hacerPeticion(`${API_URL}/publicaciones`, FUNCION_PETICION).then(
      function (datos) {
        setPublicacionesUsar(Array.isArray(datos) ? datos : [])
      }
    )
  }, [])

  function agregarPublicacion(nueva) {
    setPublicacionesUsar((prev) => [nueva, ...prev])
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Menu />
        <main>
          <Switch>
            <Route exact path="/">
              <Blog publicaciones={publicacionesUsar} />
            </Route>
            <Route path="/login">
              <Acceso tipoAccion="login" />
            </Route>
            <Route path="/registro">
              <Acceso tipoAccion="registro" />
            </Route>
            <Route path="/crear">
              {usuario ? (
                <CrearPublicacion onPublicacionCreada={agregarPublicacion} />
              ) : (
                <Redirect to="/login" />
              )}
            </Route>
            <Route path="/publicacion/:id">
              <Publicacion publicaciones={publicacionesUsar} />
            </Route>
          </Switch>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
