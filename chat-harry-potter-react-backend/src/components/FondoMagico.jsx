// Fondo animado decorativo (estrellas + niebla). Solo CSS.
// conPersonaje: en el chat el resplandor toma el color del personaje activo.
export default function FondoMagico({ conPersonaje = false }) {
    return (
        <div
            className={`fondo-magico${conPersonaje ? " fondo-pj" : ""} position-fixed top-0 bottom-0 start-0 end-0 overflow-hidden pe-none z-n1`}
            aria-hidden="true"
        >
            <div className="estrellas position-absolute"></div>
            <div className="estrellas capa2 position-absolute"></div>
            <div className="niebla n1 position-absolute"></div>
            <div className="niebla n2 position-absolute"></div>
        </div>
    );
}
