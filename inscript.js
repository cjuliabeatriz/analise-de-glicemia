
    function processarExame() {
    let valor = document.getElementById('valorGlicose').value;
    let painel = document.getElementById('resultado');
    if (valor > 99) {
        painel.innerHTML = "Resultado: Glicose Elevada";
        painel.style.color = "red"; 
    } else {
        painel.innerHTML = "Resultado: Glicose Normal";
        painel.style.color = "green";
    }
}