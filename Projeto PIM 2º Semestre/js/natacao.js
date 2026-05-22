// FUNÇÃO ASSINAR PLANO
function assinarPlano() {
  // OBJETO DO PLANO
  const planoNatacao = {
    nome: "Plano Trimestral Fidelidade",

    preco: "R$ 269,90",

    imagem: "../assets/image/natacao.jpg",
  };

  // BUSCA CARRINHO
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  // ADICIONA
  carrinho.push(planoNatacao);

  // SALVA
  localStorage.setItem("carrinho", JSON.stringify(carrinho));

  // REDIRECIONA
  window.location.href = "../pages/carrinho.html";
}
