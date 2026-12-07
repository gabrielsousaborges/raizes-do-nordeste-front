function ligarEventos() {
  $("unidade").addEventListener("change", function (e) { trocarUnidade(e.target.value); });

  $("canal").addEventListener("change", function (e) {
    S.canal = e.target.value;
    document.body.classList.toggle("totem", S.canal === "totem");
    if (S.canal === "totem") { S.usuario = null; $("btnConta").textContent = "Entrar"; }
    $("unidade").disabled = S.canal === "totem";
  });

  document.body.addEventListener("click", function (e) {
    var t = e.target;
    if (t.dataset.cat) { S.categoria = t.dataset.cat; desenharCategorias(); desenharCardapio(); }
    if (t.dataset.add) adicionar(t.dataset.add);
    if (t.dataset.menos) remover(t.dataset.menos);
    if (t.classList.contains("fechar")) { fechar("modalSacola"); fechar("modalCadastro"); fechar("modalPrivacidade"); }
  });

  $("barraSacola").addEventListener("click", function () { desenharSacola(); abrir("modalSacola"); });
  $("btnCupom").addEventListener("click", aplicarCupom);
  $("btnIrPagar").addEventListener("click", irParaPagamento);
  $("formCadastro").addEventListener("submit", criarConta);
  $("btnPagar").addEventListener("click", pagar);
  $("usarPontos").addEventListener("change", desenharPagamento);
  $("btnVoltarPag").addEventListener("click", function () { mostrarTela("telaCardapio"); });
  $("btnRetirar").addEventListener("click", confirmarRetirada);
  $("btnNovo").addEventListener("click", function () { mostrarTela("telaCardapio"); atualizarTudo(); });

  $("btnPrivacidade").addEventListener("click", abrirPrivacidade);
  $("btnBaixar").addEventListener("click", baixarDados);
  $("btnExcluir").addEventListener("click", excluirConta);
  $("privMarketing").addEventListener("change", function (e) {
    S.usuario.marketing = e.target.checked;
    aviso(e.target.checked ? "Você aceitou receber promoções." : "Consentimento de marketing revogado.");
  });
  $("btnConta").addEventListener("click", function () { if (!S.usuario) abrir("modalCadastro"); });

  $("cookieEssenciais").addEventListener("click", function () { $("cookies").hidden = true; });
  $("cookieTodos").addEventListener("click", function () { $("cookies").hidden = true; });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { fechar("modalSacola"); fechar("modalCadastro"); fechar("modalPrivacidade"); }
  });
}

desenharUnidades();
desenharCategorias();
desenharCardapio();
ligarEventos();
