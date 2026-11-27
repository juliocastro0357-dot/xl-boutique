document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  const form = document.getElementById("consulta-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombre").value.trim();
      const modalidad = document.getElementById("modalidad").value;
      const prenda = document.getElementById("prenda").value.trim();

      const msg = [
        "Hola, me gustaría consultar disponibilidad en *XL Boutique* (Villa del Roble, Mexicali).",
        `• *Nombre:* ${nombre}`,
        `• *Modalidad:* ${modalidad}`,
        prenda ? `• *Prenda / talla / detalle:* ${prenda}` : ""
      ].filter(Boolean).join("\n");

      window.open(`https://wa.me/526861074834?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  }
});
