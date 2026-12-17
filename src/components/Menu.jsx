import { Link, useHistory } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

export function Menu() {
    const usuario = useAuthStore((state) => state.usuario);
    const cerrarSesion = useAuthStore((state) => state.cerrarSesion);
    const history = useHistory();

    const nombreMostrar =
        typeof usuario === "string"
            ? usuario
            : usuario?.usuario || usuario?.nombre || usuario?.correo;

    function manejarCerrarSesion() {
        cerrarSesion();
        history.push("/");
    }

    return (
        <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
            <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
                <Link
                    to="/"
                    className="text-lg font-bold text-slate-900 hover:text-indigo-600 transition-colors"
                >
                    Home ⭐
                </Link>
                <div className="flex items-center gap-3">
                    {usuario ? (
                        <>
                            <span className="text-sm font-medium text-slate-700">
                                Hola, <strong className="text-slate-900">{nombreMostrar}</strong>
                            </span>
                            <Link
                                to="/crear"
                                className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
                            >
                                Nueva publicación
                            </Link>
                            <button
                                type="button"
                                onClick={manejarCerrarSesion}
                                className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-red-600 transition-colors cursor-pointer"
                            >
                                Cerrar sesión
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-indigo-600 transition-colors"
                            >
                                Acceder
                            </Link>
                            <Link
                                to="/registro"
                                className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
}
