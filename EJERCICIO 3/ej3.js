

    const usuario = document.getElementById("usuario");
    const contraseña = document.getElementById("contraseña");
    const btn = document.getElementById("btn");
    const mensaje = document.getElementById("mensaje");

    const usuario1 = "Magali";
    const contraseña1 = "123";

    btn.addEventListener("click", () => {
        const usuarioValor = usuario.value.trim();
        const contraseñaValor = contraseña.value.trim();

        if (usuarioValor === "" || contraseñaValor === "") {
            mensaje.textContent = "Escribe en los campos";
            return;
        }

        if (usuarioValor === usuario1 && contraseñaValor === contraseña1) {
            mensaje.textContent = `Bienvenido ${usuario1}`;
        } else {
            mensaje.textContent = "Usuario o contraseña incorrectos";
        }
    });
