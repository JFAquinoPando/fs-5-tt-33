import { hacerPeticion } from "../hooks/usePeticion"

export function FormularioAcceso({ accion = "login" }) {

    const {
        VITE_API_URL, VITE_FUNCION_PETICION
    } = import.meta.env

    hacerPeticion()

    const accionUsar = (accion === "login") ? "login" : "registro"

    return (<>
        <form action={`${VITE_API_URL}/${accionUsar}`} method="post">
            <div>
                <input type="text" name="usuario" placeholder="Introduce el usuario" />
            </div>
            <div>
                <input type="email" name="correo" placeholder="Introduce el correo" />
            </div>
            <div>
                <input type="password" name="clave" placeholder="Introduce la contraseña" />
            </div>
            {accion === "login" ? (
                <></>
            ) : (
                <div>
                    <input type="password" name="claveRepetir" placeholder="Introduce la contraseña" />
                </div>
            )}
            <button>{(accion === "login") ? "Iniciar" : "Registrar"
            }</button>
        </form>
    </>)
}