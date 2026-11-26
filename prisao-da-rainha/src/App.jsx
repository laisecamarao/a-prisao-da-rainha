/*Este é o componente raiz, que o Vite carrega no navegador. Ele sorteia uma carta da primeira rodada com useState(() => sortearCarta(rodadas[0])). A função passada ao useState roda só uma vez, então a carta não muda enquanto a página estiver aberta. Depois, o App entrega essa carta ao componente Carta. */
/*RODADA 1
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
}*/
/*RODADA 3*//*
import { useState } from "react";
import CartaVigenere from "./components/CartaVigenere.jsx";
import { rodadas, sortearCarta } from "./dados/rodadas.js";

export default function App() {
  const [carta] = useState(() => sortearCarta(rodadas[1]));

  return (
    <div style={{ padding: 20 }}>
      <h1>A prisão da rainha</h1>
      <CartaVigenere carta={carta} />
    </div>
  );
}*/

/*RODADA 3 COM DICA*/ 
import { useState } from "react";
import Fase from "./layout_cartas/fase1.jsx";
import Carta from "./componentes/Carta.jsx";
import { rodadas, sortearCarta } from "./dados/Rodadas.js";

export default function App() {
  const [carta] = useState(() => sortearCarta(rodadas[0]));

  return (
    <Fase titulo="A prisão da rainha" mestre={rodadas[0].mestre} dica={carta.dica}>
      <Carta carta={carta} />
    </Fase>
  );
}