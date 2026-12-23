document.addEventListener("DOMContentLoaded", function () {

    const ADMIN_UID = "HWexhMma80eqbvoxKzAMofKsa8l1";

    document.body.style.display = "none";

    auth.onAuthStateChanged(function (user) {

        if (!user || user.uid !== ADMIN_UID) {
            window.location.replace("admin-login.html");
            return;
        }

        document.body.style.display = "block";

        const script = document.createElement("script");
        script.src = "../JS/admin.js";
        script.onload = function () {
            console.log("Admin Dashboard Loaded!");
        };

        document.body.appendChild(script);

    });

});