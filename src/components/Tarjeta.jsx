export function Tarjeta({ id, titulo, imagen, fecha, contenido, estado }) {
    return (
        <article
            data-id={id}
            className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200 flex flex-col transition-shadow hover:shadow-lg"
        >
            <div className="h-48 w-full bg-slate-200 overflow-hidden">
                <img
                    src={imagen}
                    alt={titulo}
                    className="h-full w-full object-cover"
                />
            </div>
            <div className="p-5 flex flex-col flex-1 gap-3">
                <h3 className="text-lg font-semibold text-slate-900 line-clamp-2">
                    {titulo}
                </h3>
                {contenido && (
                    <p className="text-sm text-slate-600 line-clamp-3 flex-1">
                        {contenido}
                    </p>
                )}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">{fecha}</span>
                    <span className="px-2.5 py-0.5 rounded-full font-medium bg-indigo-50 text-indigo-700">
                        {estado}
                    </span>
                </div>
            </div>
        </article>
    )
}
