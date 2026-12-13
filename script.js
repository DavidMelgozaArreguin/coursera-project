function sayHello(name) {
    return `Hello, ${name}!`;
}

const menuToggle = document.querySelector(".menu-toggle");
const mainMenu = document.querySelector("#main-menu");

function toggleMenu(forceOpen) {
    if (!menuToggle || !mainMenu) return;

    const isOpen = forceOpen ?? menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    mainMenu.classList.toggle("is-open", isOpen);
}

if (menuToggle && mainMenu) {
    menuToggle.addEventListener("click", () => toggleMenu());

    mainMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");
            const target = targetId?.startsWith("#") ? document.querySelector(targetId) : null;

            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }

            toggleMenu(false);
        });
    });
}

function filterProjects(category) {
    document.querySelectorAll(".project-card").forEach((card) => {
        card.hidden = category !== "all" && card.dataset.category !== category;
    });
}

const filterButtons = document.querySelectorAll(".filter-button");
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((item) => {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");
        filterProjects(button.dataset.category);
    });
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxClose = document.querySelector(".lightbox-close");

function openLightbox(image) {
    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.hidden = false;
    lightboxClose?.focus();
}

function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
}

document.querySelectorAll(".project-image").forEach((image) => {
    image.tabIndex = 0;
    image.setAttribute("role", "button");

    image.addEventListener("click", () => openLightbox(image));
    image.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openLightbox(image);
        }
    });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

function validateField(field) {
    const error = document.querySelector(`#${field.id}-error`);
    if (!error) return true;

    let message = "";
    const value = field.value.trim();

    if (!value) {
        message = `${field.labels[0]?.textContent || "This field"} is required.`;
    } else if (field.type === "email" && !field.validity.valid) {
        message = "Enter a valid email address.";
    }

    error.textContent = message;
    field.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
}

if (contactForm) {
    contactForm.querySelectorAll("input, textarea").forEach((field) => {
        field.addEventListener("input", () => {
            validateField(field);
            if (formStatus) formStatus.textContent = "";
        });
        field.addEventListener("blur", () => validateField(field));
    });

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const fields = [...contactForm.querySelectorAll("input, textarea")];
        const isValid = fields.map(validateField).every(Boolean);

        if (!isValid) {
            formStatus.textContent = "Please correct the highlighted fields.";
            fields.find((field) => field.getAttribute("aria-invalid") === "true")?.focus();
            return;
        }

        formStatus.textContent = "Thank you. Your message is ready to send.";
        contactForm.reset();
        fields.forEach((field) => field.setAttribute("aria-invalid", "false"));
    });
}
