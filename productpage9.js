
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
            ad: "JBL Headphone",
            qiymet: 399,
            say: 1,
            sekil: "https://de.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw7e17d4e2/01.LS_JBL_Tune_730BT_Product_Image_Hero_Beige.png?sw=320&sh=320"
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
