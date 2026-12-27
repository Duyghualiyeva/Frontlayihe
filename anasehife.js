
document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // İSTİFADƏÇİ MƏLUMATLARI
    // =========================

    let istifadeciAdi = localStorage.getItem("username");

    let adDuymesi = document.querySelector(".ad-duymesi");
    let profilPenceresi = document.querySelector(".profil-penceresi");
    let cixisDuymesi = document.querySelector(".cixis-duymesi");

    let headerAdi = document.querySelector(".header-adi");
    let profilIstifadeciAdi = document.querySelector(".profil-istifadeciadi");

    if (istifadeciAdi) {
        if (headerAdi) {
            headerAdi.textContent = istifadeciAdi;
        }

        if (profilIstifadeciAdi) {
            profilIstifadeciAdi.textContent = istifadeciAdi;
        }
    }

    // Profil pəncərəsini açıb-bağlamaq
    if (adDuymesi && profilPenceresi) {

        adDuymesi.addEventListener("click", function (event) {
            event.stopPropagation();
            profilPenceresi.classList.toggle("ac");
        });

        document.addEventListener("click", function (event) {
            if (!event.target.closest(".istifadeci")) {
                profilPenceresi.classList.remove("ac");
            }
        });
    }

    // =========================
    // HESABDAN ÇIXIŞ
    // =========================

    if (cixisDuymesi) {
        cixisDuymesi.addEventListener("click", function (event) {
            event.preventDefault();

            // İstifadəçi məlumatlarını sil
            localStorage.removeItem("userData");
            localStorage.removeItem("username");
            sessionStorage.removeItem("showWelcome");

            // Profil məlumatlarını təmizlə
            if (headerAdi) headerAdi.textContent = "User";

            let profilAd = document.querySelector(".profil-ad");
            let profilSoyad = document.querySelector(".profil-soyad");
            let profilEmail = document.querySelector(".profil-email");

            if (profilAd) profilAd.textContent = "";
            if (profilSoyad) profilSoyad.textContent = "";
            if (profilIstifadeciAdi) profilIstifadeciAdi.textContent = "";
            if (profilEmail) profilEmail.textContent = "";

            alert("Log Out successful!");

            // Login səhifəsinə keçid YOXDUR
        });
    }

    // =========================
    // XOŞ GƏLDİN MESAJI
    // =========================

    if (istifadeciAdi && sessionStorage.getItem("showWelcome") !== "yes") {
        alert("Welcome, " + istifadeciAdi + "!");

        sessionStorage.setItem("showWelcome", "yes");
    }

    // =========================
    // SƏBƏT
    // =========================

    let sebet = JSON.parse(localStorage.getItem("sebet")) || [];

    function sebeteYaddaSaxla() {
        localStorage.setItem("sebet", JSON.stringify(sebet));
    }

    function sebeteElaveEt(mehsul) {
        let movcudMehsul = sebet.find(function (item) {
            return item.ad === mehsul.ad;
        });

        if (movcudMehsul) {
            movcudMehsul.say += 1;
        } else {
            mehsul.say = 1;
            sebet.push(mehsul);
        }

        sebeteYaddaSaxla();
        sebeteSayiniGoster();
    }

    function sebeteSayiniGoster() {
        let say = sebet.reduce(function (cem, mehsul) {
            return cem + Number(mehsul.say || 1);
        }, 0);

        let sayElementleri = document.querySelectorAll(
            ".sebet-sayi, .cart-count, #cart-count"
        );

        sayElementleri.forEach(function (element) {
            element.textContent = say;
        });
    }

    sebeteSayiniGoster();

    // Məhsulları səbətə əlavə etmək
    let sebeteElaveDuymeleri = document.querySelectorAll(
        ".add-to-cart, .sebete-elave"
    );

    sebeteElaveDuymeleri.forEach(function (duyme) {
        duyme.addEventListener("click", function () {

            let mehsulQutusu = duyme.closest(".item-box");

            if (!mehsulQutusu) {
                mehsulQutusu = duyme.parentElement;
            }

            let adElementi = mehsulQutusu.querySelector(
                ".product-name, .mehsul-adi, h3, h4"
            );

            let qiymetElementi = mehsulQutusu.querySelector(
                ".product-price, .mehsul-qiymeti, .price"
            );

            let sekilElementi = mehsulQutusu.querySelector("img");

            if (!adElementi || !qiymetElementi) {
                return;
            }

            let mehsul = {
                ad: adElementi.textContent.trim(),
                qiymet: qiymetElementi.textContent.trim(),
                sekil: sekilElementi ? sekilElementi.src : ""
            };

            sebeteElaveEt(mehsul);

            alert("Məhsul səbətə əlavə edildi!");
        });
    });

    // =========================
    // İSTƏK SİYAHISI
    // =========================

    let urekDuymeleri = document.querySelectorAll(
        ".wishlist, .heart, .urek"
    );

    urekDuymeleri.forEach(function (duyme) {
        duyme.addEventListener("click", function () {

            duyme.classList.toggle("active");

            if (duyme.classList.contains("active")) {
                duyme.style.color = "red";
            } else {
                duyme.style.color = "";
            }
        });
    });

    // =========================
    // SLIDER
    // =========================

    let sliderImage = document.querySelector("#sliderImage");
    let dots = document.querySelectorAll(".dot");

    let sekiller = [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC_MxhSbTJR4iOgmLAsxKMi0WbUt-01rOgfg99J-suUCVkawiU2RCpIes3&s=10",
        "https://images.cgames.de/images/gamestar/226/iphone-17-pro-max-varianten_6376238.jpg",
        "https://imagepool.maxxim.de/v2/page/confi/geraetegrafik/v106634-page-confi-geraetegrafik-apple.png",
        "https://assets.mmsrg.com/isr/166325/c1/-/ASSET_MP_147120083?x=697&y=523&format=webp&quality=60&sp=yes&strip=yes&trim=yes&ex=697&ey=523&align=center&resizesource&unsharp=0.5x0.5",
        "https://trade-station.de/media/60/4e/98/1786610599/3527-category.jpg?ts=1786610599",
        "https://cdn.thewirecutter.com/wp-content/media/2026/09/BEST-IPHONES-2048px-2498-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp",
        "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-17-finish-unselect-gallery-1-202509_GEO_EMEA_FMT_WHH?wid=1280&hei=492&fmt=p-jpg&qlt=80&.v=WGdCRlQ0YVlqbTdXTEkxRnVQb0oxdFgrSXpWVEhWaW9YTGlWRHFoSHU0OGVVRGcwVkxmNk9rdGtMbGV1WEU3aFZZSzFRaUtHWkpsNVFjaGNKTGxvT0ZLUVUycEJya0hsWFBUR0JtbjFSclN0TXdmWG8wSkNlbUlGSE83REJnTFZaaWlNWWJIcGw4RzFQTGcydjBMTWZB&traceId=1"
    ];

    let aktivSekil = 0;

    function changeSlider(index) {
        if (!sliderImage) return;

        aktivSekil = index;

        sliderImage.src = sekiller[aktivSekil];

        dots.forEach(function (dot, i) {
            dot.classList.toggle("active", i === aktivSekil);
        });
    }

    if (sliderImage) {
        changeSlider(0);

        dots.forEach(function (dot, index) {
            dot.addEventListener("click", function () {
                changeSlider(index);
            });
        });

        setInterval(function () {
            aktivSekil++;

            if (aktivSekil >= sekiller.length) {
                aktivSekil = 0;
            }

            changeSlider(aktivSekil);
        }, 4000);
    }

    // =========================
    // GERİ SAYIM
    // =========================

    let gun = document.getElementById("gun");
    let saat = document.getElementById("saat");
    let deqiqe = document.getElementById("deqiqe");
    let saniye = document.getElementById("saniye");

    if (gun && saat && deqiqe && saniye) {

        let bitmeTarixi = new Date();
        bitmeTarixi.setDate(bitmeTarixi.getDate() + 5);

        function geriSayim() {
            let indi = new Date().getTime();
            let ferq = bitmeTarixi.getTime() - indi;

            if (ferq <= 0) {
                gun.textContent = "0";
                saat.textContent = "0";
                deqiqe.textContent = "0";
                saniye.textContent = "0";
                return;
            }

            let gunSayisi = Math.floor(ferq / (1000 * 60 * 60 * 24));

            let saatSayisi = Math.floor(
                (ferq % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
            );

            let deqiqeSayisi = Math.floor(
                (ferq % (1000 * 60 * 60)) / (1000 * 60)
            );

            let saniyeSayisi = Math.floor(
                (ferq % (1000 * 60)) / 1000
            );

            gun.textContent = gunSayisi;
            saat.textContent = saatSayisi;
            deqiqe.textContent = deqiqeSayisi;
            saniye.textContent = saniyeSayisi;
        }

        geriSayim();
        setInterval(geriSayim, 1000);
    }

    // =========================
    // MƏHSULLARA KEÇİD
    // =========================

    window.scrollToProducts = function () {
        window.location.href = "ourproduct.html";
    };

});

