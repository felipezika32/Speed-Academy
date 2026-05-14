function fazerLogin() {
  // Pega os valores digitados
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  // Verifica se os campos foram preenchidos
  if (email !== "" && senha !== "") {
    // SALVA que o usuário está logado
    localStorage.setItem("usuarioLogado", "true");

    // Mensagem
    alert("Login realizado com sucesso!");

    // Redireciona para homepage
    window.location.href = "../pages/homepage.html";
  } else {
    alert("Preencha todos os campos!");
  }
}
// Salva login
localStorage.setItem("usuarioLogado", "true");

// Salva nome do usuário
localStorage.setItem("nomeUsuario", nome);

// Redireciona
window.location.href = "../pages/homepage.html";
