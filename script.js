const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const contactForm = document.querySelector("#solicitud");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const message = [
    "Hola, quiero realizar una solicitud a IPS Guadalupe S.A.S.",
    `Nombre / empresa: ${formData.get("nombre")}`,
    `Teléfono: ${formData.get("telefono")}`,
    `Tipo de solicitud: ${formData.get("tipo")}`,
    `Servicio de interés: ${formData.get("servicio")}`,
    `Mensaje: ${formData.get("mensaje") || "No agregó un mensaje adicional."}`,
  ].join("\n");

  window.open(`https://wa.me/573102577557?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});
