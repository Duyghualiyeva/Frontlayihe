/* search hissesi */

let search = document.querySelector(".search");

let products = document.querySelectorAll(".item-box");

if (search) {

    search.addEventListener("input", function () {

        let value = search.value.toLowerCase().trim();

        products.forEach(function (product) {

            let name = product.textContent.toLowerCase();

            if (name.includes(value)) {
                product.style.display = "";
            } else {
                product.style.display = "none";
            }

        });

    });

}

//sebet yeri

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


/* ürek olan yer */

let heart = document.querySelector(".wishlist");

if (heart) {

    heart.addEventListener("click", function () {

        if (heart.textContent.trim() === "♡") {
            heart.textContent = "♥";
        } else {
            heart.textContent = "♡";
        }

    });

}


/* sign in */

let savedUsername = localStorage.getItem("username");
let showWelcome = sessionStorage.getItem("showWelcome");

if (savedUsername && showWelcome === "true") {

    alert("Welcome back, " + savedUsername + "!");

    sessionStorage.removeItem("showWelcome");

}

let istifadeciMelumati = document.querySelector(".user-info");
let cixis = document.querySelector(".logout");
let istifadeciAdi = localStorage.getItem("username");

if (istifadeciAdi && istifadeciMelumati) {
    istifadeciMelumati.textContent = "👤 " + istifadeciAdi;
}

if (cixis) {
    cixis.addEventListener("click", function () {
        localStorage.removeItem("username");
        sessionStorage.removeItem("showWelcome");

        window.location.href = "anasehife.html";
    });
}

function sebeteElaveEt(mehsul) {
    let sebet = JSON.parse(localStorage.getItem("sebet")) || [];

    let movcud = sebet.find(item => item.id === mehsul.id);

    if (movcud) {
        movcud.say++;
    } else {
        sebet.push({
            ...mehsul,
            say: 1
        });
    }

    localStorage.setItem("sebet", JSON.stringify(sebet));
}

let sebet = JSON.parse(localStorage.getItem("sebet")) || [];
function sebeteGoster() {
    let container = document.getElementById("sebet");
    let cemElement = document.getElementById("cem");
    container.innerHTML = "";
    let cem = 0;
    if (sebet.length === 0) {
        container.innerHTML = '<div class="bos">Səbətiniz boşdur 🛒</div>';
        cemElement.textContent = "Cəmi: 0 AZN";
        return;
    }
    sebet.forEach((mehsul, index) => {
        let qiymet = Number(mehsul.qiymet) || 0;
        let say = Number(mehsul.say) || 1;
        cem += qiymet * say;
        container.innerHTML += `
            <div class="sebet-mehsul">
                <img src="${mehsul.sekil || ''}" alt="Məhsul">
                <div>
                    <h3>${mehsul.ad}</h3>
                    <p>${qiymet} AZN</p>
                    <p>Miqdar: ${say}</p>
                </div>
                <button onclick="mehsuluSil(${index})">
                    Sil
                </button>
            </div>
        `;
    });
    cemElement.textContent = "Cəmi: " + cem.toFixed(2) + " AZN";
}
function mehsuluSil(index) {
    sebet.splice(index, 1);
    localStorage.setItem("sebet", JSON.stringify(sebet));
    sebeteGoster();
}
function sebetiTemizle() {
    sebet = [];
    localStorage.setItem("sebet", JSON.stringify(sebet));
    sebeteGoster();
}
sebeteGoster();


/* CART */

let sebbt = JSON.parse(localStorage.getItem("sebet")) || [];

function updateCartCount() {

    let cartCount = document.getElementById("cart-count");

    if (cartCount) {

        let say = 0;

        sebbt.forEach(function (mehsul) {
            say += mehsul.say;
        });

        cartCount.textContent = say;

    }

}

let cartButtons = document.querySelectorAll(".item-box button");

cartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let mehsul = this.parentElement;

        let ad = mehsul.querySelector("h3").textContent;
        let qiymet = mehsul.querySelector("p").textContent.replace("$", "");
        let sekil = mehsul.querySelector("img").src;

        let movcud = sebet.find(function (item) {
            return item.ad === ad;
        });

        if (movcud) {

            movcud.say++;

        } else {

            sebet.push({
                ad: ad,
                qiymet: qiymet,
                sekil: sekil,
                say: 1
            });

        }

        localStorage.setItem("sebet", JSON.stringify(sebet));

        updateCartCount();

        alert("Product added to cart!");

    });

});

updateCartCount();


