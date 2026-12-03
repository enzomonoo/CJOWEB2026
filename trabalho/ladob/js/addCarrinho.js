//Função do tutorial https://codeshack.io/animated-add-to-cart-button-js/
//Alterado para funcionar com o resto da pagina
const botaoCarrinho = document.querySelector(".botao-add-carrinho");

botaoCarrinho.addEventListener("click", () => {
  if (botaoCarrinho.classList.contains("carrinho-carregando") || botaoCarrinho.classList.contains("carrinho-adcionado")) return;

  botaoCarrinho.classList.add("carrinho-carregando");

  setTimeout(() => {
    botaoCarrinho.classList.remove("carrinho-carregando");
    botaoCarrinho.classList.add("carrinho-adcionado");

    setTimeout(() => {
      botaoCarrinho.classList.remove("carrinho-adcionado");
    }, 2500);
  }, 1500);
});