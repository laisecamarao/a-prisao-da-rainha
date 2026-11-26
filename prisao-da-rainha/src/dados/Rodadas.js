/*Aqui ficam o conteúdo do jogo. Cada rodada tem um id, o nome do mestre, o tipo da cifra e uma lista de cartas. Cada carta tem o texto cifrado (cifrado), a resposta correta (solucao) e a chave usada (chave). A função sortearCarta escolhe uma carta da rodada ao acaso, o que faz o jogo mudar a cada partida. */

export const rodadas = [
  {
    id: 1,
    mestre: "Al-Kindi",
    tipo: "substituicao",
    cartas: [
      {
        cifrado: "BLVFBK LNTFRFMS MN MKMLEBRBQ",
        solucao: "ENVIEM NOTICIAS AO AMANHECER",
        chave: "MARIBCDEFGHJKLNOPQSTUVWXYZ",
      },
      {
        cifrado: "K ESCORC RKOIT CK CJKBQTATO",
        solucao: "O GUARDA DORME AO ANOITECER",
        chave: "CHARTLEYBDFGIJKMNOPQSUVWXZ",
      },
    ],
  },
  {
    id: 3,
    mestre: "Vigenère",
    tipo: "vigenere",
    cartas: [
      {
        cifrado: "FDGR KOVO IQGN YSUE FQSM ZBZO GSDO IWGA KSST FFJE",
        solucao: "O PORTADOR CONHECE O CAMINHO PELO RIO ATE A TORRE",
        chave: "ROSA",
      },
      {
        cifrado: "CXZN VEZN XMJI XICF KGRE UGFN FMUA USSO UICO FITE TE",
        solucao: "A TINTA INVISIVEL FICA ESCONDIDA SOB O SELO DE CERA",
        chave: "CERA",
      },
    ],
  },
];

export function sortearCarta(rodada) {
  const i = Math.floor(Math.random() * rodada.cartas.length);
  return rodada.cartas[i];
}