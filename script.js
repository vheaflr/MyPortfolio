
// =====================================
// PERSONAL PORTFOLIO JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // Automatically display the current year.
    document.querySelectorAll("[data-year]").forEach(function (item) {
        item.textContent = new Date().getFullYear();
    });


    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav-links");

    if (menuButton && nav) {

        menuButton.addEventListener("click", function () {

            const isOpen = nav.classList.toggle("open");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

    }


    // =====================================
    // PORTFOLIO FILTER
    // =====================================

    const filterButtons = document.querySelectorAll("[data-filter]");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            // Remove the selected style from all buttons.
            filterButtons.forEach(function (item) {
                item.classList.remove("selected");
            });

            // Highlight the selected button.
            button.classList.add("selected");

            // Show only the selected category.
            projectCards.forEach(function (card) {

                const shouldShow =
                    selectedCategory === "all" ||
                    card.dataset.category === selectedCategory;

                card.style.display = shouldShow ? "block" : "none";

            });

        });

    });


    // =====================================
    // LEAFLET INTERACTIVE MAP
    // =====================================

    const mapElement = document.getElementById("map");

    // Only run this part on the Contact page.
    if (mapElement && typeof L !== "undefined") {

        // Starting location: Manolo Fortich, Bukidnon.
        const map = L.map("map").setView(
            [8.3650, 124.8680],
            15
        );

        // Load the OpenStreetMap map tiles.
        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }
        ).addTo(map);


        // List of 10 sample locations.
        // Verify and adjust these coordinates before submission.
        const places = [

            {
                name: "Home (Private Placeholder)",
                lat: 8.3630,
                lng: 124.8640,
                note: "Move this marker to your approximate home area privately."
            },

            {
                name: "Northern Bukidnon State College",
                lat: 8.36071,
                lng: 124.86942,
                note: "NBSC - Kihare, Tankulan, Manolo Fortich."
            },

            {
                name: "Jollibee - Manolo Fortich Area",
                lat: 8.3690,
                lng: 124.8670,
                note: "Verify the exact branch location."
            },

            {
                name: "Immaculate Conception Church",
                lat: 8.3690,
                lng: 124.8650,
                note: "Verify the exact church marker."
            },

            {
                name: "Manolo Fortich Police Station",
                lat: 8.36954,
                lng: 124.86806,
                note: "Police station."
            },

            {
                name: "Manolo Fortich Fire Station",
                lat: 8.36935,
                lng: 124.86795,
                note: "Fire station."
            },

            {
                name: "Manolo Fortich Public Market",
                lat: 8.3660,
                lng: 124.8620,
                note: "Public market - approximate marker."
            },

            {
                name: "Manolo Fortich Gymnasium",
                lat: 8.3680,
                lng: 124.8660,
                note: "Gymnasium - approximate marker."
            },

            {
                name: "Manolo Fortich Public Cemetery",
                lat: 8.3710,
                lng: 124.8680,
                note: "Public cemetery - approximate marker."
            },

            {
                name: "Municipal Hall",
                lat: 8.3670,
                lng: 124.8640,
                note: "Municipal Hall - approximate marker."
            }

        ];


        // Add all 10 markers to the map.
        places.forEach(function (place, index) {

            L.marker([place.lat, place.lng])
                .addTo(map)
                .bindPopup(
                    "<strong>" +
                    (index + 1) + ". " +
                    place.name +
                    "</strong><br>" +
                    place.note
                );

        });

    } else if (mapElement) {

        mapElement.innerHTML =
            "Map could not load. Please check your internet connection.";

    }
    // DISPLAY LANGUAGE CONTRIBUTION IN EACH ACTIVITY CARD

document.querySelectorAll(".activity-languages").forEach(container => {

    const languages = [
        {
            name: "JavaScript",
            value: Number(container.dataset.js),
            color: "activity-js"
        },
        {
            name: "CSS",
            value: Number(container.dataset.css),
            color: "activity-css"
        },
        {
            name: "HTML",
            value: Number(container.dataset.html),
            color: "activity-html"
        }
    ];

    const usedLanguages = languages.filter(language => language.value > 0);

    container.innerHTML = `
        <div class="activity-language-bar">
            ${usedLanguages.map(language => `
                <div
                    class="activity-language-part ${language.color}"
                    style="width: ${language.value}%"
                    title="${language.name}: ${language.value}%">
                </div>
            `).join("")}
        </div>

        <div class="activity-language-legend">
            ${usedLanguages.map(language => `
                <span>
                    <i class="activity-language-dot ${language.color}"></i>
                    ${language.name} ${language.value}%
                </span>
            `).join("")}
        </div>
    `;
});
    
});
