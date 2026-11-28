
// =====================================
// MENÚ RESPONSIVE
// EQUILIBRIO MENTAL
// =====================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {

        // Abrir o cerrar menú
        const open = nav.classList.toggle("open");

        // Actualizar estado del botón
        menuToggle.setAttribute("aria-expanded", String(open));

        // Cambiar icono
        menuToggle.innerHTML = open
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });

    // Cerrar menú al seleccionar una opción
    nav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        });

    });

    // Cerrar menú si se cambia a pantalla grande
    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {

            nav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        }

    });

}


// =====================================
// FECHA MÍNIMA Y HORARIOS
// =====================================

const dateInput = document.getElementById("date");
const timeSelect = document.getElementById("time");

if (dateInput && timeSelect) {

    // Obtener fecha actual local
    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    // Evitar fechas anteriores
    dateInput.min = localToday;

    dateInput.addEventListener("change", () => {

        timeSelect.innerHTML =
            '<option value="">Selecciona un horario</option>';

        if (!dateInput.value) return;

        // Horarios disponibles de ejemplo
        const horarios = [
            "09:00",
            "10:00",
            "11:00",
            "14:00",
            "15:00",
            "16:00"
        ];

        horarios.forEach(hora => {

            const option = document.createElement("option");

            option.value = hora;
            option.textContent = hora;

            timeSelect.appendChild(option);

        });

    });

}


// =====================================
// FORMULARIO DE AGENDAMIENTO
// =====================================

const bookingForm = document.getElementById("bookingForm");
const feedback = document.getElementById("bookingFeedback");

if (bookingForm) {

    bookingForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!bookingForm.reportValidity()) {
            return;
        }

        if (feedback) {

            feedback.className = "form-feedback success";

            feedback.textContent =
                "¡Solicitud recibida! El centro deberá confirmar tu cita.";

        }

        bookingForm.reset();

        if (timeSelect) {

            timeSelect.innerHTML =
                '<option value="">Selecciona primero la fecha</option>';

        }

    });

}


// =====================================
// CONTACTO POR WHATSAPP
// =====================================

const whatsappButtons = document.querySelectorAll(
    ".whatsapp-float, .btn-whatsapp"
);

whatsappButtons.forEach(button => {

    button.addEventListener("click", () => {

        console.log("El usuario desea contactar por WhatsApp.");

    });

});


// =====================================
// GOOGLE MEET
// =====================================

const meetButtons = document.querySelectorAll(".btn-meet");

meetButtons.forEach(button => {

    button.addEventListener("click", () => {

        console.log("Accediendo a Google Meet.");

    });

});


// =====================================
// AÑO AUTOMÁTICO DEL FOOTER
// =====================================

const footerYear = document.querySelector(".footer-bottom");

if (footerYear) {

    footerYear.textContent =
        `© ${new Date().getFullYear()} AMADA VIDA. Todos los derechos reservados.`;

}


