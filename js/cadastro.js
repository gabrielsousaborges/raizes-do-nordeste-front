function emailOk(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

function criarConta(ev) {
  ev.preventDefault();
  var nome = $("nome").value.trim(), email = $("email").value.trim(), senha = $("senha").value;
  var ok = true;
  $("erroNome").textContent = ""; $("erroEmail").textContent = ""; $("erroSenha").textContent = ""; $("erroAceite").textContent = "";

  if (nome === "") { $("erroNome").textContent = "Informe seu nome."; ok = false; }
  if (!emailOk(email)) { $("erroEmail").textContent = "E-mail inválido. Exemplo: nome@email.com"; ok = false; }
  if (senha.length < 8) { $("erroSenha").textContent = "A senha precisa ter pelo menos 8 caracteres."; ok = false; }
  if (!$("aceite").checked) { $("erroAceite").textContent = "Para criar a conta, aceite os Termos e a Política de Privacidade."; ok = false; }
  if (!ok) return;

  S.usuario = { nome: nome, email: email, pontos: 120, marketing: $("marketing").checked };
  $("btnConta").textContent = "Olá, " + nome.split(" ")[0];
  fechar("modalCadastro");
  aviso("Conta criada! Você ganhou 120 pontos de boas-vindas.");
  irParaPagamento();
}
