/*
  Tutoriais por tipo de cifra. A chave é o tipo da rodada (o mesmo campo "tipo" de Rodadas.js).
  Cada tutorial tem:
  - titulo: nome da cifra
  - resumo: ideia principal, em uma frase
  - passos: lista de passos para resolver, sem revelar a solução
*/
export const tutoriais = {
  substituicao: {
    titulo: "Substituição simples",
    resumo: "Cada letra cifrada representa sempre a mesma letra original.",
    passos: [
      "Use a tabela de frequência: a letra cifrada que mais aparece costuma ser A, E ou O.",
      "Clique numa letra cifrada e depois numa letra do alfabeto para testar.",
      "Verde significa certo, vermelho significa errado e cinza significa que ainda não foi tentada.",
      "Procure palavras curtas, como A, O ou DE, para descobrir mais letras de uma vez.",
    ],
  },
  alberti: {
    titulo: "Disco de Alberti",
    resumo: "A mensagem usa César, mas o disco gira no asterisco, e cada lado tem um deslocamento.",
    passos: [
      "Digite um número em \"Antes do *\" e veja se o início da mensagem fica legível.",
      "Depois, teste números em \"Depois do *\" até a parte final fazer sentido.",
      "Se as palavras ficarem sem sentido, tente outro número. Os dois lados são independentes.",
      "Quando a frase inteira estiver legível, a carta é confirmada.",
    ],
  },
  vigenere: {
    titulo: "Cifra de Vigenère",
    resumo: "Uma palavra-chave se repete, e cada letra da chave desloca uma letra da mensagem.",
    passos: [
      "Digite uma palavra no campo de chave e observe o início do texto decifrado.",
      "Se o texto continuar sem sentido, tente outra palavra. A dica informa quantas letras ela tem.",
      "Quando o texto aparecer legível, a chave está certa.",
      "Repare que a chave se repete ao longo da mensagem, então a mesma letra pode mudar de posição.",
    ],
  },
  nomenclator: {
    titulo: "Nomenclator",
    resumo: "Cada código equivale a uma letra ou a uma palavra inteira.",
    passos: [
      "Procure os códigos de 2 dígitos na tabela de letras e troque cada um pela letra.",
      "Os códigos de 3 dígitos são palavras inteiras. Use a lista de códigos desta carta.",
      "Os códigos 00 e 01 não significam nada: pule-os.",
      "Escreva a mensagem completa no campo e confira se ela faz sentido.",
    ],
  },
};