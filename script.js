
function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

function subtract(a, b) {
    return a - b;
}

function divide(a, b) {
    return a / b;
}

function calculate(a, b, operation) {
    return operation(a, b);
}

const risultato = document.getElementById("risultati");

// Stampiamo i risultati nella pagina
risultato.innerHTML = `
    <p>Somma: ${calculate(10, 5, add)}</p>
    <p>Moltiplicazione: ${calculate(10, 5, multiply)}</p>
    <p>Sottrazione: ${calculate(10, 5, subtract)}</p>
    <p>Divisione: ${calculate(10, 5, divide)}</p>
`;
