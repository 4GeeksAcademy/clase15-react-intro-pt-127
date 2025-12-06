import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import DigitCard from "./DigitCard";
import IconCard from "./IconCard";
// Componente especial para la primera caja con el icono

export default function SecondCounter() {
  const [second, setSecond] = useState(0);
  const [active, setActive] = useState(true);

  // Lógica del Intervalo
  useEffect(() => {
    let intervalo = null;

    if (active) {
      intervalo = setInterval(() => {
        setSecond((second) => second + 1);
      }, 1000);
    } else if (!active && second !== 0) {
      clearInterval(intervalo);
    }

    return () => clearInterval(intervalo);
  }, [active]);

  // Función para restart
  const restart = () => {
    setSecond(0);
    setActive(false);
  };

  // Convertir el número a un array de 6 dígitos
  // Ejemplo: 45 -> "000045" -> ['0','0','0','0','4','5']
  const obtenerDigitos = () => {
    const textoSeconds = second.toString().padStart(6, "0");
    return textoSeconds.split("");
  };

  return (
    <div className="container mt-5 text-center">
      <h2 className="mb-4">Contador de Segundos</h2>

      {/* Área del Marcador */}
      <div className="d-flex justify-content-center mb-4 flex-wrap">
        {/* 1. La caja del icono del reloj */}
        <IconCard />

        {/* 2. Mapeamos los dígitos para crear una caja por número */}
        {obtenerDigitos().map((value, index) => (
          <DigitCard key={index} value={value} />
        ))}
      </div>

      {/* Botones de Control */}
      <div className="btn-group" role="group">
        <button
          type="button"
          className={`btn ${active ? "btn-warning" : "btn-success"}`}
          onClick={() => setActive(!active)}
        >
          {active ? (
            <>
              <Pause size={20} /> Pausar
            </>
          ) : (
            <>
              <Play size={20} /> Iniciar
            </>
          )}
        </button>

        <button type="button" className="btn btn-danger" onClick={restart}>
          <RotateCcw size={20} /> Reiniciar
        </button>
      </div>
    </div>
  );
}
