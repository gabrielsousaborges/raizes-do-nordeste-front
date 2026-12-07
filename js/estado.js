var S = {
  unidade: "sp",
  canal: "app",
  categoria: "Todos",
  sacola: {},
  cupom: "",
  usuario: null,
  usarPontos: false,
  pedido: null,
  timer: null
};

function $(id) { return document.getElementById(id); }

function esc(t) {
  return String(t).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function reais(v) { return "R$ " + v.toFixed(2).replace(".", ","); }

function aviso(msg) {
  var a = $("aviso");
  a.textContent = msg;
  a.style.display = "block";
  setTimeout(function () { a.style.display = "none"; }, 3500);
}
