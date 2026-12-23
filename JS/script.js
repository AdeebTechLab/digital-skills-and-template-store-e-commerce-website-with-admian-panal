const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", function () {

        navbar.classList.toggle("active");

        const menuOpen = navbar.classList.contains("active");

        menuBtn.innerHTML = menuOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

        menuBtn.setAttribute("aria-expanded", menuOpen);

    });

    navbar.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("active");

            menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

            menuBtn.setAttribute("aria-expanded", "false");

        });

    });

}