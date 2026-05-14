// =====================================
// ELEMENTOS
// =====================================

const produtosCarrinho = document.getElementById("produtosCarrinho");

const quantidadeProdutos = document.getElementById("quantidadeProdutos");

const valorTotal = document.getElementById("valorTotal");

const btnLimpar = document.getElementById("btnLimpar");

const btnFinalizar = document.getElementById("btnFinalizar");

const formaPagamento = document.getElementById("formaPagamento");

// PARCELAMENTO
const parcelamentoContainer = document.getElementById("parcelamentoContainer");

const parcelas = document.getElementById("parcelas");

// CARTÃO VALIDADO
const cartaoValidado = document.getElementById("cartaoValidado");

// =====================================
// MODAL CARTÃO
// =====================================

const modalCartao = document.getElementById("modalCartao");

const btnValidarCartao = document.getElementById("btnValidarCartao");

const btnFecharModal = document.getElementById("btnFecharModal");

const numeroCartao = document.getElementById("numeroCartao");

const validadeCartao = document.getElementById("validadeCartao");

const cvvCartao = document.getElementById("cvvCartao");

// =====================================
// CARRINHO
// =====================================

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// =====================================
// MOSTRAR PRODUTOS
// =====================================

function renderizarCarrinho() {
  produtosCarrinho.innerHTML = "";

  let total = 0;

  // SEM PRODUTOS
  if (carrinho.length === 0) {
    produtosCarrinho.innerHTML = `

      <h2>
        Seu carrinho está vazio.
      </h2>

    `;

    quantidadeProdutos.innerText = "0";

    valorTotal.innerText = "R$ 0,00";

    return;
  }

  // LOOP
  carrinho.forEach((produto, index) => {
    // PREÇO NUMERO
    const precoNumero = parseFloat(
      produto.preco.replace("R$", "").replace(",", "."),
    );

    total += precoNumero;

    // CARD
    const card = document.createElement("div");

    card.classList.add("card-carrinho");

    card.innerHTML = `

      <img src="${produto.imagem}">

      <div class="info-produto">

        <h3>
          ${produto.nome}
        </h3>

        <p>
          Produto premium Speed Academy.
        </p>

        <span class="preco-produto">
          ${produto.preco}
        </span>

      </div>

      <button
        class="btn-remover"
        data-index="${index}"
      >

        Remover

      </button>

    `;

    produtosCarrinho.appendChild(card);
  });

  // QUANTIDADE
  quantidadeProdutos.innerText = carrinho.length;

  // TOTAL
  valorTotal.innerText = `R$ ${total.toFixed(2)}`;

  // REMOVER
  removerProdutos();
}

// =====================================
// REMOVER
// =====================================

function removerProdutos() {
  const botoesRemover = document.querySelectorAll(".btn-remover");

  botoesRemover.forEach((botao) => {
    botao.addEventListener("click", () => {
      const index = botao.dataset.index;

      carrinho.splice(index, 1);

      localStorage.setItem("carrinho", JSON.stringify(carrinho));

      renderizarCarrinho();
    });
  });
}

// =====================================
// MOSTRAR PARCELAMENTO
// =====================================

formaPagamento.addEventListener(
  "change",

  function () {
    // CRÉDITO
    if (this.value === "credito") {
      parcelamentoContainer.style.display = "flex";

      // SÓ ABRE SE NÃO TIVER CARTÃO VALIDADO
      // VERIFICA SE NÃO EXISTE CARTÃO SALVO
      const cartaoSalvo = localStorage.getItem("cartaoValidado");

      // SE NÃO TIVER CARTÃO
      if (!cartaoSalvo) {
        modalCartao.style.display = "flex";
      }
    } else {
      parcelamentoContainer.style.display = "none";
    }
  },
);

// =====================================
// LIMPAR
// =====================================

btnLimpar.addEventListener(
  "click",

  () => {
    carrinho = [];

    localStorage.removeItem("carrinho");

    renderizarCarrinho();
  },
);

// =====================================
// FECHAR MODAL
// =====================================

btnFecharModal.addEventListener(
  "click",

  () => {
    modalCartao.style.display = "none";
  },
);

// =====================================
// VALIDAR CARTÃO
// =====================================

btnValidarCartao.addEventListener(
  "click",

  () => {
    // CARTÃO TESTE
    const cartaoValido = "4444333322221111";

    const validadeValida = "12/30";

    const cvvValido = "123";

    // REMOVE ESPAÇOS
    const numeroDigitado = numeroCartao.value.replace(/\s/g, "");

    // VERIFICA
    if (
      numeroDigitado === cartaoValido &&
      validadeCartao.value === validadeValida &&
      cvvCartao.value === cvvValido
    ) {
      // ÚLTIMOS 4 DÍGITOS
      const ultimosDigitos = numeroDigitado.slice(-4);

      // MOSTRA CARTÃO VALIDADO
      const cartaoValidado = document.getElementById("cartaoValidado");

      cartaoValidado.innerHTML = `Cartão final **** ${ultimosDigitos} validado`;

      alert("Cartão aprovado com sucesso!");

      // SALVA CARTÃO VALIDADO
      localStorage.setItem("cartaoValidado", ultimosDigitos);

      // FECHA MODAL
      modalCartao.style.display = "none";
    } else {
      alert("Dados do cartão inválidos!");

      // LIMPA CAMPOS
      document.getElementById("nomeTitular").value = "";

      numeroCartao.value = "";

      validadeCartao.value = "";

      cvvCartao.value = "";
    }
  },
);

// =====================================
// FINALIZAR
// =====================================

btnFinalizar.addEventListener(
  "click",

  () => {
    // CARRINHO VAZIO
    if (carrinho.length === 0) {
      alert("Seu carrinho está vazio!");

      return;
    }

    // SEM PAGAMENTO
    if (formaPagamento.value === "") {
      alert("Selecione uma forma de pagamento!");

      return;
    }
    // PAGAMENTO CRÉDITO
    if (formaPagamento.value === "credito") {
      alert(`Compra finalizada no crédito em ${parcelas.value}x!`);
    } else {
      alert(`Compra finalizada via ${formaPagamento.value}!`);
    }

    // LIMPA
    carrinho = [];

    localStorage.removeItem("carrinho");

    renderizarCarrinho();

    // REDIRECIONA
    window.location.href = "../pages/produtos.html";

    // LIMPA
    carrinho = [];

    localStorage.removeItem("carrinho");

    renderizarCarrinho();
  },
);

// RECUPERA CARTÃO VALIDADO
const cartaoSalvo = localStorage.getItem("cartaoValidado");

if (cartaoSalvo) {
  cartaoValidado.innerHTML = `Cartão final **** ${cartaoSalvo} validado`;
}

// =====================================
// INICIAR
// =====================================

renderizarCarrinho();
