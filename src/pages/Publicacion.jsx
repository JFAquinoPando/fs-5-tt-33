import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { hacerPeticion } from "../hooks/usePeticion";
import { useAuthStore } from "../store/useAuthStore";

const API_URL = import.meta.env.VITE_API_URL;
const FUNCION_PETICION = import.meta.env.VITE_FUNCION_PETICION;

export function Publicacion({
    publicaciones = [],
    id,
    titulo,
    imagen,
    fecha,
    contenido,
}) {
    const { id: paramId } = useParams();
    const usuario = useAuthStore((state) => state.usuario);
    const idBuscar = id ?? paramId;

    const encontrada = publicaciones.find(
        (item) => String(item.id) === String(idBuscar)
    );

    const [estadoRemoto, setEstadoRemoto] = useState({ id: null, datos: null });

    useEffect(
        function () {
            if (encontrada || titulo || !idBuscar) return;

            let activo = true;
            hacerPeticion(`${API_URL}/publicaciones/${idBuscar}`, FUNCION_PETICION).then(
                function (datos) {
                    if (!activo) return;
                    setEstadoRemoto({
                        id: idBuscar,
                        datos: datos && !Array.isArray(datos) ? datos : null,
                    });
                }
            );

            return function () {
                activo = false;
            };
        },
        [encontrada, idBuscar, titulo]
    );

    const cargando = Boolean(
        !encontrada && !titulo && idBuscar && estadoRemoto.id !== idBuscar
    );
    const publicacionRemota =
        estadoRemoto.id === idBuscar ? estadoRemoto.datos : null;
    const datosRaw = encontrada || publicacionRemota || (titulo ? { id, titulo, imagen, fecha, contenido } : null);
    const esBorradorOculto =
        datosRaw && !usuario && String(datosRaw.estado).toLowerCase() === "borrador";
    const datos = esBorradorOculto ? null : datosRaw;

    if (cargando) {
        return (
            <section className="max-w-3xl mx-auto px-4 py-12 text-center text-slate-500">
                Cargando publicación...
            </section>
        );
    }

    if (!datos) {
        return (
            <section className="max-w-3xl mx-auto px-4 py-12 text-center flex flex-col items-center gap-4">
                <p className="text-slate-600">No se encontró la publicación.</p>
                <Link
                    to="/"
                    className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
                >
                    Volver al inicio
                </Link>
            </section>
        );
    }

    return (
        <article data-id={datos.id} className="max-w-3xl mx-auto px-4 py-10">
            <Link
                to="/"
                className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700 mb-6"
            >
                ← Volver al blog
            </Link>

            <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
                {datos.imagen && (
                    <div className="h-72 sm:h-96 w-full bg-slate-200 overflow-hidden">
                        <img
                            src={datos.imagen}
                            alt={datos.titulo}
                            className="h-full w-full object-cover"
                        />
                    </div>
                )}

                <div className="p-6 sm:p-8 flex flex-col gap-4">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>{datos.fecha}</span>
                        {datos.estado && (
                            <span className="px-2.5 py-0.5 rounded-full font-medium bg-indigo-50 text-indigo-700">
                                {datos.estado}
                            </span>
                        )}
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                        {datos.titulo}
                    </h1>

                    <p className="text-base leading-relaxed text-slate-700 whitespace-pre-line">
                        {datos.contenido}
                    </p>
                </div>
            </div>
        </article>
    );
}
