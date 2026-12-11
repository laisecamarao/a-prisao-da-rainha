/*
  TelaResolvida: aparece quando o jogador resolve a carta.
  Mostra a mensagem decifrada, uma fala de parabéns e uma fala de um mestre.
  É só exibição: não guarda estado, só recebe os dados e chama onContinuar.
*/
export default function TelaResolvida({ rodada, carta, fala, ultima, onContinuar }) {
  return (
    <div className="cartao">
      <h2>Parabéns, decifrador!</h2>

      <div className="fase-cabecalho">
        {/* retrato do mestre da fase, com moldura */}
        {rodada.imagem && (
          <img src={rodada.imagem} alt={`Mestre ${rodada.mestre}`} className="mestre-imagem" />
        )}

        <div>
          <h3>Carta decifrada</h3>
          {/* a solução vem da carta sorteada */}
          <p className="texto-decifrado">{carta.solucao}</p>
        </div>
      </div>

      <hr />

      {/* fala do mestre sobre o mestre desta fase */}
      <h4>Mensagem de {fala.autor} sobre {rodada.mestre}</h4>
      <p><em>{fala.texto}</em></p>
      <p className="apoio">Fala ficcional inspirada em {fala.autor}.</p>

      {/* na última fase, o botão leva ao fim do jogo */}
      <button
        className="botao"
        onClick={() => {
          console.log("BOTÃO CLICADO");
          onContinuar();
        }}
      >
        {ultima ? "VER O DESFECHO" : "CONTINUAR"}
      </button>
    </div>
  );
}