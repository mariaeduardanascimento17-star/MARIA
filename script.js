    
    const botoes = document.querySelectorAll("button");

    botoes.forEach(function (botao) {
        let curtiu = false;
        botao.addEventListener("click", botaoClicado);
        function botaoClicado() {
            console.log("fui clicado");
            let texto = botao.querySelector("span");
            if (curtiu === false){
                texto.textContent++;
                curtiu = true;
            } else{
                texto.textContent--;
                curtiu = false;
            }
        }
    })
const btnemaEscuro = document.querySelector (".btn-tema-escuro");
btnTemaEscuro.addEventistener("click", mudaTema) ;
funcion mudaTema() {
const corpoPagina = document.body;
    if (corpopagina
