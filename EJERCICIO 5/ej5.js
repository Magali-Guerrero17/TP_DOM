let inputNombre = document.getElementById("Nombre");
let btnAgregar = document.getElementById("btnAgregar");
let aviso = document.getElementById("aviso");
let lista = document.getElementById("lista");

btnAgregar.addEventListener("click",()=>{
    if(inputNombre.value.trim()!=""){
        let li=document.createElement("li");
        li.textContent=inputNombre.value;
        lista.appendChild(li);
        inputNombre.value="";
        aviso.textContent="";
        li.innerHTML+= `<button id="btnEliminar">Eliminar</button>`;
        let btnEliminar = li.querySelector("#btnEliminar");
        btnEliminar.addEventListener("click", () => {
            lista.removeChild(li);
        });
    }else{
        aviso.textContent="El campo no puede estar vacio";
    }
});




