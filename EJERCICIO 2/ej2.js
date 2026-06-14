const cuadrado = document.getElementById("cuadrado");
const rojo = document.getElementById("rojo");
const amarillo = document.getElementById("amarillo");
const verde = document.getElementById("verde");

rojo.addEventListener("click", function() {
    cuadrado.style.backgroundColor = "red";
});

amarillo.addEventListener("click", function() {
    cuadrado.style.backgroundColor = "yellow";
});

verde.addEventListener("click", function() {
    cuadrado.style.backgroundColor = "green";
});