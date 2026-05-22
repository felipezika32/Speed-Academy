// Função responsável por verificar se o usuário está logado
function verificarLogin() {
  // Procura no localStorage se existe um usuário salvo
  const usuarioLogado = localStorage.getItem("usuarioLogado");

  // Se existir usuário
  if (usuarioLogado) {
    // Redireciona para a página de planos/matrícula
    window.location.href = "../pages/planos.html";
  } else {
    // Se NÃO estiver logado
    alert("Você precisa estar logado para se matricular!");

    // Redireciona para cadastro/login
    window.location.href = "../pages/register.html";
  }
}
