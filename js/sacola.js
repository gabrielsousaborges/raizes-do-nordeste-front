function desenharSacola() {
  var html = "";
  for (var id in S.sacola) {
    var item = ITENS.filter(function (i) { return i.id == id; })[0];
    html += '<div class="linha-sacola"><span>' + esc(item.nome) + "<br><small>" + reais(item.preco) + " un.</small></span>" +
      "<span>" +
      '<button class="chip" data-menos="' + id + '" aria-label="Diminuir">−</button> ' + S.sacola[id] +
      ' <button class="chip" data-add="' + id + '" aria-label="Aumentar">+</button></span></div>';
  }
  $("itensSacola").innerHTML = html || "<p>Sua sacola está vazia.</p>";

  var c = calc(S.sacola, S.cupom, false, 0);
  var t = '<div class="tot"><span>Subtotal</span><span>' + reais(c.subtotal) + "</span></div>";
  if (c.descCupom > 0) t += '<div class="tot desc"><span>Cupom</span><span>− ' + reais(c.descCupom) + "</span></div>";
  t += '<div class="tot final"><span>Total</span><span>' + reais(c.subtotal - c.descCupom) + "</span></div>";
  $("totais").innerHTML = t;
  $("btnIrPagar").disabled = qtdTotal() === 0;
}

function atualizarTudo() {
  desenharCardapio();
  desenharBarra();
  if (!$("modalSacola").hidden) desenharSacola();
}

function adicionar(id) { S.sacola[id] = (S.sacola[id] || 0) + 1; atualizarTudo(); }
function remover(id) {
  S.sacola[id] = (S.sacola[id] || 0) - 1;
  if (S.sacola[id] <= 0) delete S.sacola[id];
  atualizarTudo();
}

function aplicarCupom() {
  var cod = $("cupom").value.trim().toUpperCase();
  if (CUPONS[cod]) {
    S.cupom = cod;
    $("msgCupom").textContent = "";
  } else {

    $("msgCupom").textContent = "Cupom inválido ou expirado.";
  }
  desenharSacola();
}

function trocarUnidade(nova) {
  S.unidade = nova;
  var disponiveis = itensDaUnidade().map(function (i) { return i.id; });
  var removeu = false;
  for (var id in S.sacola) {
    if (disponiveis.indexOf(Number(id)) === -1) { delete S.sacola[id]; removeu = true; }
  }
  if (removeu) aviso("Alguns itens não existem nesta unidade e saíram da sacola.");
  atualizarTudo();
}
