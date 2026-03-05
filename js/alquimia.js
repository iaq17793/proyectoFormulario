// Esperamos a que el DOM esté listo (aunque usemos defer, es buena práctica)
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Selección de elementos (Tema 2)
    const btnTransmutar = document.getElementById("btnTransmutar");
    const btnLimpiar = document.getElementById("btnLimpiar");
    const mesa = document.getElementById("mesa-mezclas");
    const inputColor = document.getElementById("colorInput");
    const inputTamaño = document.getElementById("rangoTamaño");
    const inputNombre = document.getElementById("nombreCriatura");
    const mensajeVacio = document.getElementById("mensajeVacio");

    // 2. Evento para crear la criatura (Tema 1-1)
    btnTransmutar.addEventListener("click", function() {
        
        // Validación básica: si no hay nombre, avisamos (Tema 1)
        if (inputNombre.value === "") {
            alert("¡Debes darle un nombre a tu creación!");
            return;
        }

        // Si es la primera criatura, quitamos el mensaje de "mesa vacía" (Tema 3)
        if (mensajeVacio) {
            mensajeVacio.style.display = "none";
        }

        // --- CREACIÓN DINÁMICA (Tema 3) ---
        
        // Creamos el contenedor de la criatura
        const nuevaCriatura = document.createElement("div");
        nuevaCriatura.className = "criatura"; // Le damos la clase del CSS

        // Creamos una etiqueta para el nombre
        const etiquetaNombre = document.createElement("span");
        etiquetaNombre.textContent = inputNombre.value;
        etiquetaNombre.style.display = "block";
        etiquetaNombre.style.fontSize = "12px";
        etiquetaNombre.style.marginTop = "100%"; // Lo pone debajo del círculo

        // --- APLICAR ESTILOS DINÁMICOS (Tema 4) ---
        
        let colorSeleccionado = inputColor.value;
        let tamañoSeleccionado = inputTamaño.value + "px";

        nuevaCriatura.style.backgroundColor = colorSeleccionado;
        nuevaCriatura.style.width = tamañoSeleccionado;
        nuevaCriatura.style.height = tamañoSeleccionado;
        nuevaCriatura.style.borderRadius = "50%"; // La hace circular
        nuevaCriatura.style.margin = "20px";
        nuevaCriatura.style.position = "relative";
        nuevaCriatura.style.display = "flex";
        nuevaCriatura.style.justifyContent = "center";
        nuevaCriatura.style.alignItems = "center";
        nuevaCriatura.style.color = "white";
        nuevaCriatura.style.boxShadow = "0 0 20px " + colorSeleccionado; // Brillo neón

        // Añadimos el nombre dentro de la criatura
        nuevaCriatura.appendChild(etiquetaNombre);

        // Añadimos la criatura terminada a la mesa (Tema 3)
        mesa.appendChild(nuevaCriatura);

        // Limpiamos el input del nombre para la siguiente
        inputNombre.value = "";
    });

    // 3. Evento para limpiar la mesa (Tema 3: Eliminar elementos)
    btnLimpiar.addEventListener("click", function() {
        // Opción simple: borrar todo el contenido interno
        mesa.innerHTML = '<p id="mensajeVacio">La mesa está vacía. Comienza la alquimia...</p>';
    });
});