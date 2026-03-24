document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("searchInput");
    const noResultsMsg = document.getElementById("no-results");

    if (input) {
        input.addEventListener("input", () => {
            const query = input.value.toLowerCase().trim();
            const allCards = document.querySelectorAll(".filter-card");
            let matchFound = false;

            allCards.forEach(card => {
                const title = card.getAttribute("data-title");

                if (title.includes(query)) {
                    card.style.display = ""; // Shows the card
                    matchFound = true;
                } else {
                    card.style.display = "none"; // Hides the card
                }
            });

            if (noResultsMsg) {
                noResultsMsg.style.display = matchFound ? "none" : "block";
            }
        });
    }

    // Reset view when navigating back to the page
    window.addEventListener("pageshow", () => {
        if (input) input.value = "";
        document.querySelectorAll(".filter-card").forEach(card => card.style.display = "");
        if (noResultsMsg) noResultsMsg.style.display = "none";
    });
});

let isAscending = true; // Track the state

document.getElementById('sort-price').addEventListener('click', function () {
    const container = document.getElementById('listings-container');
    const cards = Array.from(container.getElementsByClassName('filter-card'));
    const icon = this.querySelector('i');
    const btnText = isAscending ? " Price: High to Low" : " Price: Low to High";

    // 1. Sort the cards array
    cards.sort((a, b) => {
        const priceA = parseInt(a.querySelector('.fw-bold').innerText.replace(/[^\d]/g, ""));
        const priceB = parseInt(b.querySelector('.fw-bold').innerText.replace(/[^\d]/g, ""));

        // Toggle logic: if isAscending is true, sort A-B, else sort B-A
        return isAscending ? priceA - priceB : priceB - priceA;
    });

    // 2. Re-append the cards in the new order
    cards.forEach(card => container.appendChild(card));

    // 3. Update Icon and Text for the next click
    if (isAscending) {
        this.innerHTML = '<i class="fa-solid fa-arrow-up-wide-short me-2"></i> Price: Low to High';
    } else {
        this.innerHTML = '<i class="fa-solid fa-arrow-down-wide-short me-2"></i> Price: High to Low';
    }


    // 4. Flip the state
    isAscending = !isAscending;
});