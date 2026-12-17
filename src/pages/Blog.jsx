import { useState } from "react";
import { Tarjeta } from "../components/Tarjeta";
import { useAuthStore } from "../store/useAuthStore";

const POR_PAGINA = 5;

export function Blog({ publicaciones }) {
    const usuario = useAuthStore((state) => state.usuario);
    const [paginaActual, setPaginaActual] = useState(1);

    const publicacionesVisibles = usuario
        ? publicaciones
        : publicaciones.filter(
              (item) => String(item.estado).toLowerCase() !== "borrador"
          );

    const publicacionesOrdenadas = [...publicacionesVisibles].sort((a, b) => {
        const fechaA = Date.parse(a.fecha);
        const fechaB = Date.parse(b.fecha);

        if (!Number.isNaN(fechaA) && !Number.isNaN(fechaB) && fechaB !== fechaA) {
            return fechaB - fechaA;
        }

        return Number(b.id ?? 0) - Number(a.id ?? 0);
    });

    const totalPaginas = Math.max(
        1,
        Math.ceil(publicacionesOrdenadas.length / POR_PAGINA)
    );
    const paginaSegura = Math.min(paginaActual, totalPaginas);
    const inicio = (paginaSegura - 1) * POR_PAGINA;
    const publicacionesPagina = publicacionesOrdenadas.slice(
        inicio,
        inicio + POR_PAGINA
    );

    if (publicacionesOrdenadas.length === 0) {
        return (
            <section className="max-w-6xl mx-auto px-4 py-12 text-center text-slate-500">
                No hay publicaciones disponibles.
            </section>
        );
    }

    return (
        <section className="max-w-6xl mx-auto px-4 py-8 flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {publicacionesPagina.map(function (item, indice) {
                    return (
                        <Tarjeta
                            key={`clave_${indice}_${item.id}`}
                            id={item.id}
                            titulo={item.titulo}
                            imagen={item.imagen}
                            fecha={item.fecha}
                            estado={item.estado}
                            contenido={item.contenido}
                        />
                    );
                })}
            </div>

            {totalPaginas > 1 && (
                <nav
                    aria-label="Paginación"
                    className="flex items-center justify-center gap-2 pt-2"
                >
                    <button
                        type="button"
                        onClick={() => setPaginaActual((p) => Math.max(1, p - 1))}
                        disabled={paginaSegura === 1}
                        className="px-3 py-1.5 text-sm font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                        Anterior
                    </button>

                    {Array.from({ length: totalPaginas }, (_, idx) => idx + 1).map(
                        (num) => (
                            <button
                                key={num}
                                type="button"
                                onClick={() => setPaginaActual(num)}
                                className={`px-3 py-1.5 text-sm font-medium rounded-lg border cursor-pointer transition-colors ${
                                    num === paginaSegura
                                        ? "bg-indigo-600 text-white border-indigo-600"
                                        : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                                }`}
                            >
                                {num}
                            </button>
                        )
                    )}

                    <button
                        type="button"
                        onClick={() =>
                            setPaginaActual((p) => Math.min(totalPaginas, p + 1))
                        }
                        disabled={paginaSegura === totalPaginas}
                        className="px-3 py-1.5 text-sm font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                        Siguiente
                    </button>
                </nav>
            )}
        </section>
    );
}
