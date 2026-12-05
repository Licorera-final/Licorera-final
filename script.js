// Interactividad de navegación y sección Servicios - Licorería El Roble
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section");

  const serviceCards = document.querySelectorAll(".service-card");
  const serviceButtons = document.querySelectorAll(".service-btn");
  const serviceNotice = document.getElementById("serviceNotice");
  const noticeTitle = document.getElementById("noticeTitle");
  const noticeText = document.getElementById("noticeText");
  const noticeMeta = document.getElementById("noticeMeta");
  const closeNotice = document.getElementById("closeNotice");

  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Menú responsive en móviles
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Resaltar enlace activo según la sección visible
  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        links.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  };

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();

  // Mostrar detalle dinámico y resaltar tarjeta activa al hacer clic en un servicio
  serviceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.getAttribute("data-service");
      const detail = button.getAttribute("data-detail");
      const availability = button.getAttribute("data-availability");

      serviceCards.forEach((card) => card.classList.remove("active"));
      const currentCard = button.closest(".service-card");
      if (currentCard) {
        currentCard.classList.add("active");
      }

      if (serviceNotice && noticeTitle && noticeText) {
        noticeTitle.textContent = title;
        noticeText.textContent = detail;
        if (noticeMeta) {
          noticeMeta.textContent = availability || "";
        }
        serviceNotice.hidden = false;
        serviceNotice.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });

  if (closeNotice && serviceNotice) {
    closeNotice.addEventListener("click", () => {
      serviceNotice.hidden = true;
      serviceCards.forEach((card) => card.classList.remove("active"));
    });
  }
});
