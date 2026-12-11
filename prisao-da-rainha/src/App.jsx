import { useState } from "react";
import TV from "./components/TV.jsx";
import Fase from "./layout_cartas/fase1.jsx";
import Carta from "./components/Carta.jsx";
import CartaVigenere from "./components/CartaVigenere.jsx";
import CartaAlberti from "./components/CartaAlberti.jsx";
import CartaDigitar from "./components/CartaDigitar.jsx";
import TelaResolvida from "./components/TelaResolvida.jsx";
import { rodadas, sortearCarta } from "./dados/Rodadas.js";
import { falas } from "./dados/falas.js";
import telaInicial from "./assets/tela-inicial.svg";
import cenarioFim from "./assets/cenario-fim-de-fase.svg";

// Qual componente de carta usar para cada tipo de rodada
const COMPONENTES = {
  substituicao: Carta,
  alberti: CartaAlberti,
  vigenere: CartaVigenere,
  nomenclator: CartaDigitar,
};

export default function App() {
  // -1 = tela inicial; 0 a 5 = fases; 6 = fim
  const [indice, setIndice] = useState(-1);
  // A carta sorteada para a fase atual
  const [carta, setCarta] = useState(null);
  // true quando o jogador resolveu a carta: troca a fase pela tela de parabéns
  const [resolvida, setResolvida] = useState(false);

  // Começa uma fase: guarda o número, sorteia a carta e zera o "resolvida"
  function iniciarFase(i) {
    setIndice(i);
    setCarta(sortearCarta(rodadas[i]));
    setResolvida(false);
  }

  // Tela inicial: imagem dentro da TV e botão sobre o texto "Jogar"
  if (indice === -1) {
    return (
      <TV>
        <img src={telaInicial} alt="Tela inicial" className="imagem-tela" />
        <button className="botao-sobre-imagem" onClick={() => iniciarFase(0)}>
          Jogar
        </button>
      </TV>
    );
  }

  // Tela final: imagem dentro da TV e botão no rodapé
  if (indice >= rodadas.length) {
    return (
      <TV>
        <img src={cenarioFim} alt="Fim de fase" className="imagem-tela" />
        <button className="botao botao-fim" onClick={() => setIndice(-1)}>
          Jogar de novo
        </button>
      </TV>
    );
  }

  // Dados da fase atual
  const rodada = rodadas[indice];
  const Componente = COMPONENTES[rodada.tipo];

  // Carta resolvida: mostra a tela de parabéns e a fala do mestre
  if (resolvida) {
    return (
      <TV>
        <TelaResolvida
          rodada={rodada}
          carta={carta}
          fala={falas[rodada.id]}
          ultima={indice === rodadas.length - 1}
          onContinuar={() =>
            indice === rodadas.length - 1
              ? setIndice(rodadas.length)
              : iniciarFase(indice + 1)
          }
        />
      </TV>
    );
  }

  // Carta em andamento: o layout da fase com a carta dentro
  return (
        <TV>
      <Fase
        key={indice}
        titulo={`Fase ${indice + 1}`}
        mestre={rodada.mestre}
        imagem={rodada.imagem}
        dica={rodada.dica}
        tipo={rodada.tipo}
      >
        <Componente
          key={indice}
          carta={carta}
          tabela={rodada.tabela}
          onAcerto={() => setResolvida(true)}
        />
      </Fase>
    </TV>
  );
}