function verificarLogin() {
  // Procura login salvo
  const usuarioLogado = localStorage.getItem("usuarioLogado");

  // Se estiver logado
  if (usuarioLogado) {
    window.location.href = "../pages/planos.html";
  } else {
    alert("Você precisa estar logado!");

    window.location.href = "../pages/register.html";
  }
}
// Verifica login para matrícula
function verificarLogin() {
  // Busca usuário logado
  const usuarioLogado = localStorage.getItem("usuarioLogado");

  // Verifica login
  if (usuarioLogado) {
    window.location.href = "../pages/planos.html";
  } else {
    alert("Você precisa estar logado!");

    window.location.href = "../pages/register.html";
  }
}

// Mostra nome do usuário
window.onload = function () {
  // Busca nome salvo
  const nomeUsuario = localStorage.getItem("nomeUsuario");

  // Elemento HTML
  const elementoNome = document.getElementById("nome-usuario");

  // Se existir usuário
  if (nomeUsuario && elementoNome) {
    elementoNome.innerHTML = `👤 ${nomeUsuario}`;
  }
};
// Verifica login
function verificarLogin() {
  const usuarioLogado = localStorage.getItem("usuarioLogado");

  if (usuarioLogado) {
    window.location.href = "../pages/planos.html";
  } else {
    alert("Você precisa estar logado!");

    window.location.href = "../pages/register.html";
  }
}

// Mostra nome do usuário
window.onload = function () {
  const nomeUsuario = localStorage.getItem("nomeUsuario");

  const elementoNome = document.getElementById("nome-usuario");

  if (nomeUsuario && elementoNome) {
    elementoNome.innerHTML = `👤 ${nomeUsuario}`;
  }
};
