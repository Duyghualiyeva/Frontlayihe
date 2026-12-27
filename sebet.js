

let sebet = JSON.parse(localStorage.getItem("sebet")) || [];


// SƏBƏTİ GÖSTƏR

function sebeteGoster() {

    let sebetYeri = document.getElementById("sebet");
    let subtotalYeri = document.getElementById("subtotal");
    let cemYeri = document.getElementById("cem");

    if (!sebetYeri) return;

    let umumiMebleg = 0;

    // Əvvəlki məhsulları təmizlə
    sebetYeri.replaceChildren();

    if (sebet.length === 0) {

        let bosYazi = document.createElement("p");
        bosYazi.className = "empty-cart";
        bosYazi.textContent = "Səbət boşdur 🛒";

        sebetYeri.appendChild(bosYazi);

        if (subtotalYeri) subtotalYeri.textContent = "$0.00";
        if (cemYeri) cemYeri.textContent = "$0.00";

        sayiYenile();
        return;
    }

    sebet.forEach(function (mehsul, index) {

        let qiymet = Number(
            String(mehsul.qiymet).replace(/[^\d.-]/g, "")
        ) || 0;

        let say = Number(mehsul.say) || 1;
        let mehsulCemi = qiymet * say;

        umumiMebleg += mehsulCemi;

        let mehsulQutusu = document.createElement("div");
        mehsulQutusu.className = "cart-product";

        let mehsulMelumati = document.createElement("div");
        mehsulMelumati.className = "product-info";

        let sekil = document.createElement("img");
        sekil.src = mehsul.sekil;
        sekil.alt = mehsul.ad;

        let ad = document.createElement("span");
        ad.textContent = mehsul.ad;

        mehsulMelumati.append(sekil, ad);

        let qiymetYeri = document.createElement("div");
        qiymetYeri.className = "product-price";
        qiymetYeri.textContent = "$" + qiymet.toFixed(2);

        let miqdarYeri = document.createElement("div");
        miqdarYeri.className = "product-quantity";

        let miqdar = document.createElement("input");
        miqdar.className = "quantity-input";
        miqdar.type = "number";
        miqdar.min = "1";
        miqdar.value = say;

        miqdar.addEventListener("change", function () {
            miqdariDeyis(index, miqdar.value);
        });

        miqdarYeri.appendChild(miqdar);

        let araCem = document.createElement("div");
        araCem.className = "product-subtotal";
        araCem.textContent = "$" + mehsulCemi.toFixed(2);

        let silmeYeri = document.createElement("div");

        let silDuymesi = document.createElement("button");
        silDuymesi.className = "remove-button";
        silDuymesi.textContent = "Remove";

        silDuymesi.addEventListener("click", function () {
            mehsuluSil(index);
        });

        silmeYeri.appendChild(silDuymesi);

        mehsulQutusu.append(
            mehsulMelumati,
            qiymetYeri,
            miqdarYeri,
            araCem,
            silmeYeri
        );

        sebetYeri.appendChild(mehsulQutusu);
    });

    if (subtotalYeri) {
        subtotalYeri.textContent = "$" + umumiMebleg.toFixed(2);
    }

    if (cemYeri) {
        cemYeri.textContent = "$" + umumiMebleg.toFixed(2);
    }

    sayiYenile();
}


// MİQDARI DƏYİŞ

function miqdariDeyis(index, yeniSay) {

    yeniSay = Number(yeniSay);

    if (yeniSay < 1 || !Number.isInteger(yeniSay)) {
        yeniSay = 1;
    }

    sebet[index].say = yeniSay;

    localStorage.setItem("sebet", JSON.stringify(sebet));

    sebeteGoster();
}


// MƏHSULU SİL

function mehsuluSil(index) {

    sebet.splice(index, 1);

    localStorage.setItem("sebet", JSON.stringify(sebet));

    sebeteGoster();
}


// SƏBƏTİ TƏMİZLƏ

function sebetiTemizle() {

    sebet = [];

    localStorage.setItem("sebet", JSON.stringify(sebet));

    sebeteGoster();
}


// SƏBƏT SAYI

function sayiYenile() {

    let cartCount = document.getElementById("cart-count");

    let say = sebet.reduce(function (cem, mehsul) {
        return cem + (Number(mehsul.say) || 1);
    }, 0);

    if (cartCount) {
        cartCount.textContent = say;
    }
}


// SƏHİFƏ AÇILANDA

sebeteGoster();
