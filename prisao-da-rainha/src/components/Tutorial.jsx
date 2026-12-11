import { tutoriais } from "../dados/tutoriais.js";

/*
  Tutorial: janela por cima da fase com o passo a passo da cifra.
  Recebe o tipo da cifra, busca o texto em tutoriais.js e chama onFechar quando o jogador fecha.
*/
export default function Tutorial({ tipo, onFechar }) {
  // pega o texto do tutorial deste tipo de cifra
  const t = tutoriais[tipo];

  return (
    // fundo escuro que cobre a tela da TV
    <div className="sobreposicao">
      <div className="tutorial">
        <h2>{t.titulo}</h2>
        <p>{t.resumo}</p>

        {/* cada passo vira um item numerado */}
        <ol>
          {t.passos.map((passo, i) => (
            <li key={i}>{passo}</li>
          ))}
        </ol>

        <button className="botao" onClick={onFechar}>
          Entendi
        </button>
      </div>
    </div>
  );
}