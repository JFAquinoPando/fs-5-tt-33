import { FormularioAcceso } from "../components/FormularioAcceso";

export function Acceso({tipoAccion}) {
    return <FormularioAcceso key={"formulario-acceso"} accion={tipoAccion} />
}