
(function () {
    // =====================================
    // DEFAULT PRODUCTS
    // =====================================

    const defaultProducts = [
        { id: "website", title: "Modern Business Template", category: "website", price: "$12.99", image: "../images/product-website.png" },
        { id: "dashboard", title: "Dashboard UI Kit", category: "ui", price: "Free", image: "../images/product-dashboard.png" },
        { id: "growth", title: "Business Growth Guide", category: "ebooks", price: "$9.99", image: "../images/product-growth.png" },
        { id: "icons", title: "Premium Icon Pack", category: "icons", price: "Free", image: "../images/product-icon-pack.png" },
        { id: "proposal", title: "Business Proposal Template", category: "website", price: "$14.99", image: "../images/product-proposal.png" },
        { id: "portfolio", title: "Creative Portfolio Template", category: "website", price: "$11.99", image: "../images/product-portfolio.png" }
    ];

    // =====================================
    // LOCAL STORAGE
    // =====================================

    let products = JSON.parse(localStorage.getItem("formnestProducts")) || [];
    let orders = JSON.parse(localStorage.getItem("formnestOrders")) || [];

    let editingProductImage = "";

    // =====================================
    // ELEMENTS
    // =====================================

    const totalProducts = document.getElementById("total-products");
    const totalOrders = document.getElementById("total-orders");
    const totalRevenue = document.getElementById("total-revenue");

    const productForm = document.getElementById("product-form");
    const productFormContainer = document.getElementById("product-form-container");
    const showFormBtn = document.getElementById("show-product-form");
    const cancelFormBtn = document.getElementById("cancel-product-form");

    const productList = document.getElementById("admin-products-list");
    const orderList = document.getElementById("admin-orders-list");
    const customerList = document.getElementById("admin-customers-list");

    const formTitle = document.getElementById("product-form-title");
    const imageInput = document.getElementById("product-image");

    // ORDER MODAL ELEMENTS
    const orderModal = document.getElementById("order-modal");
    const orderDetailsContent = document.getElementById("order-details-content");
    const closeOrderModal = document.getElementById("close-order-modal");

    // =====================================
    // HELPER FUNCTIONS
    // =====================================

    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, function (char) {

            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];

        });

    }

    function getCategoryName(category) {

        const categories = {
            website: "Website Templates",
            ui: "UI Kits",
            ebooks: "E-Books",
            icons: "Icon Packs"
        };

        return categories[category] || category;

    }

    function getNumericPrice(price) {

        if (!price || String(price).toLowerCase() === "free") {
            return 0;
        }

        return parseFloat(String(price).replace(/[^0-9.]/g, "")) || 0;

    }

    function readImageFile(file) {

        return new Promise(function (resolve, reject) {

            const reader = new FileReader();

            reader.onload = function () {
                resolve(reader.result);
            };

            reader.onerror = function () {
                reject(new Error("Image could not be uploaded."));
            };

            reader.readAsDataURL(file);

        });

    }

    // =====================================
    // DASHBOARD STATISTICS
    // =====================================

    function updateDashboard() {

        const allProducts = [...defaultProducts, ...products];

        if (totalProducts) {
            totalProducts.textContent = allProducts.length;
        }

        if (totalOrders) {
            totalOrders.textContent = orders.length;
        }

        const revenue = orders.reduce(function (sum, order) {

            return sum + (Number(order.total) || 0);

        }, 0);

        if (totalRevenue) {
            totalRevenue.textContent = "$" + revenue.toFixed(2);
        }

    }

    // =====================================
    // RENDER PRODUCTS
    // =====================================

    function renderProducts() {

        if (!productList) return;

        const allProducts = [...defaultProducts, ...products];

        if (allProducts.length === 0) {

            productList.innerHTML = `
                <tr>
                    <td colspan="5" class="empty-products">No products found.</td>
                </tr>
            `;

            return;

        }

        productList.innerHTML = allProducts.map(function (product) {

            const isDefault = defaultProducts.some(
                item => item.id === product.id
            );

            return `
                <tr>
                    <td>
                        <img src="${escapeHTML(product.image)}"
                             alt="${escapeHTML(product.title)}"
                             class="admin-product-image">
                    </td>

                    <td>${escapeHTML(product.title)}</td>

                    <td>${escapeHTML(getCategoryName(product.category))}</td>

                    <td>${escapeHTML(product.price)}</td>

                    <td>
                        ${
                            isDefault
                            ? `<span class="default-label">Default</span>`
                            : `
                                <button class="action-btn edit-product-btn"
                                        data-id="${escapeHTML(product.id)}">
                                    <i class="fa-solid fa-pen"></i>
                                </button>

                                <button class="action-btn delete-product-btn"
                                        data-id="${escapeHTML(product.id)}">
                                    <i class="fa-solid fa-trash"></i>
                                </button>
                            `
                        }
                    </td>
                </tr>
            `;

        }).join("");

    }

    // =====================================
    // SHOW PRODUCT FORM
    // =====================================

    if (showFormBtn) {

        showFormBtn.addEventListener("click", function () {

            productForm.reset();
            editingProductImage = "";

            document.getElementById("edit-product-id").value = "";

            formTitle.textContent = "Add New Product";
            productFormContainer.style.display = "block";

        });

    }

    // =====================================
    // CANCEL PRODUCT FORM
    // =====================================

    if (cancelFormBtn) {

        cancelFormBtn.addEventListener("click", function () {

            productForm.reset();
            editingProductImage = "";

            document.getElementById("edit-product-id").value = "";

            formTitle.textContent = "Add New Product";
            productFormContainer.style.display = "none";

        });

    }

    // =====================================
    // ADD / UPDATE PRODUCT
    // =====================================

    if (productForm) {

        productForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const editId = document.getElementById("edit-product-id").value;
            const title = document.getElementById("product-title").value.trim();
            const category = document.getElementById("product-category").value;
            const priceValue = document.getElementById("product-price").value;
            const description = document.getElementById("product-description").value.trim();

            const selectedFile = imageInput.files[0];

            let image = editingProductImage;

            if (selectedFile) {

                if (!selectedFile.type.startsWith("image/")) {
                    alert("Please select a valid image.");
                    return;
                }

                if (selectedFile.size > 2 * 1024 * 1024) {
                    alert("Please select an image smaller than 2 MB.");
                    return;
                }

                try {
                    image = await readImageFile(selectedFile);
                } catch (error) {
                    alert("Image upload failed. Please try again.");
                    return;
                }

            }

            if (!image) {
                alert("Please choose a product image.");
                return;
            }

            const price = Number(priceValue) === 0
                ? "Free"
                : "$" + Number(priceValue).toFixed(2);

            const productData = {
                id: editId || "custom-" + Date.now(),
                title,
                category,
                price,
                description,
                image
            };

            if (editId) {

                products = products.map(function (product) {
                    return product.id === editId ? productData : product;
                });

            } else {

                products.push(productData);

            }

            try {

                localStorage.setItem("formnestProducts", JSON.stringify(products));

            } catch (error) {

                alert("Storage is full. Please choose a smaller image.");
                return;

            }

            productForm.reset();
            editingProductImage = "";

            document.getElementById("edit-product-id").value = "";

            productFormContainer.style.display = "none";
            formTitle.textContent = "Add New Product";

            renderProducts();
            updateDashboard();

            alert(editId ? "Product updated successfully!" : "Product added successfully!");

        });

    }

    // =====================================
    // EDIT / DELETE PRODUCT
    // =====================================

    if (productList) {

        productList.addEventListener("click", function (event) {

            const editButton = event.target.closest(".edit-product-btn");
            const deleteButton = event.target.closest(".delete-product-btn");

            if (editButton) {

                const product = products.find(
                    item => item.id === editButton.dataset.id
                );

                if (!product) return;

                document.getElementById("edit-product-id").value = product.id;
                document.getElementById("product-title").value = product.title;
                document.getElementById("product-category").value = product.category;
                document.getElementById("product-price").value = getNumericPrice(product.price);
                document.getElementById("product-description").value = product.description || "";

                editingProductImage = product.image;
                imageInput.value = "";

                formTitle.textContent = "Edit Product";
                productFormContainer.style.display = "block";

                productFormContainer.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

            if (deleteButton) {

                products = products.filter(
                    item => item.id !== deleteButton.dataset.id
                );

                localStorage.setItem("formnestProducts", JSON.stringify(products));

                renderProducts();
                updateDashboard();

            }

        });

    }

    // =====================================
    // RENDER ORDERS
    // =====================================

    function renderOrders() {

        if (!orderList) return;

        orders = JSON.parse(localStorage.getItem("formnestOrders")) || [];

        orderList.innerHTML = "";

        if (orders.length === 0) {

            orderList.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-orders">No orders found yet.</td>
                </tr>
            `;

            return;

        }

        orders.forEach(function (order, index) {

            const purchasedItems = (order.products || [])
                .map(function (product) {
                    return `${escapeHTML(product.title)} (Qty: ${product.quantity})`;
                })
                .join("<br>");

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${escapeHTML(order.orderId || "N/A")}</td>
                <td>${escapeHTML(order.customerName || "N/A")}</td>
                <td>${escapeHTML(order.customerEmail || "N/A")}</td>
                <td>${purchasedItems || "No items"}</td>
                <td>${escapeHTML(order.date || "N/A")}</td>
                <td>
                    <button class="view-order-btn" data-index="${index}">
                        <i class="fa-solid fa-eye"></i> View Details
                    </button>
                </td>
            `;

            orderList.appendChild(row);

        });

    }

    // =====================================
    // VIEW ORDER DETAILS
    // =====================================

    if (orderList && orderModal && orderDetailsContent) {

        orderList.addEventListener("click", function (event) {

            const viewButton = event.target.closest(".view-order-btn");

            if (!viewButton) return;

            const index = Number(viewButton.dataset.index);

            orders = JSON.parse(localStorage.getItem("formnestOrders")) || [];

            const order = orders[index];

            if (!order) return;

            const purchasedProducts = (order.products || [])
                .map(function (product) {

                    return `
                        <div class="order-product-item">
                            <div>
                                <h4>${escapeHTML(product.title)}</h4>
                                <p>Quantity: ${product.quantity}</p>
                            </div>
                            <strong>${escapeHTML(String(product.price))}</strong>
                        </div>
                    `;

                }).join("");

            orderDetailsContent.innerHTML = `

                <div class="order-detail-group">
                    <h3>Order Information</h3>
                    <p><strong>Order ID:</strong> ${escapeHTML(order.orderId || "N/A")}</p>
                    <p><strong>Order Date:</strong> ${escapeHTML(order.date || "N/A")}</p>
                    <p><strong>Payment Method:</strong> ${escapeHTML(order.paymentMethod || "N/A")}</p>
                </div>

                <div class="order-detail-group">
                    <h3>Customer Information</h3>
                    <p><strong>Name:</strong> ${escapeHTML(order.customerName || "N/A")}</p>
                    <p><strong>Email:</strong> ${escapeHTML(order.customerEmail || "N/A")}</p>
                </div>

                <div class="order-detail-group">
                    <h3>Purchased Products</h3>
                    ${purchasedProducts || "<p>No products found.</p>"}
                </div>

                <div class="order-detail-group order-total-details">
                    <p>Subtotal: $${escapeHTML(String(order.subtotal || "0.00"))}</p>
                    <p>Coupon: ${escapeHTML(order.coupon || "None")}</p>
                    <p>Discount: $${escapeHTML(String(order.discount || "0.00"))}</p>
                    <h3>Total: $${escapeHTML(String(order.total || "0.00"))}</h3>
                </div>

            `;

            orderModal.style.display = "flex";

        });

    }

    // =====================================
    // CLOSE ORDER MODAL
    // =====================================

    if (closeOrderModal && orderModal) {

        closeOrderModal.addEventListener("click", function () {
            orderModal.style.display = "none";
        });

        orderModal.addEventListener("click", function (event) {

            if (event.target === orderModal) {
                orderModal.style.display = "none";
            }

        });

    }

    // =====================================
    // RENDER CUSTOMERS
    // =====================================

    function renderCustomers() {

        if (!customerList) return;

        orders = JSON.parse(localStorage.getItem("formnestOrders")) || [];

        const customerMap = {};

        orders.forEach(function (order) {

            const email = (order.customerEmail || "").trim().toLowerCase();

            if (!email) return;

            if (!customerMap[email]) {

                customerMap[email] = {
                    name: order.customerName || "Customer",
                    email,
                    totalOrders: 0,
                    totalSpent: 0
                };

            }

            customerMap[email].totalOrders++;
            customerMap[email].totalSpent += Number(order.total) || 0;

        });

        const customers = Object.values(customerMap);

        if (customers.length === 0) {

            customerList.innerHTML = `
                <tr>
                    <td colspan="4" class="empty-customers">No customers found yet.</td>
                </tr>
            `;

            return;

        }

        customerList.innerHTML = customers.map(function (customer) {

            return `
                <tr>
                    <td>${escapeHTML(customer.name)}</td>
                    <td>${escapeHTML(customer.email)}</td>
                    <td>${customer.totalOrders}</td>
                    <td>$${customer.totalSpent.toFixed(2)}</td>
                </tr>
            `;

        }).join("");

    }

    // =====================================
    // LOGOUT
    // =====================================

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function () {
            window.location.href = "index.html";
        });

    }

    // =====================================
    // SIDEBAR NAVIGATION
    // =====================================

    const navLinks = document.querySelectorAll(".nav-link");

    const sections = [
        document.getElementById("dashboard"),
        document.getElementById("products"),
        document.getElementById("orders"),
        document.getElementById("customers")
    ];

    function showSection(targetId) {

        navLinks.forEach(function (link) {
            link.classList.remove("active");
        });

        sections.forEach(function (section) {

            if (!section) return;

            section.style.display =
                targetId === "dashboard" || section.id === targetId
                    ? "block"
                    : "none";

        });

        const activeLink = document.querySelector(
            `.nav-link[href="#${targetId}"]`
        );

        if (activeLink) {
            activeLink.classList.add("active");
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const targetId = this.getAttribute("href").substring(1);

            showSection(targetId);

        });

    });

    // =====================================
    // INITIALIZE ADMIN PANEL
    // =====================================

    showSection("dashboard");

    renderProducts();
    renderOrders();
    renderCustomers();
    updateDashboard();

})();
