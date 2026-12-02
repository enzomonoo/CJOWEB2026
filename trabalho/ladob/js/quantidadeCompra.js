(function () {
  const quantidadeContainer = document.querySelector(".quantidade-comprar");
  const botaoMenos = quantidadeContainer.querySelector(".menos");
  const botaoMais = quantidadeContainer.querySelector(".mais");
  const caixaQuantidade = quantidadeContainer.querySelector(".caixa-quantidade");

  atualizarBotoes();

  quantidadeContainer.addEventListener("click", handleButtonClick);
  caixaQuantidade.addEventListener("input", mudancaDeValor);

  function atualizarBotoes() {
    const value = parseInt(caixaQuantidade.value);
    botaoMenos.disabled = value <= 1;
    botaoMais.disabled = value >= parseInt(caixaQuantidade.max);
  }

  function handleButtonClick(event) {
    if (event.target.classList.contains("menos")) {
      diminuirValor();
    } else if (event.target.classList.contains("mais")) {
      aumentarValor();
    }
  }

  function diminuirValor() {
    let value = parseInt(caixaQuantidade.value);
    value = isNaN(value) ? 1 : Math.max(value - 1, 1);
    caixaQuantidade.value = value;
    atualizarBotoes();
    mudancaDeValor();
  }

  function aumentarValor() {
    let value = parseInt(caixaQuantidade.value);
    value = isNaN(value) ? 1 : Math.min(value + 1, parseInt(caixaQuantidade.max));
    caixaQuantidade.value = value;
    atualizarBotoes();
    mudancaDeValor();
  }

  function mudancaDeValor() {
    let value = parseInt(caixaQuantidade.value);
    value = isNaN(value) ? 1 : value;

    console.log("Quantidade Alterada:", value);
  }
})();
