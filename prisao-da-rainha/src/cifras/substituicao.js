/*A função substituicaoDecifrar recebe o texto cifrado e a chave. A chave tem 26 letras, e a posição de cada letra dela corresponde a A, B, C e assim por diante. Para cada letra do texto, a função procura a posição dela na chave e troca pela letra do alfabeto nessa mesma posição. Espaços e pontuação passam sem mudança.

Exemplo: se a chave começa com M, a letra cifrada M vira A*/

const ALFABETO = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function substituicaoDecifrar(texto, chave) {
  return [...texto.toUpperCase()]
    .map((c) => {
      const i = chave.indexOf(c);
      return i >= 0 ? ALFABETO[i] : c;
    })
    .join("");
}
