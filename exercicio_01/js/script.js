function pesquisar() {
    const nome = document.getElementById('nome').value;
    const img = document.getElementById('imagem');

    if (nome === "digimon" || nome === "Digimon") {
        img.setAttribute('src', 'img/digimon.png');
    }
    else if (nome === "dragon ball" || nome === "Dragon Ball" || nome === "Dragon Ball") {
        img.setAttribute('src', 'img/dragonballgt.png');
    }
    else if (nome === "google") {
        window.location.href = "https://www.google.com.br"
    }
    else {
        img.setAttribute('src', 'img/duvida.png');
    }
}