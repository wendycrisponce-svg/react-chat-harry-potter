// imagen.js
// Validación y recorte de la foto de perfil (venía dentro de Perfil.js).

const MAX_BYTES_IMAGEN = 5 * 1024 * 1024; // 5 MB
const LADO_FOTO = 256;
const CALIDAD_JPEG = 0.8;

// Devuelve un texto con el problema, o null si el archivo es válido.
export function validarArchivoImagen(archivo) {
    if (!archivo.type || !archivo.type.startsWith("image/")) {
        return "El archivo tiene que ser una imagen.";
    }
    if (archivo.size === 0) {
        return "El archivo está vacío.";
    }
    if (archivo.size > MAX_BYTES_IMAGEN) {
        const pesoMB = (archivo.size / (1024 * 1024)).toFixed(1);
        const maxMB = MAX_BYTES_IMAGEN / (1024 * 1024);
        return `La imagen pesa ${pesoMB} MB y el máximo permitido es ${maxMB} MB.`;
    }
    return null;
}

// Recorta la imagen en un cuadrado de 256x256 y la devuelve como texto (data URL).
export function reducirImagen(archivo) {
    return new Promise((ok, fail) => {
        const lector = new FileReader();
        lector.onerror = () => fail(new Error("No se pudo leer el archivo de la imagen."));
        lector.onabort = lector.onerror;

        lector.onload = () => {
            const img = new Image();
            img.onerror = () => fail(new Error("El archivo no es una imagen válida."));

            img.onload = () => {
                try {
                    const ancho = img.naturalWidth;
                    const alto = img.naturalHeight;
                    if (!ancho || !alto) {
                        throw new Error("La imagen no tiene un tamaño válido.");
                    }

                    const canvas = document.createElement("canvas");
                    canvas.width = canvas.height = LADO_FOTO;
                    const ctx = canvas.getContext("2d");
                    if (!ctx) {
                        throw new Error("Tu navegador no permite procesar la imagen.");
                    }

                    ctx.fillStyle = "#fff";
                    ctx.fillRect(0, 0, LADO_FOTO, LADO_FOTO);

                    const min = Math.min(ancho, alto);
                    ctx.drawImage(
                        img,
                        (ancho - min) / 2,
                        (alto - min) / 2,
                        min,
                        min,
                        0,
                        0,
                        LADO_FOTO,
                        LADO_FOTO,
                    );
                    ok(canvas.toDataURL("image/jpeg", CALIDAD_JPEG));
                } catch (e) {
                    fail(e instanceof Error ? e : new Error("No se pudo procesar la imagen."));
                }
            };

            img.src = lector.result;
        };

        lector.readAsDataURL(archivo);
    });
}
