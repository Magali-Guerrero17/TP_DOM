const tarjeta = document.getElementById("tarjeta");
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
    
    tarjeta.classList.toggle("oculto");

    if(tarjeta.classList.contains("oculto")) {
        btn.textContent = "Mostrar";
    } else {
        btn.textContent = "Ocultar";
    }
});

