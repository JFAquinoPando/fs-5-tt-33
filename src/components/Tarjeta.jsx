export function Tarjeta({ id, titulo, imagen, fecha, contenido, estado }) {
    return (
        <article data-id={id}>
            <div>
                <img src={imagen} alt={titulo} />
            </div>
            <h3>
                {titulo}
            </h3>
            <div>
                <span>{fecha}</span>
                <span>{estado}</span>
            </div>
        </article>
    )
}