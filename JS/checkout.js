
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // GET CART DATA
    // =================================

    const cart = JSON.parse(localStorage.getItem("formnestCart")) || [];

    const appliedCoupon =
        localStorage.getItem("formnestCoupon") || "";

    const checkoutItems =
        document.getElementById("checkout-items");

    const checkoutTotal =
        document.getElementById("checkout-total");


    // =================================
    // GET PRODUCT PRICE
    // =================================

    function getPrice(price) {

        if (price === "Free") return 0;

        return parseFloat(String(price).replace("$", "")) || 0;

    }


    // =================================
    // DISPLAY CART PRODUCTS
    // =================================

    let subtotal = 0;

    checkoutItems.innerHTML = "";

    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p class="checkout-empty">
                Your cart is empty.
                <a href="products.html">Explore Products</a>
            </p>
        `;

    } else {

        cart.forEach(function (product) {

            const price = getPrice(product.price);

            const productTotal = price * product.quantity;

            subtotal += productTotal;

            const item = document.createElement("div");

            item.className = "checkout-product";

            const info = document.createElement("div");

            info.className = "checkout-product-info";

            const title = document.createElement("h4");

            title.textContent = product.title;

            const quantity = document.createElement("span");

            quantity.textContent =
                "Quantity: " + product.quantity;

            info.appendChild(title);

            info.appendChild(quantity);

            const productPrice = document.createElement("span");

            productPrice.className = "checkout-product-price";

            productPrice.textContent =
                product.price === "Free"
                    ? "Free"
                    : "$" + productTotal.toFixed(2);

            item.appendChild(info);

            item.appendChild(productPrice);

            checkoutItems.appendChild(item);

        });

    }


    // =================================
    // COUPON DISCOUNT
    // =================================

    const couponOffers = {
        "FORMNEST10": 10,
        "WELCOME15": 15,
        "SAVE20": 20
    };

    let discount = 0;

    if (couponOffers[appliedCoupon]) {

        discount =
            subtotal * couponOffers[appliedCoupon] / 100;

    }

    const total = subtotal - discount;

    checkoutTotal.textContent = "$" + total.toFixed(2);


    // =================================
    // CHECKOUT FORM ELEMENTS
    // =================================

    const checkoutForm =
        document.getElementById("checkout-form");

    const nameInput =
        document.getElementById("customer-name");

    const emailInput =
        document.getElementById("customer-email");

    const nameError =
        document.getElementById("name-error");

    const emailError =
        document.getElementById("email-error");

    const paymentError =
        document.getElementById("payment-error");


    // =================================
    // CHECKOUT FORM VALIDATION
    // =================================

    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        nameError.textContent = "";

        emailError.textContent = "";

        paymentError.textContent = "";

        let isValid = true;

        const name = nameInput.value.trim();

        const email = emailInput.value.trim();

        const selectedPayment = document.querySelector(
            'input[name="payment"]:checked'
        );


        // NAME VALIDATION

        if (name.length < 3) {

            nameError.textContent =
                "Please enter a valid name (at least 3 characters).";

            isValid = false;

        }


        // EMAIL VALIDATION

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            emailError.textContent =
                "Please enter a valid email address.";

            isValid = false;

        }


        // PAYMENT VALIDATION

        if (!selectedPayment) {

            paymentError.textContent =
                "Please select a payment method.";

            isValid = false;

        }


        // EMPTY CART VALIDATION

        if (cart.length === 0) {

            alert("Your cart is empty. Please add a product first.");

            isValid = false;

        }


        // =================================
        // SAVE ORDER
        // =================================

        if (isValid) {

            const confirmation =
                document.getElementById("order-confirmation");

            const purchasedProducts =
                document.getElementById("purchased-products");

            const checkoutLayout =
                document.querySelector(".checkout-layout");

            const checkoutHeading =
                document.querySelector(".checkout-heading");


            // CHECK HTML ELEMENTS

            if (
                !confirmation ||
                !purchasedProducts ||
                !checkoutLayout ||
                !checkoutHeading
            ) {

                alert("Order confirmation section is missing from HTML.");

                return;

            }


            // CREATE ORDER OBJECT

            const order = {

                orderId: "FN-" + Date.now(),

                customerName: name,

                customerEmail: email,

                paymentMethod: selectedPayment.value,

                products: cart.map(function (product) {

                    return {
                        id: product.id,
                        title: product.title,
                        category: product.category,
                        price: product.price,
                        quantity: product.quantity,
                        image: product.image
                    };

                }),

                subtotal: subtotal.toFixed(2),

                coupon: appliedCoupon,

                discount: discount.toFixed(2),

                total: total.toFixed(2),

                date: new Date().toLocaleString()

            };


            // GET PREVIOUS ORDERS

            let orders =
                JSON.parse(localStorage.getItem("formnestOrders")) || [];


            // ADD NEW ORDER

            orders.push(order);


            // SAVE ORDERS

            localStorage.setItem(
                "formnestOrders",
                JSON.stringify(orders)
            );


            // =================================
            // DISPLAY PURCHASED PRODUCTS
            // =================================

            purchasedProducts.innerHTML = "";

            cart.forEach(function (product) {

                const productCard =
                    document.createElement("div");

                productCard.className = "purchased-product";

                const productTitle =
                    document.createElement("h4");

                productTitle.textContent = product.title;

                const productQuantity =
                    document.createElement("p");

                productQuantity.textContent =
                    "Quantity: " + product.quantity;

                productCard.appendChild(productTitle);

                productCard.appendChild(productQuantity);

                purchasedProducts.appendChild(productCard);

            });


            // =================================
            // SHOW CONFIRMATION
            // =================================

            checkoutLayout.style.display = "none";

            checkoutHeading.style.display = "none";

            confirmation.hidden = false;

            confirmation.style.display = "block";


            // =================================
            // CLEAR CART AND COUPON
            // =================================

            localStorage.removeItem("formnestCart");

            localStorage.removeItem("formnestCoupon");


            // SCROLL TO CONFIRMATION

            window.scrollTo({

                top: confirmation.offsetTop - 50,

                behavior: "smooth"

            });

        }

    });

});
