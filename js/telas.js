function mostrarTela(nome) {
  ["telaCardapio", "telaPagamento", "telaProcessando", "telaStatus"].forEach(function (t) {
    $(t).hidden = t !== nome;
  });
  $("barraSacola").hidden = true;
  if (nome === "telaCardapio") desenharBarra();
}
function abrir(id) { $(id).hidden = false; }
function fechar(id) { $(id).hidden = true; }

function irParaPagamento() {

  if (S.canal !== "totem" && !S.usuario) {
    fechar("modalSacola");
    abrir("modalCadastro");
    return;
  }
  fechar("modalSacola");
  desenharPagamento();
  mostrarTela("telaPagamento");
}

function desenharPagamento() {
  var pontos = S.usuario ? S.usuario.pontos : 0;
  var c = calc(S.sacola, S.cupom, $("usarPontos").checked, pontos);
  var h = '<div class="tot"><span>Subtotal</span><span>' + reais(c.subtotal) + "</span></div>";
  if (c.descCupom > 0) h += '<div class="tot desc"><span>Cupom</span><span>− ' + reais(c.descCupom) + "</span></div>";
  if (c.descPontos > 0) h += '<div class="tot desc"><span>Pontos (' + c.pontosGastos + ")</span><span>− " + reais(c.descPontos) + "</span></div>";
  h += '<div class="tot final"><span>Total</span><span>' + reais(c.total) + "</span></div>";
  $("resumoPag").innerHTML = h;

  $("linhaPontos").hidden = !S.usuario;
  if (S.usuario) $("linhaPontos").lastChild.textContent = " Usar meus pontos (" + pontos + " disponíveis)";
  $("blocoCpf").hidden = S.canal !== "totem";
}
