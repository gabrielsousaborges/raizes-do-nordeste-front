function desenharUnidades() {
  var html = "";
  UNIDADES.forEach(function (u) {
    html += '<option value="' + u.id + '">' + esc(u.nome) + "</option>";
  });
  $("unidade").innerHTML = html;
}

function desenharCategorias() {
  var cats = ["Todos", "Lanches", "Pratos", "Bebidas", "Sobremesas"];
  var html = "";
  cats.forEach(function (c) {
    var ativo = c === S.categoria ? " ativo" : "";
    html += '<button class="chip' + ativo + '" data-cat="' + c + '">' + c + "</button>";
  });
  $("categorias").innerHTML = html;
}

function desenharCardapio() {
  var html = "";
  itensDaUnidade().forEach(function (i) {
    if (S.categoria !== "Todos" && i.cat !== S.categoria) return;
    var q = S.sacola[i.id] || 0;
    html += '<div class="item">' +
      '<img class="foto" src="' + i.img + '" alt="' + esc(i.nome) + '">' +
      '<div class="texto"><b>' + esc(i.nome) + "</b><small>" + esc(i.desc) + "</small>" +
      '<span class="preco">' + reais(i.preco) + "</span></div>" +
      (q ? '<span class="qtd">' + q + "×</span>" : "") +
      '<button class="mais" data-add="' + i.id + '" aria-label="Adicionar ' + esc(i.nome) + '">+</button></div>';
  });
  $("lista").innerHTML = html;
}

function desenharBarra() {
  var n = qtdTotal();
  var barra = $("barraSacola");
  if (n === 0 || $("telaCardapio").hidden) { barra.hidden = true; return; }
  var c = calc(S.sacola, S.cupom, false, 0);
  barra.textContent = "Ver sacola (" + n + ") · " + reais(c.subtotal);
  barra.hidden = false;
}
