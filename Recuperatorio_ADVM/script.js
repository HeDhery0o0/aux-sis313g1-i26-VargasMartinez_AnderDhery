document.getElementById("formularioLogin").addEventListener("submit", function(event) {
    event.preventDefault();

    var ru = document.getElementById("usuario").value;
    var clave = document.getElementById("clave").value;
    var mensaje = document.getElementById("mensaje-error");

    if (ru === "00000" && clave === "11111") {
        window.location.href = "Sección3.html";
    } else {
        mensaje.textContent = "R.U. o contraseña incorrectos";
    }
});
