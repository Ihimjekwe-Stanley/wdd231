
// Mobile navigation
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

// Display the current year
const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Save feeding tip using localStorage
const saveTipButton = document.querySelector("#save-tip");
const dailyTipText = document.querySelector("#daily-tip-text");
const saveMessage = document.querySelector("#save-message");

if (saveTipButton && dailyTipText && saveMessage) {
    const savedTip = localStorage.getItem("stanwaySavedTip");

    if (savedTip) {
        saveMessage.textContent = "You have saved this feeding tip.";
    }

    saveTipButton.addEventListener("click", () => {
        localStorage.setItem(
            "stanwaySavedTip",
            dailyTipText.textContent.trim()
        );

        saveMessage.textContent = "Feeding tip saved successfully.";
    });
}
