import { FormularioAcceso } from "../components/FormularioAcceso";

export function Acceso({ tipoAccion }) {
    return (
        <section className="max-w-6xl mx-auto px-4 py-12 flex justify-center">
            <FormularioAcceso key={tipoAccion} accion={tipoAccion} />
        </section>
    );
}
