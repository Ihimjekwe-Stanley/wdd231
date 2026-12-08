// Get the current year for the footer
const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Handle the mobile navigation
const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector("#main-nav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", () => {
        mainNav.classList.toggle("open");

        const isOpen = mainNav.classList.contains("open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });
}

// Handle the feeding tips modal
const feedingModal = document.querySelector("#feeding-modal");
const openModalButton = document.querySelector("#open-modal");
const closeModalButton = document.querySelector("#close-modal");

if (feedingModal && openModalButton && closeModalButton) {
    openModalButton.addEventListener("click", () => {
        feedingModal.showModal();
    });

    closeModalButton.addEventListener("click", () => {
        feedingModal.close();
    });
}