const numParcelas = 6;
const descontoPix = 12;
const jurosMensal = 8;

const pegarPreco = document.querySelector(".preco-comprar");

function textoParaNumero(texto) {
    return Number(texto.replace(/[^\d,]/g, "").replace(",", "."));
}

function formatar(valor) {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function calcularParcelas(preco, n, jurosPct) {
    if (jurosPct === 0) {
        return { parcela: Math.round(preco * 100 / n) / 100, total: preco };
    }
    const i = jurosPct / 100;
    const parcela = Math.round(preco * i / (1 - Math.pow(1 + i, -n)) * 100) / 100;
    return { parcela, total: Math.round(parcela * n * 100) / 100 };
}

function calcularPix(preco, descontoPct) {
    return Math.round(preco * 100 * (1 - descontoPct / 100)) / 100;
}

function atualizarPrecos() {
    const preco = textoParaNumero(pegarPreco.textContent);
    if (!preco) return;
    const { parcela, total } = calcularParcelas(preco, numParcelas, jurosMensal);

    document.getElementById("num-parcelas").textContent = numParcelas;
    document.getElementById("valor-parcela").textContent = formatar(parcela);
    document.getElementById("valor-total-parcelado").textContent = formatar(total);
    document.getElementById("pct-desconto").textContent = descontoPix;
    document.getElementById("valor-pix").textContent = formatar(calcularPix(preco, descontoPix));
}

atualizarPrecos();