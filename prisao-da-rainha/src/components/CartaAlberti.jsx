import { useEffect, useState } from "react";
import { albertiDecifrar } from "../cifras/alberti.js";

// Mantém só as letras, tirando espaços e asteriscos, para comparar com a solução
const soLetras = (t) => t.replace(/[\s*]/g, "");

export default function CartaAlberti({ carta, onAcerto }) {
  // Os dois deslocamentos que o jogador digita. Guardados como texto, porque é o que o input devolve.
  const [antes, setAntes] = useState("");
  const [depois, setDepois] = useState("");

  // Number("") vira 0, então sem número a carta mostra o texto ainda cifrado
  const decifrado = albertiDecifrar(
    carta.cifrado,
    Number(antes),
    Number(depois),
  );

  // Só está certo quando os dois números foram digitados e o texto bate com a solução
  const certo =
    antes !== "" &&
    depois !== "" &&
    soLetras(decifrado) === soLetras(carta.solucao);

  // Avisa o App quando a carta fica certa. useEffect é usado porque isso é um efeito,
  // e não algo que deve acontecer durante a montagem da tela.
  useEffect(() => {
    if (certo && onAcerto) onAcerto();
  }, [certo, onAcerto]);

  return (
    <div>
      <h3>Carta cifrada (Alberti)</h3>
      <p>O disco gira no *. Descubra o deslocamento de cada lado.</p>
      <p style={{ fontFamily: "monospace", fontSize: 20 }}>{carta.cifrado}</p>
      <label>
        Antes do *:{" "}
        <input
          type="number"
          value={antes}
          onChange={(e) => setAntes(e.target.value)}
        />
      </label>{" "}
      <label>
        Depois do *:{" "}
        <input
          type="number"
          value={depois}
          onChange={(e) => setDepois(e.target.value)}
        />
      </label>
      <p style={{ fontFamily: "monospace", fontSize: 20 }}>
        Decifrado: {decifrado}
      </p>
      {certo && <p>Correto!</p>}
    </div>
  );
}
