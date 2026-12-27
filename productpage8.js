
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
            ad: "Galaxy Watch8",
            qiymet: 299,
            say: 1,
            sekil: "https://images.samsung.com/is/image/samsung/p6pim/levant/f2507/gallery/levant-galaxy-watch8-l335-sm-l335fzsaxsg-547650616?$1164_776_PNG$"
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
