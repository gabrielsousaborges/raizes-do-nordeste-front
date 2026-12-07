function itensDaUnidade() {
  return ITENS.filter(function (i) { return i.unidades.indexOf(S.unidade) !== -1; });
}

function calc(sacola, cupom, usarPontos, pontos) {
  var subtotal = 0;
  for (var id in sacola) {
    var item = ITENS.filter(function (i) { return i.id == id; })[0];
    subtotal += item.preco * sacola[id];
  }
  var descCupom = 0;
  if (CUPONS[cupom]) descCupom = subtotal * CUPONS[cupom];

  var apos = subtotal - descCupom;
  var descPontos = 0, gastos = 0;
  if (usarPontos && pontos >= 100) {
    var blocos = Math.floor(pontos / 100);
    descPontos = blocos * 5;
    if (descPontos > apos) {
      blocos = Math.floor(apos / 5);
      descPontos = blocos * 5;
    }
    gastos = blocos * 100;
  }
  var total = apos - descPontos;
  return { subtotal: subtotal, descCupom: descCupom, descPontos: descPontos, pontosGastos: gastos, total: total,
           pontosGanhos: Math.floor(total) };
}

function qtdTotal() {
  var n = 0;
  for (var id in S.sacola) n += S.sacola[id];
  return n;
}
