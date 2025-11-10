// === MENÚ RESPONSIVE ===
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("nav ul");

  // Creamos el botón de menú (hamburguesa)
  const menuBtn = document.createElement("div");
  menuBtn.classList.add("menu-btn");
  menuBtn.innerHTML = "&#9776;"; // icono ☰
  document.querySelector("header .container").prepend(menuBtn);

  // Evento para mostrar u ocultar el menú
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
  });

  // Cerrar el menú al hacer clic en un enlace
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
    });
  });
});

// === SCROLL SUAVE ENTRE SECCIONES ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute("href"));
    if (destino) {
      window.scrollTo({
        top: destino.offsetTop - 60, // resta el alto del header
        behavior: "smooth"
      });
    }
  });
});

// === FORMULARIO DE CONTACTO ===
const form = document.getElementById("form-contacto");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Captura los valores del formulario
    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const mensaje = form.mensaje.value.trim();

    if (nombre && email && mensaje) {
      alert(`¡Gracias ${nombre}! Hemos recibido tu mensaje.`);
      form.reset(); // limpia los campos
    } else {
      alert("Por favor, completa todos los campos antes de enviar.");
    }
  });
}
