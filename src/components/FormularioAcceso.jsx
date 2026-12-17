import { useState } from "react";
import { useHistory } from "react-router-dom";
import { hacerPeticion } from "../hooks/usePeticion";
import { useAuthStore } from "../store/useAuthStore";

const VITE_API_URL = import.meta.env.VITE_API_URL;
const VITE_FUNCION_PETICION = import.meta.env.VITE_FUNCION_PETICION;

export function FormularioAcceso({ accion = "login" }) {
    const accionUsar = accion === "login" ? "login" : "registro";
    const iniciarSesion = useAuthStore((state) => state.iniciarSesion);
    const history = useHistory();

    const [formulario, setFormulario] = useState({
        usuario: "",
        correo: "",
        clave: "",
        claveRepetir: "",
    });
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    function manejarCambio(e) {
        const { name, value } = e.target;
        setFormulario((prev) => ({ ...prev, [name]: value }));
    }

    async function manejarEnvio(e) {
        e.preventDefault();
        setError("");
        setMensaje("");

        if (accionUsar === "registro" && formulario.clave !== formulario.claveRepetir) {
            setError("Las contraseñas no coinciden.");
            return;
        }

        const payload = {
            usuario: formulario.usuario,
            correo: formulario.correo,
            clave: formulario.clave,
        };

        setCargando(true);
        const respuesta = await hacerPeticion(
            `${VITE_API_URL}/${accionUsar}`,
            VITE_FUNCION_PETICION,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            }
        );
        setCargando(false);

        if (!respuesta || respuesta.error) {
            setError(
                respuesta?.error ||
                    "No se pudo completar la solicitud. Verificá los datos o la conexión."
            );
            return;
        }

        const datosUsuario = respuesta.usuario ||
            respuesta.user || {
                usuario: formulario.usuario,
                correo: formulario.correo,
            };
        const token = respuesta.token || null;

        iniciarSesion(datosUsuario, token);
        setMensaje(
            accionUsar === "login"
                ? "Inicio de sesión exitoso."
                : "Registro completado correctamente."
        );
        history.push("/");
    }

    return (
        <form
            onSubmit={manejarEnvio}
            action={`${VITE_API_URL}/${accionUsar}`}
            method="post"
            className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md border border-slate-200 flex flex-col gap-4"
        >
            <h1 className="text-2xl font-bold text-slate-900">
                {accionUsar === "login" ? "Iniciar sesión" : "Crear cuenta"}
            </h1>

            {error && (
                <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {error}
                </p>
            )}
            {mensaje && (
                <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                    {mensaje}
                </p>
            )}

            <div>
                <input
                    type="text"
                    name="usuario"
                    value={formulario.usuario}
                    onChange={manejarCambio}
                    placeholder="Introduce el usuario"
                    required
                    className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
            </div>
            <div>
                <input
                    type="email"
                    name="correo"
                    value={formulario.correo}
                    onChange={manejarCambio}
                    placeholder="Introduce el correo"
                    required
                    className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
            </div>
            <div>
                <input
                    type="password"
                    name="clave"
                    value={formulario.clave}
                    onChange={manejarCambio}
                    placeholder="Introduce la contraseña"
                    required
                    className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
            </div>
            {accionUsar === "login" ? null : (
                <div>
                    <input
                        type="password"
                        name="claveRepetir"
                        value={formulario.claveRepetir}
                        onChange={manejarCambio}
                        placeholder="Repite la contraseña"
                        required
                        className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                </div>
            )}
            <button
                type="submit"
                disabled={cargando}
                className="w-full py-2.5 px-4 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 cursor-pointer"
            >
                {cargando
                    ? "Procesando..."
                    : accionUsar === "login"
                    ? "Iniciar"
                    : "Registrar"}
            </button>
        </form>
    );
}
