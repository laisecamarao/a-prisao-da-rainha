import { useState } from "react";

export default function Fase({ titulo, mestre, dica, children }) {
  const [mostrarDica, setMostrarDica] = useState(false);

  return (
    <div style={{ padding: 20 }}>
      <h1>{titulo}</h1>
      <p><strong>Mestre:</strong> {mestre}</p>

      <button onClick={() => setMostrarDica(!mostrarDica)}>
        {mostrarDica ? "Esconder dica" : "Mostrar dica"}
      </button>

      {mostrarDica && (
        <p><em>Dica: {dica ?? "Sem dica disponível."}</em></p>
      )}

      <hr />

      {children}
    </div>
  );
}