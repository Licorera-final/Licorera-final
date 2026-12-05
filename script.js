document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section");

  const serviceButtons = document.querySelectorAll(".service-btn");
  const serviceNotice = document.getElementById("serviceNotice");
  const noticeTitle = document.getElementById("noticeTitle");
  const noticeText = document.getElementById("noticeText");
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

  // Mostrar detalle dinámico al hacer clic en un servicio
  serviceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.getAttribute("data-service");
      const detail = button.getAttribute("data-detail");

      if (serviceNotice && noticeTitle && noticeText) {
        noticeTitle.textContent = title;
        noticeText.textContent = detail;
        serviceNotice.hidden = false;
      }
    });
  });

  if (closeNotice && serviceNotice) {
    closeNotice.addEventListener("click", () => {
      serviceNotice.hidden = true;
    });
  }
});
