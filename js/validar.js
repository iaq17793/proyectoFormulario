document.getElementById("registroForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Detenemos el envío para validar
    validarFormulario();
});

function validarFormulario() {
    // 1. Captura de elementos del DOM
    const nombre = document.getElementById("nombre").value.trim();
    const ape1 = document.getElementById("apellido1").value.trim();
    const ape2 = document.getElementById("apellido2").value.trim();
    const fechaNac = document.getElementById("fechaNacimiento").value;
    const email = document.getElementById("email").value.trim();
    const p1 = document.getElementById("pass1").value;
    const p2 = document.getElementById("pass2").value;
    const errorDiv = document.getElementById("mensajeError");

    errorDiv.textContent = ""; // Limpiar errores previos

    // 2. Llamadas a funciones de validación (Estructura en funciones)
    
    // Validar campos vacíos (Todos menos Apellido 2)
    if (nombre === "" || ape1 === "" || fechaNac === "" || email === "" || p1 === "" || p2 === "") {
        mostrarError("Todos los campos marcados son obligatorios.");
        return;
    }

    // Validar Formato Email (texto + @ + texto + . + texto)
    if (!validarEmail(email)) {
        mostrarError("El formato del email no es válido (ejemplo@dominio.com).");
        return;
    }

    // Validar Fechas (Edad y Futuro)
    const errorFecha = validarFecha(fechaNac);
    if (errorFecha) {
        mostrarError(errorFecha);
        return;
    }

    // Validar Contraseñas
    if (p1.length < 8) {
        mostrarError("La contraseña debe tener al menos 8 caracteres.");
        return;
    }

    if (p1 !== p2) {
        mostrarError("Las contraseñas no coinciden.");
        return;
    }

    // 3. ÉXITO: Si pasa todas las validaciones
    finalizarRegistro(nombre, ape1);
}

// --- FUNCIONES DE APOYO (Valoración positiva) ---

function mostrarError(mensaje) {
    const errorDiv = document.getElementById("mensajeError");
    errorDiv.textContent = "⚠️ Error: " + mensaje;
}

function validarEmail(email) {
    // Busca la posición de @ y del punto después de la @
    const arroba = email.indexOf("@");
    const punto = email.lastIndexOf(".");
    
    // Verifica: texto + @ + texto + . + texto
    return (arroba > 0 && punto > arroba + 1 && punto < email.length - 1);
}

function validarFecha(fechaString) {
    const fechaNac = new Date(fechaString);
    const hoy = new Date();
    
    // Comprobar si es fecha futura
    if (fechaNac > hoy) {
        return "La fecha de nacimiento no puede ser futura.";
    }

    // Comprobar mayoría de edad (18 años)
    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const mes = hoy.getMonth() - fechaNac.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
        edad--;
    }

    if (edad < 18) {
        return "Debes ser mayor de edad para registrarte.";
    }
    
    return null; // No hay errores
}

function finalizarRegistro(nombre, apellido) {
    // Mensaje de éxito solicitado
    alert("Se ha creado correctamente la cuenta de " + nombre + " " + apellido);
    
    // Cambiar color de fondo (Requisito)
    document.body.style.backgroundColor = "#238636"; // Verde éxito
    
    // Redirigir después de un breve momento
    setTimeout(() => {
        window.location.href = "alquimia.html";
    }, 1500);
}