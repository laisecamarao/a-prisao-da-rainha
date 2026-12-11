/*Aqui ficam o conteúdo do jogo. Cada rodada tem um id, o nome do mestre, o tipo da cifra e uma lista de cartas. Cada carta tem o texto cifrado (cifrado), a resposta correta (solucao) e a chave usada (chave). A função sortearCarta escolhe uma carta da rodada ao acaso, o que faz o jogo mudar a cada partida. */

/*
  Conteúdo do jogo: as seis rodadas, na ordem em que o jogador joga.

  Cada rodada tem:
  - mestre: nome de quem dá a dica
  - imagem: ilustração do mestre (importada do pasta assets)
  - tipo: qual componente de carta usar (o App escolhe pelo tipo)
  - dica: texto da dica (uma por rodada, para simplificar)
  - tabela: só na rodada de códigos (Friedman)
  - cartas: as cartas possíveis; o App sorteia uma ao entrar na fase
*/

import alkindi from "../assets/mestre-alkindi.svg";
import alberti from "../assets/mestre-alberti.svg";
import vigenere from "../assets/mestre-vigenere.svg";
import babbage from "../assets/mestre-babbage.svg";
import friedman from "../assets/mestre-friedman.svg";
import turing from "../assets/mestre-turing.svg";

export const rodadas = [
  {
    id: 1,
    mestre: "Al-Kindi",
    imagem: alkindi,
    tipo: "substituicao",
    dica: "A letra cifrada que mais aparece costuma ser A ou E. Use a tabela de frequência.",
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
    id: 2,
    mestre: "Alberti",
    imagem: alberti,
    tipo: "alberti",
    dica: "O disco muda no *: descubra um deslocamento antes dele e outro depois.",
    cartas: [
      {
        cifrado: "F HFWYF XFNWF ST GFWWNQ * OP NPCGPUL PDEL YZTEP",
        solucao: "A CARTA SAIRA NO BARRIL DE CERVEJA ESTA NOITE",
      },
      {
        cifrado: "R PHQVDJHLUR SDUWH * JX NWCJAMNLNA MN BNGCJ",
        solucao: "O MENSAGEIRO PARTE AO ENTARDECER DE SEXTA",
      },
    ],
  },
  {
    id: 3,
    mestre: "Vigenère",
    imagem: vigenere,
    tipo: "vigenere",
    dica: "A palavra-chave tem 4 letras.",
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
  {
    id: 4,
    mestre: "Babbage",
    imagem: babbage,
    tipo: "vigenere",
    dica: "Procure grupos de letras que se repetem: a distância entre eles revela o tamanho da chave.",
    cartas: [
      {
        cifrado:
          "LYLGY HGHBJ COUOI TGOWS XLWOI TLDWE AUHOI TCQVR TWHWK TISZR GIVSD WYLLR KLDGK KIVBF VUVHV EI",
        solucao:
          "SEIS HOMENS JURARAM LIBERTAR A RAINHA E A RAINHA ACEITA O PLANO SEM DEIXAR RASTROS NO CASTELO",
        chave: "TUDOR",
      },
      {
        cifrado:
          "DJSXI HYOFE CJSTI GROWA RZDTD TROTM PEHXC TIEHS HVILH DDEGS RYEZA GROTO RRSME AFAGT TJDHJ PETTR",
        solucao:
          "OS SEIS HOMENS SAIRAO DA CIDADE AO AMANHECER E OS SEIS HOMENS CHEGARAO AO CASTELO ANTES DO JANTAR",
        chave: "PRATA",
      },
    ],
  },
  {
    id: 5,
    mestre: "Friedman",
    imagem: friedman,
    tipo: "nomenclator",
    tabela:
      "A68 B82 C70 D98 E76 F86 G35 H34 I94 J71 K91 L23 M95 N49 O29 P22 Q79 R16 S61 T93 U31 V12 W19 X18 Y15 Z87",
    dica: "Cada código vale uma letra ou uma palavra inteira. Os códigos 00 e 01 não significam nada.",
    cartas: [
      {
        cifrado:
          "68 701 68-22-16-29-12-68 68 702 76 76-61-22-76-16-68 01 29 703 00 49-29 704 01 68-49-93-76-61 98-68 23-31-68 00 70-34-76-94-68 00",
        solucao:
          "A RAINHA APROVA A FUGA E ESPERA O SINAL NO CASTELO ANTES DA LUA CHEIA",
        codigos: "701 = RAINHA, 702 = FUGA, 703 = SINAL, 704 = CASTELO",
      },
      {
        cifrado:
          "76-49-12-94-76-95 29 711 22-68-16-68 29 712 98-68 01 16-31-68 98-29 00 713 68-49-93-76-61 01 98-68 714",
        solucao:
          "ENVIEM O DINHEIRO PARA O MERCADOR DA RUA DO PORTO ANTES DA CHUVA",
        codigos: "711 = DINHEIRO, 712 = MERCADOR, 713 = PORTO, 714 = CHUVA",
      },
    ],
  },
  {
    id: 6,
    mestre: "Turing",
    imagem: turing,
    tipo: "vigenere",
    dica: "A chave é o nome de uma máquina usada na guerra.",
    cartas: [
      {
        cifrado:
          "SFQTM LWRZG PAHBY AMNHB IITAQ NLGFO VEMGB AKNZY QIWUW SQNWR AVQRE ZVGRL SEMYF AGBUU ECEII RASTE WTFOW CIXMA JHOGM REVVN MATEW BMTYQ WKMGV NLKOE EGWJA SUHMO YEQRA ZMCEE BGPET BQYPE PRZ",
        solucao:
          "O SINAL SERA DADO QUANDO A CHAMA DA TORRE APAGAR SEIS HOMENS ESPERAM NA FLORESTA COM OS CAVALOS PRONTOS PARA A FUGA A RAINHA APROVA TUDO E AGRADECE A TODOS QUEIMEM ESTA CARTA DEPOIS DE LER",
        chave: "ENIGMA",
      },
      {
        cifrado:
          "QGDSA KVQAP BKWGV OZFWM BKRZG FSHCJ PFFSR QDZFL GQQAZ GUSJC ZZGHJ CPHZG SJOKB SOWFJ KCFOU ZOXSO OLGFT SOSFL FQRZD SGSUD PFWEO VSLQZ SACOA OYSFG SYHSG ODFLA GKDQF ECWKE WSTAW ESUHL QSJHC",
        solucao:
          "OS SEIS HOMENS ESTAO REUNIDOS NA TAVERNA DO PORTO COM OS CAVALOS PRONTOS A RAINHA ENVIOU A CHAVE DA TORRE DENTRO DO PAO ESPEREM ATE A CHAMA APAGAR E ENTAO ABRAM OS PORTOES QUEIMEM ESTA CARTA",
        chave: "COLOSSO",
      },
    ],
  },
];

// Escolhe uma carta da rodada ao acaso e a devolve.
export function sortearCarta(rodada) {
  const i = Math.floor(Math.random() * rodada.cartas.length);
  return rodada.cartas[i];
}
