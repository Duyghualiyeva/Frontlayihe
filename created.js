
document.addEventListener("DOMContentLoaded", function () {

    let mehsulSiyahisi = document.querySelector("#mehsul-siyahisi");

    if (!mehsulSiyahisi) {
        return;
    }

    function mehsullariGoster() {

        let mehsullar = JSON.parse(localStorage.getItem("mehsullar")) || [];

        mehsulSiyahisi.innerHTML = "";

        if (mehsullar.length === 0) {

            mehsulSiyahisi.innerHTML = `
                <tr>
                    <td colspan="7" class="text-center">
                        No products added yet.
                    </td>
                </tr>
            `;

            return;
        }

        mehsullar.forEach(function (mehsul, index) {

            let setir = document.createElement("tr");

            setir.innerHTML = `
                <td>${index + 1}</td>
                <td>${mehsul.brand}</td>
                <td>${mehsul.model}</td>
                <td>${mehsul.description}</td>

                <td>
                    <img
                        src="${mehsul.image}"
                        width="100"
                        height="80"
                        style="object-fit:contain;"
                        alt="Product">
                </td>

                <td>${mehsul.price} $</td>
                <td>${mehsul.rating}/5</td>
            `;

            mehsulSiyahisi.appendChild(setir);

        });

    }

    mehsullariGoster();

});
