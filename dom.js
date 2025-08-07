function cambiar() {
    const titulo = document.getElementById("titulo");
    titulo.textContent = "Hola Mundo con Javascript";
}

// Ejercicio 10
function cambiarEstilo() {
    const titulo = document.getElementById("titulo");
    titulo.style.color = "red";
    titulo.style.textAlign = "center";
}

// Ejercicio 11
function creaDiv() {
    const nuevoDiv = document.createElement("div");
    nuevoDiv.textContent = "Javascript permite crear páginas dinámicas.";
    nuevoDiv.style.backgroundColor = "red";
    nuevoDiv.style.color = "white";
    nuevoDiv.style.textAlign = "center";
    nuevoDiv.style.marginTop = "10px";
    document.body.appendChild(nuevoDiv);
}
