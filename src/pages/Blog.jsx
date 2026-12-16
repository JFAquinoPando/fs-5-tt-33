import { Tarjeta } from "../components/Tarjeta"

export function Blog({ publicaciones }) {
    return (
        <section className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {publicaciones.map(function (item, indice) {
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
                )
            })}
        </section>
    )
}
