import { useState } from "react";
import "./GaleriaProducto.css";

export default function GaleriaProducto({ imagenes = [], nombre }) {
  const [actual, setActual] = useState(0);
  const total = imagenes.length;

  if (total === 0) return null;

  const anterior = () => setActual((actual - 1 + total) % total);
  const siguiente = () => setActual((actual + 1) % total);

  return (
    <div className="galeria">
      <div className="galeria__principal">
        {total > 1 && (
          <button
            type="button"
            className="galeria__flecha galeria__flecha--izq"
            onClick={anterior}
            aria-label="Imagen anterior"
          >
            ‹
          </button>
        )}

        <img
          src={imagenes[actual]}
          alt={`${nombre}, imagen ${actual + 1} de ${total}`}
        />

        {total > 1 && (
          <button
            type="button"
            className="galeria__flecha galeria__flecha--der"
            onClick={siguiente}
            aria-label="Imagen siguiente"
          >
            ›
          </button>
        )}
      </div>

      {total > 1 && (
        <div className="galeria__miniaturas">
          {imagenes.map((img, i) => (
            <button
              key={img}
              type="button"
              className={`galeria__miniatura ${i === actual ? "galeria__miniatura--activa" : ""}`}
              onClick={() => setActual(i)}
              aria-label={`Ver imagen ${i + 1}`}
              aria-current={i === actual}
            >
              <img src={img} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
