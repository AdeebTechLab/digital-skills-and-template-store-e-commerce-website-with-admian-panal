document.addEventListener("DOMContentLoaded", function () {

    let wishlist = JSON.parse(localStorage.getItem("formnestWishlist")) || [];

    const wishlistGrid = document.getElementById("wishlist-grid");
    const wishlistCount = document.getElementById("wishlist-count");

    function displayWishlist() {

        wishlistGrid.innerHTML = "";
        wishlistCount.textContent = wishlist.length +
    (wishlist.length === 1 ? " Saved Item" : " Saved Items");

        if (wishlist.length === 0) {

            wishlistGrid.innerHTML = `
                <div class="empty-wishlist">
                    <div class="empty-wishlist-icon">
                        <i class="fa-regular fa-heart"></i>
                    </div>

                    <h3>Your Wishlist is Empty</h3>

                    <p>
                        You haven't saved any products yet.
                        Explore our collection and save your favorites.
                    </p>

                    <a href="products.html" class="wishlist-explore-btn">
                        Explore Products
                    </a>
                </div>
            `;

            return;
        }

        wishlist.forEach(function (product, index) {

            const wishlistCard = document.createElement("div");

            wishlistCard.className = "wishlist-product";

            wishlistCard.innerHTML = `
                <div class="wishlist-product-image">
                    <img src="${product.image}" alt="${product.title}">
                </div>

                <div class="wishlist-product-info">

                    <span>${product.category}</span>

                    <h3>${product.title}</h3>

                    <p>${product.price}</p>
<button class="move-to-cart-btn" data-index="${index}">
    <i class="fa-solid fa-cart-shopping"></i>
    Move to Cart
</button>
                    <button
                        class="remove-wishlist-btn"
                        data-index="${index}">
                        <i class="fa-solid fa-trash"></i>
                        Remove
                    </button>

                </div>
            `;

            wishlistGrid.appendChild(wishlistCard);

        });

        localStorage.setItem(
            "formnestWishlist",
            JSON.stringify(wishlist)
        );
    }

    wishlistGrid.addEventListener("click", function (event) {

        const removeBtn = event.target.closest(".remove-wishlist-btn");
        const moveToCartBtn = event.target.closest(".move-to-cart-btn");

        if (removeBtn) {

            const index = Number(removeBtn.dataset.index);

            wishlist.splice(index, 1);

            localStorage.setItem(
                "formnestWishlist",
                JSON.stringify(wishlist)
            );

            displayWishlist();
        }

        if (moveToCartBtn) {

    const index = Number(moveToCartBtn.dataset.index);

    let cart = JSON.parse(localStorage.getItem("formnestCart")) || [];

    const product = wishlist[index];

    const existingProduct = cart.find(function (item) {
        return item.id === product.id;
    });

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            category: product.category,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    localStorage.setItem("formnestCart", JSON.stringify(cart));

    wishlist.splice(index, 1);

    localStorage.setItem("formnestWishlist", JSON.stringify(wishlist));

    displayWishlist();

    window.dispatchEvent(new Event("formnestCartUpdated"));

}

    });

    displayWishlist();

});

// UPDATE WISHLIST WHEN CART CHANGES

window.addEventListener("formnestWishlistUpdated", function () {

    wishlist = JSON.parse(
        localStorage.getItem("formnestWishlist")
    ) || [];

    displayWishlist();

});