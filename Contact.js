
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

//anasehifesindeki sekiller
let sliderImages = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC_MxhSbTJR4iOgmLAsxKMi0WbUt-01rOgfg99J-suUCVkawiU2RCpIes3&s=10",
    "https://images.cgames.de/images/gamestar/226/iphone-17-pro-max-varianten_6376238.jpg",
    "https://imagepool.maxxim.de/v2/page/confi/geraetegrafik/v106634-page-confi-geraetegrafik-apple.png",
    "https://assets.mmsrg.com/isr/166325/c1/-/ASSET_MP_147120083?x=697&y=523&format=webp&quality=60&sp=yes&strip=yes&trim=yes&ex=697&ey=523&align=center&resizesource&unsharp=0.5x0.5",
    "https://trade-station.de/media/60/4e/98/1786610599/3527-category.jpg?ts=1786610599",
    "https://cdn.thewirecutter.com/wp-content/media/2026/09/BEST-IPHONES-2048px-2498-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp",
    "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-17-finish-unselect-gallery-1-202509_GEO_EMEA_FMT_WHH?wid=1280&hei=492&fmt=p-jpg&qlt=80&.v=WGdCRlQ0YVlqbTdXTEkxRnVQb0oxdFgrSXpWVEhWaW9YTGlWRHFoSHU0OGVVRGcwVkxmNk9rdGtMbGV1WEU3aFZZSzFRaUtHWkpsNVFjaGNKTGxvT0ZLUVUycEJya0hsWFBUR0JtbjFSclN0TXdmWG8wSkNlbUlGSE83REJnTFZaaWlNWWJIcGw4RzFQTGcydjBMTWZB&traceId=1"];

let sliderIndex = 0;
let sliderElement = document.getElementById("sliderImage");
let dots = document.querySelectorAll(".dot");

function changeSlider() {
    sliderElement.src = sliderImages[sliderIndex];

    dots.forEach(function (dot, index) {
        dot.classList.remove("active");

        if (index === sliderIndex) {
            dot.classList.add("active");
        }
    });
}

if (sliderElement) {
    changeSlider();

    setInterval(function () {
        sliderIndex++;

        if (sliderIndex >= sliderImages.length) {
            sliderIndex = 0;
        }

        changeSlider();
    }, 3000);
}

/* sign in */

let savedUsername = localStorage.getItem("username");
let showWelcome = sessionStorage.getItem("showWelcome");

if (savedUsername && showWelcome === "true") {

    alert("Welcome back, " + savedUsername + "!");

    sessionStorage.removeItem("showWelcome");

}


let gun = 2;
let saat = 12;
let deqiqe = 45;
let saniye = 60;

function vaxtiYenile() {

    saniye--;

    if (saniye < 0) {
        saniye = 59;
        deqiqe--;
    }

    if (deqiqe < 0) {
        deqiqe = 59;
        saat--;
    }

    if (saat < 0) {
        saat = 23;
        gun--;
    }

    if (gun < 0) {
        clearInterval(saygac);
        document.querySelector(".vaxt-yazisi").innerHTML =
            "Kampaniya bitdi!";
        return;
    }

    document.getElementById("gun").textContent =
        gun < 10 ? "0" + gun : gun;

    document.getElementById("saat").textContent =
        saat < 10 ? "0" + saat : saat;

    document.getElementById("deqiqe").textContent =
        deqiqe < 10 ? "0" + deqiqe : deqiqe;

    document.getElementById("saniye").textContent =
        saniye < 10 ? "0" + saniye : saniye;
}

let saygac = setInterval(vaxtiYenile, 1000);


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

let subtotal = 0;

sebet.forEach(function(mehsul) {
    let qiymet = Number(
        String(mehsul.qiymet).replace(/[^0-9.]/g, "")
    );

    subtotal += qiymet * Number(mehsul.say);
});

document.getElementById("subtotal").textContent =
    "$" + subtotal.toFixed(2);

document.getElementById("total").textContent =
    "$" + subtotal.toFixed(2);


// Sifarişi tamamlamaq

document.getElementById("checkoutForm").addEventListener("submit", function(e) {
    e.preventDefault();

    if (!this.checkValidity()) {
        this.reportValidity();
        return;
    }

    if (sebet.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order completed successfully!");

    localStorage.removeItem("sebet");

    window.location.href = "anasehife.html";
});




let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {

    e.preventDefault();

    if (contactForm.checkValidity()) {

        alert("Your message has been sent successfully!");

        contactForm.reset();

    } else {

        contactForm.reportValidity();

    }

});
