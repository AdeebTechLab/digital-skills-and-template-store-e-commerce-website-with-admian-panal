
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // GET HTML ELEMENTS
    // =====================================

    const searchInput = document.getElementById("product-search");
    const searchButton = document.querySelector(".search-btn");

    const categoryButtons = document.querySelectorAll(".filter-btn");
    const priceButtons = document.querySelectorAll(".price-btn");

    const catalogGrid = document.querySelector(".catalog-grid");

    let selectedCategory = "all";
    let selectedPrice = "all";


    // =====================================
    // GET ADMIN PRODUCTS
    // =====================================

    const adminProducts =
        JSON.parse(localStorage.getItem("formnestProducts")) || [];


    // =====================================
    // CATEGORY NAMES
    // =====================================

    function getCategoryName(category) {

        const categories = {
            website: "Website Templates",
            ui: "UI Kits",
            ebooks: "E-Books",
            icons: "Icon Packs"
        };

        return categories[category] || category;

    }


    // =====================================
    // CATEGORY ICONS
    // =====================================

    function getCategoryIcon(category) {

        const icons = {
            website: "fa-display",
            ui: "fa-border-all",
            ebooks: "fa-book-open",
            icons: "fa-star"
        };

        return icons[category] || "fa-box";

    }


    // =====================================
    // DISPLAY ADMIN PRODUCTS
    // =====================================

    adminProducts.forEach(function (product) {

        const card = document.createElement("div");

        card.className = "catalog-card";

        card.dataset.category = product.category;

        card.dataset.price =
            product.price === "Free" ? "free" : "paid";


        // Product Image Section

        const imageContainer = document.createElement("div");

        imageContainer.className = "catalog-image";

        const image = document.createElement("img");

        image.src = product.image;

        image.alt = product.title;

        imageContainer.appendChild(image);


        // Category Label

        const categoryLabel = document.createElement("span");

        categoryLabel.className = "catalog-category";

        const categoryIcon = document.createElement("i");

        categoryIcon.className =
            "fa-solid " + getCategoryIcon(product.category);

        categoryLabel.appendChild(categoryIcon);

        categoryLabel.appendChild(
            document.createTextNode(" " + getCategoryName(product.category))
        );

        imageContainer.appendChild(categoryLabel);


        // Product Information

        const infoContainer = document.createElement("div");

        infoContainer.className = "catalog-info";

        const title = document.createElement("h3");

        title.textContent = product.title;

        const price = document.createElement("span");

        price.className =
            product.price === "Free"
                ? "catalog-price free"
                : "catalog-price paid";

        price.textContent = product.price;


        infoContainer.appendChild(title);

        infoContainer.appendChild(price);


        // Complete Product Card

        card.appendChild(imageContainer);

        card.appendChild(infoContainer);


        // Open Product Details

        card.addEventListener("click", function () {

            openProductDetails(product.id);

        });


        catalogGrid.appendChild(card);

    });


    // =====================================
    // GET ALL PRODUCT CARDS
    // =====================================

    const productCards =
        document.querySelectorAll(".catalog-card");


    // =====================================
    // NO PRODUCTS MESSAGE
    // =====================================

    const noProductsMessage = document.createElement("p");

    noProductsMessage.className = "no-products";

    noProductsMessage.textContent =
        "No products found. Try another search.";

    noProductsMessage.style.display = "none";

    catalogGrid.appendChild(noProductsMessage);


    // =====================================
    // FILTER PRODUCTS
    // =====================================

    function filterProducts() {

        const searchValue =
            searchInput.value.toLowerCase().trim();

        let visibleProducts = 0;

        productCards.forEach(function (card) {

            const title =
                card.querySelector("h3").textContent.toLowerCase();

            const category = card.dataset.category;

            const price = card.dataset.price;


            const matchesSearch =
                title.includes(searchValue);

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            const matchesPrice =
                selectedPrice === "all" ||
                price === selectedPrice;


            if (
                matchesSearch &&
                matchesCategory &&
                matchesPrice
            ) {

                card.style.display = "block";

                visibleProducts++;

            } else {

                card.style.display = "none";

            }

        });


        noProductsMessage.style.display =
            visibleProducts === 0 ? "block" : "none";

    }


    // =====================================
    // LIVE SEARCH
    // =====================================

    searchInput.addEventListener("input", filterProducts);


    // =====================================
    // SEARCH BUTTON
    // =====================================

    searchButton.addEventListener("click", filterProducts);


    // =====================================
    // CATEGORY FILTERS
    // =====================================

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            categoryButtons.forEach(function (btn) {

                btn.classList.remove("active");

            });

            this.classList.add("active");

            selectedCategory = this.dataset.category;

            filterProducts();

        });

    });


    // =====================================
    // PRICE FILTERS
    // =====================================

    priceButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            priceButtons.forEach(function (btn) {

                btn.classList.remove("active");

            });

            this.classList.add("active");

            selectedPrice = this.dataset.price;

            filterProducts();

        });

    });


});


// =====================================
// OPEN PRODUCT DETAILS
// =====================================

function openProductDetails(productId) {

    window.location.href =
        `product%20details.html?product=${encodeURIComponent(productId)}`;

}
