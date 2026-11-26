/*Este é o componente raiz, que o Vite carrega no navegador. Ele sorteia uma carta da primeira rodada com useState(() => sortearCarta(rodadas[0])). A função passada ao useState roda só uma vez, então a carta não muda enquanto a página estiver aberta. Depois, o App entrega essa carta ao componente Carta. */

import { useState } from "react";
import Carta from "./components/Carta.jsx";
import { rodadas, sortearCarta } from "./dados/Rodadas.js";

export default function App() {
  const [carta] = useState(() => sortearCarta(rodadas[0]));

  return (
    <div style={{ padding: 20 }}>
      <h1>A prisão da rainha</h1>
      <Carta carta={carta} />
    </div>
  );
}