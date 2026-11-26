/*
Este componente mostra o texto cifrado e uma caixa para o jogador digitar a resposta. Quando o botão de verificar é clicado, o código remove espaços extras e converte para maiúsculas, depois compara com a solucao. Se bater, mostra "Correto!", senão mostra "Ainda não está certo.".
 
O estado resposta guarda o que o jogador digitou, e o estado resultado guarda se ele acertou ou errou. Quando o React atualiza algum desses estados, a tela é redesenhada.
*/

function verificar() {
  const normalizada = resposta.replace(/\s/g, "").toUpperCase();
  const certo = normalizada === carta.solucao.replace(/\s/g, "");
  setResultado(certo ? "acerto" : "erro");
  if (certo && onAcerto) onAcerto();
}