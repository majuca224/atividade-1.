// Objeto com as taxas fixas de conversão
const t = {
    BRL: { USD: 0.2, EUR: 0.17 },
    USD: { BRL: 5.5, EUR: 0.88 },
    EUR: { BRL: 6, USD: 1.13 }
};

// Função que realiza a conversão
function c() {
    // Pega os valores digitados pelo usuário
    let v = parseFloat(document.getElementById("v").value); // valor
    let o = document.getElementById("o").value;            // moeda de origem
    let d = document.getElementById("d").value;            // moeda de destino
    let r = document.getElementById("r");                  // div onde vai mostrar o resultado

    // Valida se o valor é maior que zero
    if (isNaN(v) || v <= 0) {
        r.innerHTML = "Valor deve ser maior que zero";
        return; // sai da função se valor inválido
    }

    // Verifica se a moeda de origem e destino são diferentes
    if (o === d) {
        r.innerHTML = "Moedas iguais não podem";
        return; // sai da função se moedas iguais
    }

    // Calcula o resultado da conversão
    let tx = t[o][d]; // pega a taxa de conversão
    let res = (v * tx).toFixed(2); // calcula e arredonda para 2 casas
    let lst = "";

    // Gera a lista de conversão de 1 a 10 unidades
    for (let i = 1; i <= 10; i++) {
        lst += `${i} ${o} = ${(i * tx).toFixed(2)} ${d}<br>`;
    }

    // Mostra o resultado e a lista na página
    r.innerHTML = `${v} ${o} = ${res} ${d}<br><br>${lst}`;
}

