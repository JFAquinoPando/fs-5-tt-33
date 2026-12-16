import axios from "axios";

export async function usePeticion(url, funcion="fetch",opcion = {
    method: "GET",
    headers: {
        "Content-Type": "application/json",
    },
}) {

    if (funcion === "axios") {
        const peticion = await axios.get(url, opcion)
        const datos = peticion.data
    } else {
        const peticion = await fetch(url, opcion)
        const datos = await peticion.json()
    }

    return datos
}