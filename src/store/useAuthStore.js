import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
    persist(
        (set) => ({
            usuario: null,
            token: null,
            iniciarSesion: (datosUsuario, token = null) =>
                set({ usuario: datosUsuario, token }),
            cerrarSesion: () => set({ usuario: null, token: null }),
        }),
        {
            name: "auth-storage",
        }
    )
);
