import { useEffect } from "react";

// Agrega una clase al <body> mientras el componente está en pantalla y la
// quita al salir. (En el original estaba escrita a mano en cada HTML.)
export function useClaseEnBody(clase) {
    useEffect(() => {
        document.body.classList.add(clase);
        return () => document.body.classList.remove(clase);
    }, [clase]);
}
