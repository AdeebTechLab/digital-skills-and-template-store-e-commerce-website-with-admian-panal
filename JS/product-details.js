
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // ALL PRODUCTS DATA
    // =================================

    let products = {

        website: {
            title: "Modern Business Template",
            category: "WEBSITE TEMPLATES",
            price: "$12.99",
            description: "A professionally designed business website template with modern sections and an easy-to-customize structure.",
            images: [
                "../images/product-website.png",
                "../images/website-about.png",
                "../images/website-services.png",
                "../images/website-contact.png"
            ],
            files: ["HTML", "CSS", "JavaScript", "Images", "ZIP Package"],
            features: ["Fully Customizable", "Responsive Layout", "Easy to Use", "Instant Digital Access"],
            previewLink: "../Previews/website-preview.html"
        },

        dashboard: {
            title: "Dashboard UI Kit",
            category: "UI KITS",
            price: "Free",
            description: "A clean and modern dashboard UI kit designed for business analytics and data management.",
            images: [
                "../images/product-dashboard.png",
                "../images/dashboard-preview-2.png",
                "../images/dashboard-preview-3.png",
                "../images/dashboard-preview-4.png"
            ],
            files: ["Figma", "PNG", "SVG", "ZIP Package"],
            features: ["Modern UI Design", "Reusable Components", "Easy to Customize", "Free Download"],
            previewLink: "../Previews/dashboard-preview.html"
        },

        growth: {
            title: "Business Growth Guide",
            category: "E-BOOKS",
            price: "$9.99",
            description: "A practical digital guide covering business planning, growth strategies and productivity tips.",
            images: [
                "../images/product-growth.png",
                "../images/growth-preview-2.png",
                "../images/growth-preview-3.png",
                "../images/growth-preview-4.png"
            ],
            files: ["PDF", "ZIP Package"],
            features: ["Practical Guidance", "Business Strategies", "Easy to Read", "Instant Digital Access"],
            previewLink: "../Previews/growth-preview.html"
        },

        icons: {
            title: "Premium Icon Pack",
            category: "ICON PACKS",
            price: "Free",
            description: "A useful collection of modern icons for business websites, applications and digital projects.",
            images: [
                "../images/product-icon-pack.png",
                "../images/icons-preview-2.png",
                "../images/icons-preview-3.png",
                "../images/icons-preview-4.png"
            ],
            files: ["SVG", "PNG", "ZIP Package"],
            features: ["Clean Icon Designs", "Multiple Formats", "Easy to Use", "Free Download"],
            previewLink: "../Previews/icons-preview.html"
        },

        proposal: {
            title: "Business Proposal Template",
            category: "WEBSITE TEMPLATES",
            price: "$14.99",
            description: "A professional proposal template to present business ideas, services and project plans clearly.",
            images: [
                "../images/product-proposal.png",
                "../images/proposal-preview-2.png",
                "../images/proposal-preview-3.png",
                "../images/proposal-preview-4.png"
            ],
            files: ["HTML", "CSS", "PDF", "ZIP Package"],
            features: ["Professional Layout", "Editable Content", "Clean Design", "Instant Digital Access"],
            previewLink: "../Previews/proposal-preview.html"
        },

        portfolio: {
            title: "Creative Portfolio Template",
            category: "WEBSITE TEMPLATES",
            price: "$11.99",
            description: "A stylish portfolio template to showcase creative work, projects and professional experience.",
            images: [
                "../images/product-portfolio.png",
                "../images/portfolio-preview-2.png",
                "../images/portfolio-preview-3.png",
                "../images/portfolio-preview-4.png"
            ],
            files: ["HTML", "CSS", "JavaScript", "ZIP Package"],
            features: ["Modern Portfolio Layout", "Customizable Sections", "Responsive Design", "Instant Digital Access"],
            previewLink: "../Previews/portfolio-preview.html"
        }

    };


    
    // =================================
    // LOAD ADMIN PRODUCTS
    // =================================

    const adminProducts =
        JSON.parse(localStorage.getItem("formnestProducts")) || [];

    const categoryNames = {
        website: "WEBSITE TEMPLATES",
        ui: "UI KITS",
        ebooks: "E-BOOKS",
        icons: "ICON PACKS"
    };

    adminProducts.forEach(function (item) {

        products[item.id] = {
            title: item.title,
            category: categoryNames[item.category] || item.category,
            price: item.price,
            description: item.description,
            images: [item.image],
            files: ["Digital Product"],
            features: [],
            previewLink: null
        };

    });


    // =================================
    // GET PRODUCT FROM URL
    // =================================

    const urlParams = new URLSearchParams(window.location.search);

    const productId = urlParams.get("product");

    const product = products[productId] || products.website;


    // =================================
    // PRODUCT DETAILS
    // =================================

    document.getElementById("detail-title").textContent =
        product.title;

    document.getElementById("detail-category").innerHTML =
        `<i class="fa-solid fa-tag"></i> ${product.category}`;

    document.getElementById("detail-price").innerHTML =
        `${product.price}<span>One-time purchase</span>`;

    document.getElementById("detail-description").textContent =
        product.description;


    // =================================
    // PRODUCT GALLERY
    // =================================

    const mainPreview = document.getElementById("main-preview");

    const thumbnailContainer =
        document.getElementById("preview-thumbnails");

    thumbnailContainer.innerHTML = "";

    mainPreview.src = product.images[0];

    mainPreview.alt = product.title;

    product.images.forEach(function (image, index) {

        const thumbnail = document.createElement("img");

        thumbnail.src = image;

        thumbnail.alt = product.title + " Preview " + (index + 1);

        thumbnail.className = "preview-thumb";

        if (index === 0) {
            thumbnail.classList.add("active");
        }

        thumbnail.addEventListener("click", function () {

            mainPreview.src = image;

            document.querySelectorAll(".preview-thumb").forEach(function (img) {

                img.classList.remove("active");

            });

            thumbnail.classList.add("active");

        });

        thumbnailContainer.appendChild(thumbnail);

    });


    // =================================
    // INCLUDED FILES
    // =================================

    const includedFiles =
        document.getElementById("included-files");

    includedFiles.innerHTML = "";

    product.files.forEach(function (file) {

        const fileItem = document.createElement("span");

        fileItem.textContent = file;

        includedFiles.appendChild(fileItem);

    });


    // =================================
    // PRODUCT FEATURES
    // =================================

    const detailFeatures =
        document.getElementById("detail-features");

    detailFeatures.innerHTML = "";

    product.features.forEach(function (feature) {

        const featureItem = document.createElement("p");

        const featureIcon = document.createElement("i");

        featureIcon.className = "fa-solid fa-circle-check";

        featureItem.appendChild(featureIcon);

        featureItem.appendChild(
            document.createTextNode(" " + feature)
        );

        detailFeatures.appendChild(featureItem);

    });


    // =================================
    // LIVE PREVIEW BUTTON
    // =================================

    const livePreviewBtn =
        document.querySelector(".live-preview-btn");

    if (livePreviewBtn) {

        if (product.previewLink) {

            livePreviewBtn.href = product.previewLink;

            livePreviewBtn.target = "_blank";

            livePreviewBtn.rel = "noopener noreferrer";

            livePreviewBtn.style.display = "inline-flex";

        } else {

            livePreviewBtn.style.display = "none";

        }

    }


    // =================================
    // PRODUCT DATA FOR CART/WISHLIST
    // =================================

    const currentProduct = {

        id: productId || "website",

        title: product.title,

        category: product.category,

        price: product.price,

        image: product.images[0]

    };


    // =================================
    // ADD TO CART
    // =================================

    const addCartBtn =
        document.getElementById("add-cart-btn");

    if (addCartBtn) {

        addCartBtn.addEventListener("click", function () {

            let cart =
                JSON.parse(localStorage.getItem("formnestCart")) || [];

            const existingProduct = cart.find(function (item) {

                return item.id === currentProduct.id;

            });

            if (existingProduct) {

                existingProduct.quantity += 1;

            } else {

                cart.push({

                    ...currentProduct,

                    quantity: 1

                });

            }

            localStorage.setItem(
                "formnestCart",
                JSON.stringify(cart)
            );

            alert("Product added to your cart!");

        });

    }


    // =================================
    // ADD TO WISHLIST
    // =================================

    const addWishlistBtn =
        document.getElementById("add-wishlist-btn");

    if (addWishlistBtn) {

        addWishlistBtn.addEventListener("click", function () {

            let wishlist =
                JSON.parse(localStorage.getItem("formnestWishlist")) || [];

            const existingProduct = wishlist.find(function (item) {

                return item.id === currentProduct.id;

            });

            if (existingProduct) {

                alert("This product is already in your wishlist!");

            } else {

                wishlist.push(currentProduct);

                localStorage.setItem(
                    "formnestWishlist",
                    JSON.stringify(wishlist)
                );

                alert("Product added to your wishlist!");

            }

        });

    }

});
