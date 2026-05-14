// =====================================
// BOTÕES
// =====================================

const botoesComprar = document.querySelectorAll(".btn-comprar");

// =====================================
// CARRINHO
// =====================================

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// =====================================
// MENSAGEM
// =====================================

function mostrarMensagem(texto) {
  const mensagem = document.createElement("div");

  mensagem.innerText = texto;

  mensagem.style.position = "fixed";

  mensagem.style.top = "30px";

  mensagem.style.right = "30px";

  mensagem.style.padding = "15px 25px";

  mensagem.style.background = "linear-gradient(90deg,#4facfe,#00c6ff)";

  mensagem.style.color = "black";

  mensagem.style.fontWeight = "bold";

  mensagem.style.borderRadius = "10px";

  mensagem.style.zIndex = "9999";

  mensagem.style.boxShadow = "0 0 20px rgba(79,172,254,0.4)";

  document.body.appendChild(mensagem);

  setTimeout(() => {
    mensagem.remove();
  }, 2500);
}

// =====================================
// ADICIONAR AO CARRINHO
// =====================================

botoesComprar.forEach((botao) => {
  botao.addEventListener("click", () => {
    const card = botao.parentElement;

    const nome = card.querySelector("h3").innerText;

    const preco = card.querySelector(".preco").innerText;

    const imagem = card.querySelector("img").src;

    // OBJETO
    const produto = {
      nome,
      preco,
      imagem,
    };

    // ADD ARRAY
    carrinho.push(produto);

    // SALVAR
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    // MSG
    mostrarMensagem(`${nome} adicionado ao carrinho!`);
  });
});
