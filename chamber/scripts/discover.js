
import places from "../data/discover.mjs";

// Get the section where the cards will be displayed
const discoverGrid = document.querySelector("#discover-grid");

// Go through each place and create a card for it
places.forEach((place) => {
    const card = document.createElement("article");
    card.classList.add("place-card");

    card.innerHTML = `
        <h2>${place.name}</h2>

        <figure>
            <img
                src="images/${place.image}"
                alt="${place.name}"
                loading="lazy"
                width="300"
                height="200"
            >
        </figure>

        <address>${place.address}</address>

        <p>${place.description}</p>

        <button class="learn-more" type="button">
            Learn More
        </button>
    `;

    // Open the place's website when the button is clicked
    const learnButton = card.querySelector(".learn-more");

    learnButton.addEventListener("click", () => {
        window.open(place.link, "_blank", "noopener,noreferrer");
    });

    // Add the card to the page
    discoverGrid.appendChild(card);
});


// Check when the visitor last visited the page
const visitMessage = document.querySelector("#visit-message");

const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

if (lastVisit === null) {
    // Message for someone visiting for the first time
    visitMessage.textContent =
        "Welcome! Let us know if you have any questions.";
} else {
    // Find the time between the last visit and this visit
    const timeDifference = currentVisit - Number(lastVisit);

    const oneDay = 1000 * 60 * 60 * 24;
    const daysBetween = Math.floor(timeDifference / oneDay);

    if (timeDifference < oneDay) {
        visitMessage.textContent = "Back so soon! Awesome!";
    } else {
        // Use day for one day and days for more than one
        const dayWord = daysBetween === 1 ? "day" : "days";

        visitMessage.textContent =
            `You last visited ${daysBetween} ${dayWord} ago.`;
    }
}

// Save today's visit time for the next visit
localStorage.setItem("lastVisit", currentVisit);
