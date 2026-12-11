import { useState } from "react";
import Tutorial from "../components/Tutorial.jsx";

/*
  Fase: o layout que envolve qualquer carta.
  - mostra título, mestre, dica e o botão "?" no canto
  - o tutorial abre por cima, sem desmontar a carta, então o progresso é mantido
  - não sabe nada sobre a cifra: só repassa o "tipo" para o tutorial
*/
export default function Fase({ titulo, mestre, imagem, dica, tipo, children }) {
  // false = dica escondida; o botão inverte esse valor
  const [mostrarDica, setMostrarDica] = useState(false);
  // false = tutorial fechado
  const [mostrarTutorial, setMostrarTutorial] = useState(false);

  return (
    <div style={{ padding: 20 }}>
      {/* botão "?" no canto superior direito da tela da TV */}
      <button className="botao-tutorial" onClick={() => setMostrarTutorial(true)}>
        ?
      </button>

      <h1>{titulo}</h1>

      {imagem && <img src={imagem} alt={`Mestre ${mestre}`} style={{ width: 120 }} />}
      <p><strong>Mestre:</strong> {mestre}</p>

      <button onClick={() => setMostrarDica(!mostrarDica)}>
        {mostrarDica ? "Esconder dica" : "Mostrar dica"}
      </button>

      {mostrarDica && (
        <p><em>Dica: {dica ?? "Sem dica disponível."}</em></p>
      )}

      <hr />

      {/* aqui entra a carta da fase, passada pelo App */}
      {children}

      {/* o tutorial aparece por cima da fase, quando o botão "?" é clicado */}
      {mostrarTutorial && (
        <Tutorial tipo={tipo} onFechar={() => setMostrarTutorial(false)} />
      )}
    </div>
  );
}