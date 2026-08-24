// ========================================
// ZESTORA FRONTEND LOGIN
// ========================================

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const guestLogin = document.getElementById("guestLogin");
const forgotPassword = document.getElementById("forgotPassword");
const signupLink = document.getElementById("signupLink");


// LOGIN
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
        loginMessage.textContent = "Please enter your email and password.";
        return;
    }

    // Frontend-only demo login
    localStorage.setItem("zestoraUser", email);

    loginMessage.textContent = "Login successful!";

    setTimeout(() => {
        window.location.href = "index.html";
    }, 800);
});


// CONTINUE AS GUEST
guestLogin.addEventListener("click", function () {

    localStorage.setItem("zestoraGuest", "true");

    window.location.href = "index.html";
});


// FORGOT PASSWORD
forgotPassword.addEventListener("click", function (event) {

    event.preventDefault();

    alert(
        "Password recovery will be available when Zestora gets a backend authentication system."
    );
});


// CREATE ACCOUNT
signupLink.addEventListener("click", function (event) {

    event.preventDefault();

    alert(
        "Account creation will be added in a future version."
    );
});