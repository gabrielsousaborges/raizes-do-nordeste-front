function abrirPrivacidade() {
  if (S.usuario) {
    $("txtPriv").textContent = "Conta: " + S.usuario.email + " · " + S.usuario.pontos + " pontos.";
    $("privMarketing").checked = S.usuario.marketing;
  } else {
    $("txtPriv").textContent = "Você ainda não tem conta, então não guardamos nenhum dado seu.";
    $("privMarketing").checked = false;
  }
  $("privMarketing").disabled = !S.usuario;
  abrir("modalPrivacidade");
}

function baixarDados() {
  if (!S.usuario) { aviso("Não há dados para baixar."); return; }
  var blob = new Blob([JSON.stringify(S.usuario, null, 2)], { type: "application/json" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "meus-dados-raizes.json";
  a.click();
}

function excluirConta() {
  if (!S.usuario) { aviso("Não há conta para excluir."); return; }
  if (!confirm("Excluir sua conta e seus pontos? Isso não pode ser desfeito.")) return;
  S.usuario = null;
  $("btnConta").textContent = "Entrar";
  fechar("modalPrivacidade");
  aviso("Conta excluída. Seus dados foram removidos.");
}
