document.getElementById("formUsuario").addEventListener("submit", async function (e) {
    e.preventDefault();

    const usuario = document.getElementById("nuevoUsuario").value;
    const password = document.getElementById("nuevoPassword").value;
    const rol = document.getElementById("nuevoRol").value;
    const mensaje = document.getElementById("mensajeUsuario");

    try {
        const response = await fetch("http://localhost:3000/registrar-usuario", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ usuario, password, rol })
        });

        const data = await response.json();

        if (data.success) {
            mensaje.style.color = "green";
            mensaje.textContent = "Usuario registrado correctamente ✅";
            document.getElementById("formUsuario").reset();
        } else {
            mensaje.style.color = "red";
            mensaje.textContent = "Error al registrar usuario ❌";
        }

    } catch (err) {
        mensaje.style.color = "red";
        mensaje.textContent = "Error al conectar con el servidor";
    }
});