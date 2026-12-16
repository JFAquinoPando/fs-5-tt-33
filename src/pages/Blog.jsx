import { Tarjeta } from "../components/Tarjeta"

export function Blog({publicaciones}) {
    return publicaciones.map(
        function (item, indice) {
            return <Tarjetam key={`clave_${indice}+${item.id}`} id={item.id} titulo={item.titulo} fecha={item.fecha} estado={item.estado} contenido={item.contenido}  />
        }
    )
}