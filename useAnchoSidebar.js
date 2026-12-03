import { useEffect, useRef, useState } from "react";

// Divisor arrastrable entre la lista y la conversación (migración de
// redimensionar-panel.js). Guarda el ancho elegido en localStorage.

const CLAVE_ANCHO = "hogwartsChatAnchoSidebar";
const ANCHO_POR_DEFECTO = 380;
const ANCHO_MINIMO = 280;
const ANCHO_MAXIMO_PORCENTAJE = 0.65;

function limitarAncho(valor) {
    const maximo = Math.max(
        ANCHO_MINIMO,
        Math.floor(window.innerWidth * ANCHO_MAXIMO_PORCENTAJE),
    );
    return Math.min(Math.max(valor, ANCHO_MINIMO), maximo);
}

// El CSS lee el ancho desde la variable --ancho-sidebar.
function aplicarAncho(pixeles) {
    const anchoFinal = limitarAncho(pixeles);
    document.documentElement.style.setProperty("--ancho-sidebar", `${anchoFinal}px`);
    return anchoFinal;
}

function guardarAncho(pixeles) {
    try {
        localStorage.setItem(CLAVE_ANCHO, String(pixeles));
    } catch (error) {
        console.warn("No se pudo guardar el ancho del panel:", error);
    }
}

function leerAnchoGuardado() {
    try {
        return Number(localStorage.getItem(CLAVE_ANCHO));
    } catch {
        return NaN;
    }
}

const esEscritorio = () => window.matchMedia("(min-width: 992px)").matches;

export function useAnchoSidebar() {
    const sidebarRef = useRef(null);
    const [arrastrando, setArrastrando] = useState(false);

    // Al aparecer: restaura el ancho guardado y lo mantiene dentro de los límites al redimensionar la ventana.
    useEffect(() => {
        const guardado = leerAnchoGuardado();
        aplicarAncho(Number.isFinite(guardado) && guardado > 0 ? guardado : ANCHO_POR_DEFECTO);

        function alRedimensionar() {
            const actual = parseFloat(
                getComputedStyle(document.documentElement).getPropertyValue("--ancho-sidebar"),
            );
            if (Number.isFinite(actual)) aplicarAncho(actual);
        }
        window.addEventListener("resize", alRedimensionar);
        return () => window.removeEventListener("resize", alRedimensionar);
    }, []);

    // Mientras se arrastra, el cursor cambia en toda la página.
    useEffect(() => {
        if (!arrastrando) return undefined;
        document.body.classList.add("redimensionando-panel");
        return () => document.body.classList.remove("redimensionando-panel");
    }, [arrastrando]);

    function alPresionar(evento) {
        if (!esEscritorio()) return;
        evento.preventDefault();
        evento.currentTarget.setPointerCapture(evento.pointerId);
        setArrastrando(true);
    }

    function alMover(evento) {
        if (!arrastrando || !sidebarRef.current) return;
        const fila = sidebarRef.current.parentElement;
        const izquierda = fila ? fila.getBoundingClientRect().left : 0;
        aplicarAncho(evento.clientX - izquierda);
    }

    function alSoltar(evento) {
        if (!arrastrando) return;
        setArrastrando(false);
        if (evento.currentTarget.hasPointerCapture(evento.pointerId)) {
            evento.currentTarget.releasePointerCapture(evento.pointerId);
        }
        if (sidebarRef.current) {
            const actual = Math.round(sidebarRef.current.getBoundingClientRect().width);
            guardarAncho(aplicarAncho(actual));
        }
    }

    // Doble clic: vuelve al ancho por defecto.
    function alDobleClic() {
        guardarAncho(aplicarAncho(ANCHO_POR_DEFECTO));
    }

    return {
        sidebarRef,
        arrastrando,
        propsDivisor: {
            onPointerDown: alPresionar,
            onPointerMove: alMover,
            onPointerUp: alSoltar,
            onPointerCancel: alSoltar,
            onDoubleClick: alDobleClic,
        },
    };
}
