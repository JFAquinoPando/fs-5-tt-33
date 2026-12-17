import { useState } from "react";
import { Link, useHistory } from "react-router-dom";
import { hacerPeticion } from "../hooks/usePeticion";
import { useAuthStore } from "../store/useAuthStore";

const API_URL = import.meta.env.VITE_API_URL;
const FUNCION_PETICION = import.meta.env.VITE_FUNCION_PETICION;

export function CrearPublicacion({ onPublicacionCreada }) {
    const token = useAuthStore((state) => state.token);
    const history = useHistory();

    const [formulario, setFormulario] = useState({
        titulo: "",
        imagen: "",
        contenido: "",
        estado: "publicado",
    });
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    function manejarCambio(e) {
        const { name, value } = e.target;
        setFormulario((prev) => ({ ...prev, [name]: value }));
    }

    async function manejarEnvio(e) {
        e.preventDefault();
        setError("");
        setCargando(true);

        const nuevaPublicacion = {
            ...formulario,
            fecha: new Date().toISOString().split("T")[0],
        };

        const headers = {
            "Content-Type": "application/json",
        };
        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }

        const respuesta = await hacerPeticion(
            `${API_URL}/publicaciones`,
            FUNCION_PETICION,
            {
                method: "POST",
                headers,
                body: JSON.stringify(nuevaPublicacion),
            }
        );

        setCargando(false);

        if (!respuesta || respuesta.error) {
            setError(
                respuesta?.error ||
                    "No se pudo crear la publicación. Verificá los datos o la conexión."
            );
            return;
        }

        if (onPublicacionCreada) {
            onPublicacionCreada(respuesta);
        }
        history.push("/");
    }

    return (
        <section className="max-w-2xl mx-auto px-4 py-10">
            <Link
                to="/"
                className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700 mb-6"
            >
                ← Volver al blog
            </Link>

            <form
                onSubmit={manejarEnvio}
                className="bg-white p-8 rounded-2xl shadow-md border border-slate-200 flex flex-col gap-5"
            >
                <h1 className="text-2xl font-bold text-slate-900">
                    Nueva publicación
                </h1>

                {error && (
                    <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                        {error}
                    </p>
                )}

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="titulo" className="text-sm font-medium text-slate-700">
                        Título
                    </label>
                    <input
                        id="titulo"
                        type="text"
                        name="titulo"
                        value={formulario.titulo}
                        onChange={manejarCambio}
                        placeholder="Título de la publicación"
                        required
                        className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="imagen" className="text-sm font-medium text-slate-700">
                        URL de la imagen
                    </label>
                    <input
                        id="imagen"
                        type="url"
                        name="imagen"
                        value={formulario.imagen}
                        onChange={manejarCambio}
                        placeholder="https://ejemplo.com/imagen.jpg"
                        required
                        className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="estado" className="text-sm font-medium text-slate-700">
                        Estado
                    </label>
                    <select
                        id="estado"
                        name="estado"
                        value={formulario.estado}
                        onChange={manejarCambio}
                        className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                        <option value="publicado">Publicado</option>
                        <option value="borrador">Borrador</option>
                    </select>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="contenido" className="text-sm font-medium text-slate-700">
                        Contenido
                    </label>
                    <textarea
                        id="contenido"
                        name="contenido"
                        value={formulario.contenido}
                        onChange={manejarCambio}
                        rows={5}
                        placeholder="Escribí el contenido de la publicación..."
                        required
                        className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                </div>

                <button
                    type="submit"
                    disabled={cargando}
                    className="w-full py-2.5 px-4 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 cursor-pointer"
                >
                    {cargando ? "Guardando..." : "Publicar"}
                </button>
            </form>
        </section>
    );
}
