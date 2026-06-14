let nombre = document.getElementById("nombre");
let mensaje = document.getElementById("mensaje");

nombre.addEventListener("input", () => {
    mensaje.textContent = "Hola " + nombre.value;
})