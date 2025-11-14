let visor;
let ultimaFoiIgual = false;

setTimeout(() => {
    visor = document.getElementById("visor");
}, 100);

function adicionar(valor) {
    if (!visor) return; 
    if (visor.innerText.length < 10) { 
        visor.innerText += valor;
        ultimaFoiIgual = false;
    }
}

function limpar() {
    if (visor) visor.innerText = "";
}

function calcular() {
    if (!visor) return; 
    if (ultimaFoiIgual) {
        limpar();
        ultimaFoiIgual = false;
        return;
    }

    let expressao = visor.innerText;

    if (expressao === "" || expressao === "." || expressao === "+" || expressao === "*" || expressao === "/") {
        visor.innerText = "ERRO";
        ultimaFoiIgual = true;
        return;
    }

    let resultado = 0;
    let partes = [];

    if (expressao.includes("+")) {
        partes = expressao.split("+");
        if (partes[0] === "" || partes[1] === "" || isNaN(partes[0]) || isNaN(partes[1])) {
            visor.innerText = "ERRO";
            ultimaFoiIgual = true;
            return;
        }
        resultado = parseFloat(partes[0]) + parseFloat(partes[1]);
    } 
    else if (expressao.includes("-")) {
        partes = expressao.split("-");
        if (partes[0] === "" || partes[1] === "" || isNaN(partes[0]) || isNaN(partes[1])) {
            visor.innerText = "ERRO";
            ultimaFoiIgual = true;
            return;
        }
        resultado = parseFloat(partes[0]) - parseFloat(partes[1]);
    } 
    else if (expressao.includes("*")) {
        partes = expressao.split("*");
        if (partes[0] === "" || partes[1] === "" || isNaN(partes[0]) || isNaN(partes[1])) {
            visor.innerText = "ERRO";
            ultimaFoiIgual = true;
            return;
        }
        resultado = parseFloat(partes[0]) * parseFloat(partes[1]);
    } 
    else if (expressao.includes("/")) {
        partes = expressao.split("/");
        if (partes[0] === "" || partes[1] === "" || isNaN(partes[0]) || isNaN(partes[1])) {
            visor.innerText = "ERRO";
            ultimaFoiIgual = true;
            return;
        }
        resultado = parseFloat(partes[0]) / parseFloat(partes[1]);
    } 
    else {
        visor.innerText = "ERRO";
        ultimaFoiIgual = true;
        return;
    }

    if (resultado % 1 !== 0) {
        resultado = parseFloat(resultado.toFixed(6));
    }

    if ((resultado + "").length > 10) {
        visor.innerText = "ERRO";
    } else {
        visor.innerText = resultado;
    }

    ultimaFoiIgual = true;
}
