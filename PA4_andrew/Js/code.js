"use strict";

document.addEventListener("DOMContentLoaded", function () {

    const buscador = document.getElementById("buscarHotel");
    const formulario = document.getElementById("formularioVuelos");
    const mensajeVuelos = document.getElementById("mensajeVuelos");
    const mensajeHoteles = document.getElementById("mensajeHoteles");
    const hoteles = document.querySelectorAll(".hotel-contenedor");
    const fechaIda = document.getElementById("ida");
    const fechaVuelta = document.getElementById("vuelta");

    function normalizarTexto(texto) {
        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }

    if (buscador) {
        buscador.addEventListener("input", function () {
            const busqueda = normalizarTexto(buscador.value);
            let encontrados = 0;

            hoteles.forEach(function (hotel) {
                const contenido = normalizarTexto(hotel.textContent);
                const coincide = contenido.includes(busqueda);

                hotel.hidden = !coincide;

                if (coincide) {
                    encontrados++;
                }
            });

            if (mensajeHoteles) {
                if (busqueda === "") {
                    mensajeHoteles.textContent = "";
                } else if (encontrados === 0) {
                    mensajeHoteles.textContent = "No se encontraron hoteles.";
                } else {
                    mensajeHoteles.textContent =
                        "Hoteles encontrados: " + encontrados;
                }
            }
        });
    }

    function obtenerFechaActual() {
        const fecha = new Date();
        const anio = fecha.getFullYear();
        const mes = String(fecha.getMonth() + 1).padStart(2, "0");
        const dia = String(fecha.getDate()).padStart(2, "0");

        return anio + "-" + mes + "-" + dia;
    }

    if (fechaIda && fechaVuelta) {
        const hoy = obtenerFechaActual();

        fechaIda.min = hoy;
        fechaVuelta.min = hoy;

        fechaIda.addEventListener("change", function () {
            fechaVuelta.min = fechaIda.value || hoy;

            if (
                fechaVuelta.value &&
                fechaVuelta.value < fechaIda.value
            ) {
                fechaVuelta.value = "";
            }
        });
    }

    if (formulario) {
        formulario.addEventListener("submit", function (evento) {
            evento.preventDefault();

            const origen = document.getElementById("origen").value.trim();
            const destino = document.getElementById("destino").value.trim();
            const ida = fechaIda.value;
            const vuelta = fechaVuelta.value;
            const personas = Number(
                document.getElementById("personas").value
            );

            if (!origen || !destino || !ida) {
                mensajeVuelos.textContent =
                    "Completa todos los campos obligatorios.";
                return;
            }

            if (
                normalizarTexto(origen) ===
                normalizarTexto(destino)
            ) {
                mensajeVuelos.textContent =
                    "El origen y destino deben ser diferentes.";
                return;
            }

            if (ida < obtenerFechaActual()) {
                mensajeVuelos.textContent =
                    "La fecha de ida no puede ser anterior a hoy.";
                return;
            }

            if (vuelta && vuelta < ida) {
                mensajeVuelos.textContent =
                    "La fecha de vuelta no puede ser anterior a la ida.";
                return;
            }

            if (
                !Number.isInteger(personas) ||
                personas < 1 ||
                personas > 20
            ) {
                mensajeVuelos.textContent =
                    "Selecciona entre 1 y 20 personas.";
                return;
            }

            mensajeVuelos.textContent =
                "¡Búsqueda realizada correctamente! " +
                "Origen: " + origen +
                " | Destino: " + destino +
                " | Ida: " + ida +
                " | Personas: " + personas +
                ". Esta es una demostración, no una reserva real.";
        });
    }

    const elementosAnimados = document.querySelectorAll(
        ".reveal, .hotel-contenedor"
    );

    if (
        "IntersectionObserver" in window &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        document.body.classList.add("js-animations");

        const observador = new IntersectionObserver(
            function (entradas, observer) {
                entradas.forEach(function (entrada) {
                    if (entrada.isIntersecting) {
                        entrada.target.classList.add("is-visible");
                        observer.unobserve(entrada.target);
                    }
                });
            },
            {
                threshold: 0.10
            }
        );

        elementosAnimados.forEach(function (elemento) {
            elemento.classList.add("reveal");
            observador.observe(elemento);
        });
    }

    const imagenes = document.querySelectorAll(".hotel-imagen");

    imagenes.forEach(function (imagen) {
        function mostrarError() {
            imagen.classList.add("imagen-error");
            imagen.alt = "Imagen del hotel no disponible";
        }

        imagen.addEventListener("error", mostrarError);

        if (imagen.complete && imagen.naturalWidth === 0) {
            mostrarError();
        }
    });

    console.log("ROYALHOTEL");
    console.log("Página cargada correctamente.");
    console.log("Buscador, formulario y animaciones activados.");

});
