const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const reveals = document.querySelectorAll(".reveal");
const cursorGlow = document.querySelector(".cursor-glow");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 16);
}

function closeMenu() {
  menuButton.classList.remove("active");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menu");
  nav.classList.remove("open");
  document.body.classList.remove("menu-open");
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";

  menuButton.classList.toggle("active", !isOpen);
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  nav.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));

const contactAction = document.querySelector("[data-contact-action]");

if (contactAction) {
  contactAction.addEventListener("click", (event) => {
    if (window.matchMedia("(max-width: 560px)").matches) {
      event.preventDefault();
      const contactDetails = document.querySelector("#mobile-contato details");
      contactDetails.open = true;
      document.querySelector("#mobile-contato").scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener(
    "pointermove",
    (event) => {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    },
    { passive: true },
  );
} else {
  cursorGlow.remove();
}

const solutionTabs = document.querySelectorAll(".solution-tab");
const solutionPanels = document.querySelectorAll(".solution-panel");

solutionTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;

    solutionTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });

    solutionPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.panel === target);
    });
  });
});

const catalogCategories = document.querySelectorAll(".catalog-category");
const catalogGroups = document.querySelectorAll(".catalog-group");

catalogCategories.forEach((category) => {
  category.addEventListener("click", () => {
    const target = category.dataset.catalog;

    catalogCategories.forEach((item) => {
      const active = item === category;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });

    catalogGroups.forEach((group) => {
      group.classList.toggle("active", group.dataset.catalogPanel === target);
    });
  });
});

catalogGroups.forEach((group) => {
  const optionTabs = group.querySelectorAll(".catalog-option");
  const optionPanels = group.querySelectorAll(".catalog-panel");

  optionTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.option;

      optionTabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });

      optionPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.optionPanel === target);
      });
    });
  });
});

const projectFilters = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-card");

projectFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;

    projectFilters.forEach((item) => item.classList.toggle("active", item === filter));
    projectCards.forEach((card) => {
      card.classList.toggle(
        "hidden",
        category !== "todos" && card.dataset.category !== category,
      );
    });
  });
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  reveals.forEach((element) => revealObserver.observe(element));
} else {
  reveals.forEach((element) => element.classList.add("visible"));
}

const sections = [...document.querySelectorAll("main section[id]")];

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`,
          );
        });
      });
    },
    { rootMargin: "-30% 0px -60%", threshold: 0 },
  );

  sections.forEach((section) => navObserver.observe(section));
}