// =========================
// PROFİL MƏLUMATLARINI GÖSTƏR
// =========================

let userData = JSON.parse(localStorage.getItem("userData"));

if (userData) {
    let headerAdi = document.querySelector(".header-adi");
    let profilAd = document.querySelector(".profil-ad");
    let profilSoyad = document.querySelector(".profil-soyad");
    let profilUsername = document.querySelector(".profil-istifadeciadi");
    let profilEmail = document.querySelector(".profil-email");

    if (headerAdi) headerAdi.textContent = userData.username;
    if (profilAd) profilAd.textContent = userData.name;
    if (profilSoyad) profilSoyad.textContent = userData.surname;
    if (profilUsername) profilUsername.textContent = userData.username;
    if (profilEmail) profilEmail.textContent = userData.email;
}

// =========================
// LOGIN FORMU
// =========================

document.addEventListener("DOMContentLoaded", function () {

    let forma = document.getElementById("loginForm");

    if (forma) {
        forma.addEventListener("submit", function (event) {
            event.preventDefault();

            let username = document.getElementById("loginUsername").value.trim();
            let password = document.getElementById("loginPassword").value;

            let userData = JSON.parse(localStorage.getItem("userData"));

            if (!userData) {
                alert("Please Sign Up first!");
                return;
            }

            if (
                username === userData.username &&
                password === userData.password
            ) {
                localStorage.setItem("username", userData.username);
                sessionStorage.setItem("showWelcome", "yes");

                window.location.href = "anasehife.html";
            } else {
                alert("Username or Password is incorrect!");
            }
        });
    }

});