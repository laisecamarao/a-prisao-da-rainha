/*Este arquivo não faz parte do jogo. Ele roda as duas funções com textos que já sabemos decifrar e confere se o resultado bate com a solução. O console.assert só mostra mensagem quando a conta falha. Se o terminal mostrar apenas testes concluídos, as cifras estão funcionando. */

import { substituicaoDecifrar } from "./substituicao.js";
import { vigenereDecifrar } from "./vigenere.js";

const r1 = substituicaoDecifrar(
  "BLVFBK LNTFRFMS MN MKMLEBRBQ",
  "MARIBCDEFGHJKLNOPQSTUVWXYZ"
);
console.assert(r1 === "ENVIEM NOTICIAS AO AMANHECER", r1);

const r2 = vigenereDecifrar(
  "FDGR KOVO IQGN YSUE FQSM ZBZO GSDO IWGA KSST FFJE",
  "ROSA"
).replace(/\s/g, "");
console.assert(
  r2 === "OPORTADORCONHECEOCAMINHOPELORIOATEATORRE",
  r2
);

console.log("testes concluídos");