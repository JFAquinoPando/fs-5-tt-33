import axios from "axios";

export async function hacerPeticion(
    url,
    funcion = "fetch",
    opcion = {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    }
) {
    try {
        if (funcion === "axios") {
            const peticion = await axios({
                url,
                method: opcion.method || "GET",
                headers: opcion.headers,
                data: typeof opcion.body === "string" ? JSON.parse(opcion.body) : opcion.body,
            });
            return peticion.data;
        } else {
            const peticion = await fetch(url, opcion);
            if (!peticion.ok) {
                throw new Error(`HTTP error: ${peticion.status}`);
            }
            return await peticion.json();
        }
    } catch (error) {
        console.error("Error al realizar la petición:", error);
        return null;
    }
}
