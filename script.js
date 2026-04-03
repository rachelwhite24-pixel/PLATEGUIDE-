function showMessage() {
    const messageBox = document.getElementById("message-box");

    if (messageBox) {
        messageBox.innerHTML =
            "PlateGuide helps users choose what to order faster by highlighting top-rated dishes, letting people filter menus, and making reviews more useful at dish level.";
    }
}

function scrollToRestaurants() {
    const section = document.getElementById("restaurants");
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}

function filterRestaurants() {
    const input = document.getElementById("restaurant-search");
    const grid = document.getElementById("restaurant-grid");

    if (!input || !grid) return;

    const searchValue = input.value.toLowerCase();
    const cards = grid.querySelectorAll(".restaurant-card");

    cards.forEach(function(card) {
        const text = card.textContent.toLowerCase();

        if (text.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

function filterMenu(category, button) {
    const items = document.querySelectorAll(".menu-item");
    const filterButtons = document.querySelectorAll(".filters button");

    filterButtons.forEach(function(btn) {
        btn.classList.remove("active-filter");
    });

    if (button) {
        button.classList.add("active-filter");
    }

    items.forEach(function(item) {
        const itemCategory = item.dataset.category;

        if (category === "all" || itemCategory === category) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

function highlightTopDish() {
    const items = document.querySelectorAll(".menu-item");
    let highest = 0;
    let topItem = null;

    items.forEach(function(item) {
        item.classList.remove("top-dish");

        const rating = parseFloat(item.dataset.rating);
        if (rating > highest) {
            highest = rating;
            topItem = item;
        }
    });

    if (topItem) {
        topItem.classList.add("top-dish");
        topItem.scrollIntoView({ behavior: "smooth", block: "center" });
    }
}

function viewMenu(page) {
    window.location.href = page + ".html";
}

function submitReview() {
    const username = document.getElementById("username").value.trim();
    const dish = document.getElementById("dish").value;
    const rating = document.getElementById("rating").value;
    const comment = document.getElementById("comment").value.trim();
    const output = document.getElementById("review-output");

    if (!username || !comment) {
        alert("Please enter your name and comment.");
        return;
    }

    if (output.innerHTML.includes("No review submitted yet.")) {
        output.innerHTML = "";
    }

    const reviewHTML =
        "<div class='review-card'>" +
        "<h4>" + dish + "</h4>" +
        "<div class='review-meta'><span>⭐ " + rating + "/5</span><span>Dish review</span></div>" +
        "<p class='review-comment'>" + comment + "</p>" +
        "<p class='review-name'>— " + username + "</p>" +
        "</div>";

    output.innerHTML = reviewHTML + output.innerHTML;

    document.getElementById("username").value = "";
    document.getElementById("comment").value = "";
    document.getElementById("rating").value = "5";
}

function loadDish() {
    const output = document.getElementById("api-output");

    output.innerHTML = "<p>Loading a dish inspiration...</p>";

    fetch("https://www.themealdb.com/api/json/v1/1/random.php")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Could not load dish data.");
            }
            return response.json();
        })
        .then(function(data) {
            const meal = data.meals[0];

            output.innerHTML =
                "<h4>" + meal.strMeal + "</h4>" +
                "<p><strong>Category:</strong> " + meal.strCategory + "</p>" +
                "<p><strong>Area:</strong> " + meal.strArea + "</p>" +
                "<img src='" + meal.strMealThumb + "' alt='" + meal.strMeal + "'>";
        })
        .catch(function() {
            output.innerHTML =
                "<p>Sorry, something went wrong while loading a dish. Please try again.</p>";
        });
}

function submitContact() {
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const topic = document.getElementById("contact-topic").value;
    const message = document.getElementById("contact-message").value.trim();
    const output = document.getElementById("contact-output");

    if (!name || !email || !message) {
        output.innerHTML = "<p>Please complete all contact form fields.</p>";
        return;
    }

    output.innerHTML =
        "<div class='review-card'>" +
        "<h4>Message Sent</h4>" +
        "<div class='review-meta'><span>" + topic + "</span><span>" + email + "</span></div>" +
        "<p class='review-comment'>" + message + "</p>" +
        "<p class='review-name'>— " + name + "</p>" +
        "</div>";

    document.getElementById("contact-name").value = "";
    document.getElementById("contact-email").value = "";
    document.getElementById("contact-topic").value = "Feedback";
    document.getElementById("contact-message").value = "";
}

function openImage(img) {
    const popup = document.getElementById("image-popup");
    const popupImg = document.getElementById("popup-img");

    if (popup && popupImg) {
        popupImg.src = img.src;
        popup.classList.add("active");
    }
}

function closeImage() {
    const popup = document.getElementById("image-popup");
    if (popup) {
        popup.classList.remove("active");
    }
}