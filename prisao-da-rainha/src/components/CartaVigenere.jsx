import { useEffect, useState } from "react";
import { vigenereDecifrar } from "../cifras/vigenere.js";

export default function CartaVigenere({ carta, onAcerto }) {
  const [chave, setChave] = useState("");

  const alvo = carta.solucao.replace(/\s/g, "");

  // sem chave: letras viram "_"; com chave: texto decifrado
  const decifrado =
    chave === ""
      ? [...carta.cifrado].map((c) => (c === " " ? " " : "_")).join("")
      : vigenereDecifrar(carta.cifrado, chave);

  const certo = chave !== "" && decifrado.replace(/\s/g, "") === alvo;

  useEffect(() => {
    if (certo && onAcerto) onAcerto();
  }, [certo]);

  let k = 0;

  return (
    <div>
      <h3>Carta cifrada (Vigenère)</h3>
      <p>
        Descubra a palavra-chave. O texto decifrado muda a cada letra digitada.
      </p>

      <p style={{ fontFamily: "monospace", fontSize: 20 }}>{carta.cifrado}</p>

      <input
        value={chave}
        onChange={(e) =>
          setChave(e.target.value.toUpperCase().replace(/[^A-Z]/g, ""))
        }
        placeholder="Palavra-chave"
      />

      <p style={{ fontFamily: "monospace", fontSize: 20 }}>
        Decifrado:{" "}
        {[...decifrado].map((c, i) => {
          if (c === " ") return <span key={i}>&nbsp;&nbsp;</span>;
          const cor = c === "_" ? "#999" : c === alvo[k] ? "green" : "red";
          k++;
          return (
            <span key={i} style={{ color: cor }}>
              {c}
            </span>
          );
        })}
      </p>

      {certo && <p>Correto!</p>}
    </div>
  );
}
