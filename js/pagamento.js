function pagar() {
  var pontos = S.usuario ? S.usuario.pontos : 0;
  var c = calc(S.sacola, S.cupom, $("usarPontos").checked, pontos);
  $("btnPagar").disabled = true;
  $("msgPag").textContent = "";
  mostrarTela("telaProcessando");

  setTimeout(function () {
    $("btnPagar").disabled = false;
    if ($("simRecusa").checked) {

      mostrarTela("telaPagamento");
      $("msgPag").textContent = "Pagamento recusado. Nenhuma cobrança foi feita. Tente de novo ou troque a forma de pagamento.";
      return;
    }
    criarPedido(c);
  }, 1800);
}

function criarPedido(c) {
  var codigo = "A" + Math.floor(100 + Math.random() * 900);
  S.pedido = { numero: "RN-" + Math.floor(1000 + Math.random() * 9000), codigo: codigo, etapa: 0, pontosGanhos: c.pontosGanhos };
  if (S.usuario) S.usuario.pontos -= c.pontosGastos;
  S.sacola = {};
  S.cupom = "";
  $("cupom").value = "";
  $("usarPontos").checked = false;
  $("codigoRet").textContent = codigo;
  $("btnRetirar").hidden = true;
  $("btnNovo").hidden = true;
  desenharEtapas();
  mostrarTela("telaStatus");

  S.timer = setInterval(function () {
    if (S.pedido.etapa < 2) { S.pedido.etapa++; desenharEtapas(); }
    if (S.pedido.etapa === 2) { clearInterval(S.timer); $("btnRetirar").hidden = false; }
  }, 3000);
}

function desenharEtapas() {
  var nomes = ["Pedido recebido", "Em preparo", "Pronto para retirada", "Retirado"];
  var html = "";
  nomes.forEach(function (n, i) {
    var cls = i < S.pedido.etapa ? "feito" : (i === S.pedido.etapa ? "atual" : "");
    html += '<li class="' + cls + '">' + n + "</li>";
  });
  $("etapas").innerHTML = html;
}

function confirmarRetirada() {
  S.pedido.etapa = 3;
  desenharEtapas();
  $("btnRetirar").hidden = true;
  $("btnNovo").hidden = false;

  if (S.usuario) {
    S.usuario.pontos += S.pedido.pontosGanhos;
    aviso("Você ganhou " + S.pedido.pontosGanhos + " pontos!");
  }
}
