let sebeteElaveEt = document.querySelector(".sebete-elave-et");

function sebetSayiniYenile() {

    let sebet = JSON.parse(localStorage.getItem("sebet")) || [];

    let cemSay = 0;

    sebet.forEach(function (mehsul) {
        cemSay += Number(mehsul.say);
    });

    let sayElementi = document.getElementById("cart-count");

    if (sayElementi) {
        sayElementi.textContent = cemSay;
    }
}

sebetSayiniYenile();

if (sebeteElaveEt) {

    sebeteElaveEt.addEventListener("click", function () {

        let sebet = JSON.parse(localStorage.getItem("sebet")) || [];

        let mehsul = {
            ad: "Smart Watch",
            qiymet: 299,
            say: 1,
            sekil: "https://static.vecteezy.com/system/resources/thumbnails/053/347/387/small/smart-watch-isolated-on-transparent-background-png.png"
        };

        let movcudMehsul = sebet.find(function (item) {
            return item.ad === mehsul.ad;
        });

        if (movcudMehsul) {
            movcudMehsul.say++;
        } else {
            sebet.push(mehsul);
        }

        localStorage.setItem("sebet", JSON.stringify(sebet));

        sebetSayiniYenile();

        alert("Product added to cart!");

    });

}