function selecionarValor(valor, botao) {

    document.getElementById("dinheiro").value = valor;

    document.querySelectorAll(".opcao").forEach(function(item) {
        item.classList.remove("selecionado");
    });

    botao.classList.add("selecionado");
}


function selecionarHumor(humor, botao) {

    document.getElementById("humor").value = humor;

    document.querySelectorAll(".vibe").forEach(function(item) {
        item.classList.remove("selecionado");
    });

    botao.classList.add("selecionado");
}