/*
  Cifra de Alberti (versão simplificada do jogo).
  O texto é cifrado com César, mas o disco gira no "*":
  antes do asterisco usa um deslocamento, depois usa outro.
*/

// Volta cada letra `n` posições no alfabeto. Espaços e outros símbolos passam direto.
function deslocar(texto, n) {
  return [...texto]
    .map((c) => {
      if (c < "A" || c > "Z") return c;
      const posicao = c.charCodeAt(0) - 65; // A = 0, B = 1, ..., Z = 25
      const nova = (((posicao - n) % 26) + 26) % 26; // o +26 evita número negativo
      return String.fromCharCode(nova + 65);
    })
    .join("");
}

// Divide no asterisco e decifra cada lado com o seu deslocamento.
// O "*" volta no resultado para o jogador ver onde o disco girou.
export function albertiDecifrar(texto, antes, depois) {
  const [parte1, parte2 = ""] = texto.split("*");
  return deslocar(parte1, antes) + "*" + deslocar(parte2, depois);
}
