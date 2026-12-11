/*vigenere.js (cifra de Vigenère)
A função vigenereDecifrar usa uma palavra-chave que se repete. Cada letra do texto é deslocada pela letra correspondente da chave, de A a Z. A variável j avança a cada letra do texto, e j % k.length faz a chave voltar ao início quando chega ao fim. Como a conta de subtração pode dar negativo, o código soma 26 antes do resto da divisão, o que mantém o resultado entre A e Z.*/

const A = 65;

export function vigenereDecifrar(texto, chave) {
  const k = chave.toUpperCase();
  let j = 0;
  return [...texto.toUpperCase()]
    .map((c) => {
      if (c < "A" || c > "Z") return c;
      const s = k.charCodeAt(j++ % k.length) - A;
      return String.fromCharCode(((c.charCodeAt(0) - A - s + 26) % 26) + A);
    })
    .join("");
}
