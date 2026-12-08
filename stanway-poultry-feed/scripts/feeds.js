
// Get the element where the feed ingredients will be displayed
const feedList = document.querySelector("#feed-list");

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

// Get feed ingredients from the JSON file
async function getFeeds() {
    try {
        const response = await fetch("data/feeds.json");

        if (!response.ok) {
            throw new Error("Could not load the feed ingredients.");
        }

        const feeds = await response.json();

        displayFeeds(feeds);
    } catch (error) {
        feedList.innerHTML = "<p>Sorry, the feed ingredients could not be loaded. Please try again later.</p>";
        console.error("Error loading feed data:", error);
    }
}

// Display the feed ingredients on the page
function displayFeeds(feeds) {
    feedList.innerHTML = "";

    feeds.forEach((feed) => {
        const feedCard = document.createElement("article");
        feedCard.classList.add("feed-card");

        feedCard.innerHTML = `
            <h3>${feed.name}</h3>
            <p><strong>Category:</strong> ${feed.category}</p>
            <p><strong>Purpose:</strong> ${feed.purpose}</p>
            <p>${feed.description}</p>
        `;

        feedList.appendChild(feedCard);
    });
}

// Start loading the feed ingredients
if (feedList) {
    getFeeds();
}
