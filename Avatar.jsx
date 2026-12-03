import { useState } from "react";
import { resolverFoto, rutaImagenPorDefecto } from "../utils/formato";

// Foto redonda de un contacto. Si la imagen no carga, muestra la de por defecto.
export default function Avatar({ fotoUrl, alt = "", className = "", width, height }) {
    // Guardamos QUÉ url falló (y no solo "falló") para que, si cambia la foto,
    // se intente cargar la nueva.
    const [urlFallida, setUrlFallida] = useState(null);

    const src = urlFallida === fotoUrl ? rutaImagenPorDefecto() : resolverFoto(fotoUrl);

    return (
        <img
            src={src}
            alt={alt}
            className={className}
            width={width}
            height={height}
            onError={() => setUrlFallida(fotoUrl)}
        />
    );
}
