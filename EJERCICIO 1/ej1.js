const titulo = document.getElementById("titulo");
const cambio = document.getElementById("cambio");

cambio.addEventListener("click", function() {
     titulo.textContent = "Bienvenido al DOM";
     titulo.style.color = "navy"

});
