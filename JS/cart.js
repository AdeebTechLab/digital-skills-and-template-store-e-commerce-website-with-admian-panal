
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // GET CART DATA
    // =================================

    let cart = JSON.parse(localStorage.getItem("formnestCart")) || [];

    let appliedCoupon = localStorage.getItem("formnestCoupon") || "";

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const summaryCount = document.getElementById("summary-count");
    const cartSubtotal = document.getElementById("cart-subtotal");
    const cartDiscount = document.getElementById("cart-discount");
    const cartTotal = document.getElementById("cart-total");

    const couponInput = document.getElementById("coupon-code");
    const applyCouponBtn = document.getElementById("apply-coupon");
    const couponMessage = document.getElementById("coupon-message");


    // =================================
    // FORMAT PRICE
    // =================================

    function getPrice(price) {
        if (price === "Free") return 0;
        return parseFloat(String(price).replace("$", "")) || 0;
    }


    // =================================
    // DISPLAY CART
    // =================================

    function displayCart() {

        cartItems.innerHTML = "";

        let totalItems = 0;
        let subtotal = 0;

        cart.forEach(function (product, index) {

            totalItems += product.quantity;
            subtotal += getPrice(product.price) * product.quantity;

            const cartCard = document.createElement("div");
            cartCard.className = "cart-product";

            cartCard.innerHTML = `
                <div class="cart-product-image">
                    <img src="${product.image}" alt="${product.title}">
                </div>

                <div class="cart-product-info">
                    <span>${product.category}</span>
                    <h3>${product.title}</h3>
                    <p>${product.price}</p>

                    <div class="cart-product-actions">

                        <div class="quantity-control">
                            <button class="quantity-minus" data-index="${index}">−</button>
                            <span>${product.quantity}</span>
                            <button class="quantity-plus" data-index="${index}">+</button>
                        </div>

                        <button class="remove-cart-btn" data-index="${index}">
                            <i class="fa-solid fa-trash"></i>
                            Remove
                        </button>

                        <button class="save-later-btn" data-index="${index}">
    <i class="fa-regular fa-heart"></i>
    Save for Later
</button>

                    </div>
                </div>
            `;

            cartItems.appendChild(cartCard);

        });


        // EMPTY CART MESSAGE

        if (cart.length === 0) {

            cartItems.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">
                        <i class="fa-solid fa-bag-shopping"></i>
                    </div>

                    <h3>Your Cart is Empty</h3>

                    <p>
                        You haven't added any products yet.
                        Explore our collection and find something useful.
                    </p>

                    <a href="products.html" class="empty-cart-btn">
                        Explore Products
                    </a>
                </div>
            `;

            appliedCoupon = "";
            localStorage.removeItem("formnestCoupon");

            if (couponInput) couponInput.value = "";
            if (couponMessage) couponMessage.textContent = "";
        }


        // =================================
        // CALCULATE DISCOUNT
        // =================================

     let discount = 0;

const couponOffers = {
    "FORMNEST10": 10,
    "WELCOME15": 15,
    "SAVE20": 20
};

if (couponOffers[appliedCoupon]) {
    discount = subtotal * couponOffers[appliedCoupon] / 100;
}

let total = subtotal - discount;;


        // =================================
        // UPDATE SUMMARY
        // =================================

        cartCount.textContent = totalItems + (totalItems === 1 ? " Item" : " Items");

        summaryCount.textContent = totalItems;

        cartSubtotal.textContent = "$" + subtotal.toFixed(2);

        cartDiscount.textContent = "$" + discount.toFixed(2);

        cartTotal.textContent = "$" + total.toFixed(2);

        localStorage.setItem("formnestCart", JSON.stringify(cart));

    }


    // =================================
    // APPLY COUPON
    // =================================

    if (applyCouponBtn) {

        applyCouponBtn.addEventListener("click", function () {

            const enteredCode = couponInput.value.trim().toUpperCase();

            if (cart.length === 0) {
                couponMessage.textContent = "Add a product to your cart first.";
                return;
            }

            const couponOffers = {
    "FORMNEST10": 10,
    "WELCOME15": 15,
    "SAVE20": 20
};

if (couponOffers[enteredCode]) {

                appliedCoupon = "FORMNEST10";

                localStorage.setItem("formnestCoupon", appliedCoupon);

                couponMessage.textContent = "Coupon applied! 10% discount added.";
                couponMessage.textContent =
    "Coupon applied! " + couponOffers[enteredCode] + "% discount added.";

                displayCart();

            } else {

                appliedCoupon = "";

                localStorage.removeItem("formnestCoupon");

                couponMessage.textContent = "Invalid coupon code.";

                displayCart();

            }

        });

    }


    // =================================
    // CART BUTTON ACTIONS
    // =================================

    cartItems.addEventListener("click", function (event) {

        const plusBtn = event.target.closest(".quantity-plus");
        const minusBtn = event.target.closest(".quantity-minus");
        const removeBtn = event.target.closest(".remove-cart-btn");
const saveLaterBtn = event.target.closest(".save-later-btn");

        if (plusBtn) {

            const index = Number(plusBtn.dataset.index);
            cart[index].quantity++;

            displayCart();

        }


        if (minusBtn) {

            const index = Number(minusBtn.dataset.index);

            if (cart[index].quantity > 1) {
                cart[index].quantity--;
            } else {
                cart.splice(index, 1);
            }

            displayCart();

        }


        if (removeBtn) {

            const index = Number(removeBtn.dataset.index);
            cart.splice(index, 1);

            displayCart();

        }

        if (saveLaterBtn) {

    const index = Number(saveLaterBtn.dataset.index);

    let wishlist = JSON.parse(
        localStorage.getItem("formnestWishlist")
    ) || [];

    const product = cart[index];

    const alreadyExists = wishlist.some(function (item) {
        return item.id === product.id;
    });

    if (!alreadyExists) {
        wishlist.push({
            id: product.id,
            title: product.title,
            category: product.category,
            price: product.price,
            image: product.image
        });
    }

    localStorage.setItem("formnestWishlist", JSON.stringify(wishlist));

    cart.splice(index, 1);

    displayCart();

    window.dispatchEvent(new Event("formnestWishlistUpdated"));

}

    });


    // INITIAL DISPLAY

    displayCart();

    // UPDATE CART WHEN WISHLIST CHANGES

window.addEventListener("formnestCartUpdated", function () {

    cart = JSON.parse(
        localStorage.getItem("formnestCart")
    ) || [];

    displayCart();

});

});
