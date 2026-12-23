
document.addEventListener("DOMContentLoaded", function () {

    const ADMIN_UID = "HWexhMma80eqbvoxKzAMofKsa8l1";

    const loginForm = document.getElementById("admin-login-form");
    const errorMessage = document.getElementById("login-error");
    const loginBtn = document.getElementById("login-btn");

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email = document.getElementById("admin-email").value.trim();
        const password = document.getElementById("admin-password").value;

        errorMessage.textContent = "";
        loginBtn.disabled = true;
        loginBtn.textContent = "Signing In...";

        try {
           await auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);

const result = await auth.signInWithEmailAndPassword(email, password);
            
            console.log("Logged-in UID:", result.user.uid);
            console.log("Admin UID:", ADMIN_UID);
console.log("UID Match:", result.user.uid === ADMIN_UID);

            if (result.user.uid !== ADMIN_UID) {
                await auth.signOut();
                throw new Error("Unauthorized admin account!");
            }

            window.location.replace("admin.html");

        } catch (error) {

            console.error("Login Error:", error);

            errorMessage.textContent =
                error.message || "Login failed. Please try again.";

            loginBtn.disabled = false;
            loginBtn.textContent = "Login to Dashboard";
        }

    });

});
