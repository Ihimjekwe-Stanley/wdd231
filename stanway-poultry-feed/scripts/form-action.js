
// Display the current year in the footer
const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Handle the mobile navigation menu
const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector("#main-nav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", function () {
        mainNav.classList.toggle("open");

        // Check if the menu is open or closed
        const menuIsOpen = mainNav.classList.contains("open");

        menuButton.setAttribute("aria-expanded", menuIsOpen);
        menuButton.setAttribute(
            "aria-label",
            menuIsOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });
}

// Get the information submitted through the form
const params = new URLSearchParams(window.location.search);

const name = params.get("name");
const email = params.get("email");
const topic = params.get("topic");

// Find the section where the submitted information will appear
const submissionDetails = document.querySelector("#submission-details");

if (submissionDetails) {
    if (name && email && topic) {

        // Display the submitted information
        submissionDetails.innerHTML = `
            <p><strong>Name:</strong> ${escapeHTML(name)}</p>
            <p><strong>Email:</strong> ${escapeHTML(email)}</p>
            <p><strong>Topic:</strong> ${escapeHTML(topic)}</p>
        `;

    } else {
        submissionDetails.textContent =
            "No complete feedback submission was found. Please return to the Feeding Tips page and complete the form.";
    }
}

// Make sure user input is displayed as text, not HTML
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function (character) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return characters[character];
    });
}
