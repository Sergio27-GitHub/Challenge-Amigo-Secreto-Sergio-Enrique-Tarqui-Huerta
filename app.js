//Proyecto Amigo Secreto - ONE - Oracle Next Education - By Sergio Enrique Tarqui Huerta.
let amigos = []

//Esta función agregar amigos a la lista
function agregarAmigo() {
    let input = document.getElementById('amigo');
    let nombre = input.value.trim();
    // Validar que sean palabras
    const regex = /^[A-Za-zÑñÁáÉéÍíÓóÚú]+(?:[\s'-][A-Za-zÑñÁáÉéÍíÓóÚú]+)*$/;
    //Validar espacios en blanco.
    if (nombre === "") {
        alert("Tienes que ingresar algún nombre!.");
        return;
    }
    //Validación de solo letras.
    if (!regex.test(nombre)) {
        alert(`¡El nombre ${nombre} no tiene caracteres válidos! Por favor revise e intente nuevamente.`);
        return;
    }
    //Validación de nombres repetidos.
    if (amigos.includes(nombre)) {
        alert(`¡El nombre ${nombre} esta repetido! Por favor revise nuevamente.`);
    } else {
        amigos.push(nombre);
        mostrarLista();
        input.value = "";
    }
}
//Mostrar lista de amigos
function mostrarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    for(let i = 0; i <amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

//Funcon de boton sortear amigo
function sortearAmigo() {
    let sorteo = document.getElementById("sorteo");
    if (amigos.length < 3) {
        alert("No hay amigos suficientes para realizar el sorteo, Mínimo 3 amigos");
        return;
    }
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indiceAleatorio];
    document.getElementById("resultado").innerHTML = "Tu Gran amigo secreto es: " + "¡" + amigoSorteado + "!" + "🎉";
    sorteo.disabled =true;
}

// Boton reiniciar juego -Limpia la lista y el resultado
function limpiarLista() {
    amigos.length = 0; // Correcta forma de limpiar el array
    try {
        mostrarLista();
        document.getElementById('resultado').innerHTML = "";
        alert('Puedes comenzar un juego nuevo');
    } catch (e) {
        // En un entorno de prueba (Node.js), document no existe.
        // No hacer nada en este caso.
    }
}

// Exportar funciones para pruebas
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        agregarAmigo,
        sortearAmigo,
        limpiarLista,
        amigos
    };
}
