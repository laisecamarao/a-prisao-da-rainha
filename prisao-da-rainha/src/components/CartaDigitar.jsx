import { useEffect, useState } from "react";

// Mantém só as letras, em maiúsculas, para a comparação ignorar espaços e pontuação
const soLetras = (t) => t.toUpperCase().replace(/[^A-Z]/g, "");

export default function CartaDigitar({ carta, tabela, onAcerto }) {
  // Texto que o jogador digita como mensagem decifrada
  const [texto, setTexto] = useState("");

  // Está certo quando há texto e as letras batem com as da solução
  const certo =
    soLetras(texto) !== "" && soLetras(texto) === soLetras(carta.solucao);

  // Mesmo padrão da CartaAlberti: avisa o App quando a carta fica certa
  useEffect(() => {
    if (certo && onAcerto) onAcerto();
  }, [certo]);

  return (
    <div>
      <h3>Carta de códigos</h3>
      <p>
        Troque cada código pela letra ou palavra correspondente e escreva a
        mensagem.
      </p>

      {/* tabela vem da rodada; codigos vem da carta sorteada */}
      <p>
        <strong>Tabela de letras:</strong>{" "}
        <span style={{ fontFamily: "monospace" }}>{tabela}</span>
      </p>
      <p>
        <strong>Códigos desta carta:</strong> {carta.codigos}
      </p>

      <p style={{ fontFamily: "monospace", fontSize: 20 }}>{carta.cifrado}</p>

      <textarea
        rows={4}
        cols={60}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Digite a mensagem decifrada"
      />

      {certo && <p>Correto!</p>}
    </div>
  );
}
