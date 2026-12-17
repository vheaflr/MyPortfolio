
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

    if (mapElement && typeof L !== "undefined") {

        // INITIALIZE MAP
        const map = L.map("map");

        // OPENSTREETMAP
        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }
        ).addTo(map);

        // 10 LOCATIONS
        
const places = [
    {
        name: "My Home",
        lat: 8.4063,
        lng: 124.8559,
        note: "My personal place of residence, where I spend time with my family and enjoy the comfort of home."
    },
    {
        name: "Northern Bukidnon State College",
        lat: 8.36071,
        lng: 124.86942,
        note: "My college where I continue my education, develop my programming skills, and gain knowledge in Information Technology."
    },
    {
        name: "Jollibee",
        lat: 8.3676,
        lng: 124.8652,
        note: "A popular Filipino fast-food restaurant where people can enjoy affordable meals, snacks, and quality time with friends and family."
    },
    {
        name: "Immaculate Conception Church",
        lat: 8.3690,
        lng: 124.8650,
        note: "A place of worship where members of the community gather for prayer, reflection, and religious celebrations."
    },
    {
        name: "Manolo Fortich Police Station",
        lat: 8.36954,
        lng: 124.86806,
        note: "A public safety facility responsible for maintaining peace and order, enforcing the law, and protecting the local community."
    },
    {
        name: "Manolo Fortich Fire Station",
        lat: 8.36935,
        lng: 124.86795,
        note: "A public emergency response facility that provides fire protection, rescue operations, and assistance during emergencies."
    },
    {
        name: "Manolo Fortich Public Market",
        lat: 8.3660,
        lng: 124.8620,
        note: "A local marketplace where residents and visitors can purchase fresh produce, groceries, household essentials, and other daily necessities."
    },
    {
        name: "Manolo Fortich Municipal Gymnasium",
        lat: 8.3680,
        lng: 124.8660,
        note: "A community venue for sports activities, physical fitness, school events, and various public gatherings."
    },
    {
        name: "Manolo Fortich Public Cemetery",
        lat: 8.3710,
        lng: 124.8680,
        note: "A memorial resting place where families remember, honor, and pay their respects to their departed loved ones."
    },
    {
        name: "Manolo Fortich Municipal Hall",
        lat: 8.3718,
        lng: 124.8564,
        note: "The center of local government operations where residents can access public services, administrative assistance, and municipal information."
    }
];

        // CREATE MARKERS
        const markerBounds = [];

        places.forEach(function(place, index) {

            const marker = L.marker([
                place.lat,
                place.lng
            ]).addTo(map);

            marker.bindPopup(`
                <div class="map-popup">
                    <strong>${index + 1}. ${place.name}</strong>
                    <p>${place.note}</p>
                </div>
            `);

            markerBounds.push([
                place.lat,
                place.lng
            ]);

        });

        // SHOW ALL 10 MARKERS
        map.fitBounds(markerBounds, {
            padding: [30, 30],
            maxZoom: 16
        });

        // FIX MAP DISPLAY SIZE
        setTimeout(function() {
            map.invalidateSize();
        }, 200);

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
