const visorConta = document.getElementById("conta");
const visorResultado = document.getElementById("resultado");
const campo1 = document.getElementById("numero1");
const campo2 = document.getElementById("numero2");
const calculadora = document.getElementById("calculadora");
const visor = document.getElementById("visor");

// Cada operação tem a sua cor
const cores = { "+": "amarelo", "−": "laranja", "×": "lilas", "÷": "menta" };

// Guarda a última operação para o Enter repetir
let ultimaOperacao = somar;

function lerNumeros() {
    if (campo1.value === "" || campo2.value === "") {
        mostrarErro("Digite A e B");
        return null;
    }
    return [Number(campo1.value), Number(campo2.value)];
}

function formatar(numero) {
    return numero.toLocaleString("pt-BR", { maximumFractionDigits: 8 });
}

function mostrar(a, sinal, b, resultado) {
    visorConta.textContent = formatar(a) + " " + sinal + " " + formatar(b) + " =";
    visorResultado.textContent = formatar(resultado);
    animar("novo");
    marcarTecla(sinal);
}

function mostrarErro(mensagem) {
    visorConta.textContent = "Erro";
    visorResultado.textContent = mensagem;
    animar("erro");
}

function animar(classe) {
    visorResultado.classList.remove("novo", "erro");
    void visorResultado.offsetWidth; // reinicia a animação
    visorResultado.classList.add(classe);
}

function marcarTecla(sinal) {
    document.querySelectorAll(".op").forEach(function (tecla) {
        tecla.classList.toggle("ativa", tecla.dataset.op === sinal);
    });
    document.querySelectorAll(".luzes i").forEach(function (luz) {
        luz.classList.toggle("acesa", luz.dataset.op === sinal);
    });

    // Pinta o visor e troca o sinal gigante do fundo
    if (sinal) {
        calculadora.dataset.cor = cores[sinal];
        visor.dataset.sinal = sinal;
    } else {
        delete calculadora.dataset.cor;
        visor.dataset.sinal = "=";
    }
    visor.classList.remove("girar");
    void visor.offsetWidth;
    visor.classList.add("girar");
}

function somar() {
    ultimaOperacao = somar;
    const numeros = lerNumeros();
    if (numeros) mostrar(numeros[0], "+", numeros[1], numeros[0] + numeros[1]);
}

function subtrair() {
    ultimaOperacao = subtrair;
    const numeros = lerNumeros();
    if (numeros) mostrar(numeros[0], "−", numeros[1], numeros[0] - numeros[1]);
}

function multiplicar() {
    ultimaOperacao = multiplicar;
    const numeros = lerNumeros();
    if (numeros) mostrar(numeros[0], "×", numeros[1], numeros[0] * numeros[1]);
}

function dividir() {
    ultimaOperacao = dividir;
    const numeros = lerNumeros();
    if (!numeros) return;

    // Evita erro caso tentem dividir por zero
    if (numeros[1] === 0) {
        mostrarErro("Não divide por 0");
        return;
    }
    mostrar(numeros[0], "÷", numeros[1], numeros[0] / numeros[1]);
}

function limpar() {
    campo1.value = "";
    campo2.value = "";
    visorConta.textContent = "Digite dois números";
    visorResultado.textContent = "0";
    visorResultado.classList.remove("novo", "erro");
    marcarTecla(null);
    campo1.focus();
}

// Enter dentro dos campos repete a última operação
[campo1, campo2].forEach(function (campo) {
    campo.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter") ultimaOperacao();
    });
});
