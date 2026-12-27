

/* PASSWORD VISIBILITY */

let passwordInput = document.querySelector(
    '.boxinp input[type="password"]'
);

if (passwordInput) {
    passwordInput.addEventListener("input", function () {
        passwordInput.setAttribute("autocomplete", "current-password");
    });
}


let cartCount = document.getElementById("cart-count");
let cart = 0;

if (cartCount) {
    cartCount.textContent = cart;
}

let buttons = document.querySelectorAll(".item-box button");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        cart++;

        if (cartCount) {
            cartCount.textContent = cart;
        }

        alert("Product added to cart!");
    });
});





let loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let username = document.getElementById("loginUsername").value.trim();
        let password = document.getElementById("loginPassword").value;

        let userData = JSON.parse(localStorage.getItem("userData"));

        // Əvvəlki qeydiyyatdan qalan username varsa
        if (!userData) {
            let kohneUsername = localStorage.getItem("username");

            if (kohneUsername) {
                alert("Please sign up again to save your full information!");
            } else {
                alert("Please sign up first!");
            }

            return;
        }

        if (
            username === userData.username &&
            password === userData.password
        ) {
            localStorage.setItem("username", userData.username);
            sessionStorage.setItem("showWelcome", "yes");

            alert("Login successful!");

            window.location.href = "anasehife.html";
        } else {
            alert("Username or password is incorrect!");
        }
    });
}
