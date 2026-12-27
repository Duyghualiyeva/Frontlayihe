let mehsulSiyahisi = document.querySelector("#mehsul-siyahisi");

function mehsullariGoster() {

    let mehsullar = JSON.parse(localStorage.getItem("mehsullar")) || [];

    mehsulSiyahisi.innerHTML = "";

    mehsullar.forEach(function (mehsul, index) {

        mehsulSiyahisi.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>${mehsul.brand}</td>

                <td>${mehsul.model}</td>

                <td>${mehsul.description}</td>

                <td>
                    <img src="${mehsul.image}" width="100" alt="${mehsul.model}">
                </td>

                <td>$ ${mehsul.price}</td>

                <td>${mehsul.rating}</td>

                <td>
                    <button class="btn btn-danger"
                        onclick="mehsuluSil(${mehsul.id})">
                        Delete
                    </button>
                </td>

            </tr>

        `;

    });

    if (mehsullar.length === 0) {

        mehsulSiyahisi.innerHTML = `
            <tr>
                <td colspan="8" class="text-center">
                    No products found
                </td>
            </tr>
        `;

    }

}


function mehsuluSil(id) {

    let mehsullar = JSON.parse(localStorage.getItem("mehsullar")) || [];

    mehsullar = mehsullar.filter(function (mehsul) {

        return mehsul.id !== id;

    });

    localStorage.setItem("mehsullar", JSON.stringify(mehsullar));

    mehsullariGoster();

}


mehsullariGoster();