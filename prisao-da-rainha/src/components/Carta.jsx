/*
Este componente mostra o texto cifrado e uma caixa para o jogador digitar a resposta. Quando o botão de verificar é clicado, o código remove espaços extras e converte para maiúsculas, depois compara com a solucao. Se bater, mostra "Correto!", senão mostra "Ainda não está certo.".
 
O estado resposta guarda o que o jogador digitou, e o estado resultado guarda se ele acertou ou errou. Quando o React atualiza algum desses estados, a tela é redesenhada.
*/

import { useState } from "react";

const ALFABETO = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export default function Carta({ carta, onAcerto }) {
  const [mapa, setMapa] = useState({});
  const [selecionada, setSelecionada] = useState(null);
  const [resultado, setResultado] = useState(null);

  const frequencia = {};
  for (const c of carta.cifrado.replace(/\s/g, "")) {
    frequencia[c] = (frequencia[c] ?? 0) + 1;
  }
  const frequenciaOrdenada = Object.entries(frequencia).sort(
    (a, b) => b[1] - a[1],
  );

  function letraCorreta(c) {
    return ALFABETO[carta.chave.indexOf(c)];
  }

  function atribuir(letra) {
    if (!selecionada) return;
    setMapa({ ...mapa, [selecionada]: letra });
    setResultado(null);
  }

  function verificar() {
    const todasCertas = [...carta.cifrado]
      .filter((c) => c !== " ")
      .every((c) => mapa[c] === letraCorreta(c));
    setResultado(todasCertas ? "acerto" : "erro");
    if (todasCertas && onAcerto) onAcerto();
  }

  return (
    <div>
      <h3>Carta cifrada</h3>
      <p>
        Clique numa letra cifrada e depois na letra que você acha que ela
        representa.
      </p>

      <div style={{ fontFamily: "monospace", fontSize: 20 }}>
        {[...carta.cifrado].map((c, i) =>
          c === " " ? (
            <span key={i}>&nbsp;&nbsp;</span>
          ) : (
            <button
              key={i}
              onClick={() => setSelecionada(c)}
              style={{
                fontFamily: "monospace",
                fontWeight: selecionada === c ? "bold" : "normal",
                background: selecionada === c ? "#564e38" : "white",
              }}
            >
              {c}
            </button>
          ),
        )}
      </div>

      <p style={{ fontFamily: "monospace", fontSize: 20 }}>
        Decifrado:{" "}
        {[...carta.cifrado].map((c, i) => {
          if (c === " ") return <span key={i}>&nbsp;&nbsp;</span>;
          const letra = mapa[c];
          const cor = !letra
            ? "#999"
            : letra === letraCorreta(c)
              ? "green"
              : "red";
          return (
            <span key={i} style={{ color: cor }}>
              {letra ?? c}
            </span>
          );
        })}
      </p>

      <p>
        Letra selecionada: <strong>{selecionada ?? "nenhuma"}</strong>
      </p>

      <div>
        {[...ALFABETO].map((letra) => (
          <button key={letra} onClick={() => atribuir(letra)}>
            {letra}
          </button>
        ))}
      </div>

      <h4>Tabela de frequência</h4>
      <p>
        {frequenciaOrdenada.map(([letra, n]) => `${letra}: ${n}`).join(" · ")}
      </p>

      <button onClick={verificar}>Verificar</button>

      {resultado === "acerto" && <p>Correto!</p>}
      {resultado === "erro" && <p>Ainda não está certo.</p>}
    </div>
  );
}
