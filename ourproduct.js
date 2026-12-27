
(function () {

    /* SEARCH */

    let search = document.querySelector(".search");
    let products = document.querySelectorAll(".item-box");

    let kateqoriyalar = document.querySelectorAll(".siyahi-elementi");

    let secilenKateqoriya = "all";
    let axtarilanSoz = "";

    function mehsullariGoster() {

        products.forEach(function (product) {

            let name = product.textContent.toLowerCase();
            let category = product.getAttribute("data-category");

            if (
                (secilenKateqoriya === "all" || category === secilenKateqoriya) &&
                name.includes(axtarilanSoz)
            ) {
                product.style.display = "";
            } else {
                product.style.display = "none";
            }

        });

    }

    if (search) {

        search.addEventListener("input", function () {

            axtarilanSoz = search.value.toLowerCase().trim();

            mehsullariGoster();

        });

    }


    /* CATEGORY */

    kateqoriyalar.forEach(function (kateqoriya) {

        kateqoriya.addEventListener("click", function (e) {

            e.preventDefault();

            kateqoriyalar.forEach(function (element) {
                element.classList.remove("aktiv");
            });

            this.classList.add("aktiv");

            secilenKateqoriya = this.getAttribute("data-category");

            mehsullariGoster();

        });

    });


    /* WISHLIST */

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


    /* CART */

    let sebet = JSON.parse(localStorage.getItem("sebet")) || [];

    function updateCartCount() {

        let cartCount = document.getElementById("cart-count");

        if (cartCount) {

            let say = 0;

            sebet.forEach(function (mehsul) {
                say += Number(mehsul.say) || 0;
            });

            cartCount.textContent = say;

        }

    }

    let buttons = document.querySelectorAll(".item-box button");

    buttons.forEach(function (button) {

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

})();
