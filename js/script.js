// ======================================================
// PORTAFOLIO
// ======================================================

// ------------------------------------------------------
// MENSAJE DE BIENVENIDA
// ------------------------------------------------------

window.onload = function () {

    let toast = new bootstrap.Toast(document.getElementById("toastBienvenida"));

toast.show();

    mostrarFechaHora();

};



// ------------------------------------------------------
// BOTÓN VOLVER ARRIBA
// ------------------------------------------------------

const btnSubir = document.getElementById("btnSubir");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        btnSubir.style.display = "block";

    } else {

        btnSubir.style.display = "none";

    }

});

btnSubir.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});



// ------------------------------------------------------
// MODO CLARO / OSCURO
// ------------------------------------------------------

const btnTema = document.getElementById("btnTema");

btnTema.addEventListener("click", function () {

    document.body.classList.toggle("modo-oscuro");

    const icono = btnTema.querySelector("i");

    if (document.body.classList.contains("modo-oscuro")) {

        icono.classList.remove("bi-moon-stars-fill");
        icono.classList.add("bi-sun-fill");

    } else {

        icono.classList.remove("bi-sun-fill");
        icono.classList.add("bi-moon-stars-fill");

    }

});

// ------------------------------------------------------
// VALIDACIÓN DEL FORMULARIO
// ------------------------------------------------------

const formulario = document.getElementById("formContacto");

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();

    let correo = document.getElementById("correo").value.trim();

    let mensaje = document.getElementById("mensaje").value.trim();

    if (nombre === "") {

        alert("Debe ingresar su nombre.");

        return;

    }

    if (correo === "") {

        alert("Debe ingresar un correo.");

        return;

    }

    let formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!formatoCorreo.test(correo)) {

    alert("Ingrese un correo electrónico válido.");

    return;

}

    if (mensaje === "") {

        alert("Debe escribir un mensaje.");

        return;

    }

    alert("¡Mensaje enviado correctamente!");

    formulario.reset();

});

// ------------------------------------------------------
// FECHA Y HORA
// ------------------------------------------------------

function mostrarFechaHora() {

    let ahora = new Date();

    let opciones = {

        weekday: "long",

        year: "numeric",

        month: "long",

        day: "numeric",

        hour: "2-digit",

        minute: "2-digit",

    

    };

    document.getElementById("fechaHora").innerHTML =
        ahora.toLocaleDateString("es-PY", opciones);

}

setInterval(mostrarFechaHora, 1000);