function verificar() {

    const valor = document.getElementById('ternario').value;
    (valor === "1") ? alert("o número digitado é 1") : alert("número igual a 2");
}


function ternario2() {
    const valor = document.getElementById('ternario2').value;

    if (valor === 1) {
        alert("O número é igual a 1!");

    } else {
        alert("O número é igual a 2!");
    }
}
