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
            ad: "Samsung Phone",
            qiymet: 899,
            say: 1,
            sekil: "https://static.vecteezy.com/system/resources/previews/022/722/945/non_2x/samsung-galaxy-s23-ultra-transparent-image-free-png.png"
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
