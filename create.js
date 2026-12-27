
let form = document.querySelector(".yarat");
let reset = document.querySelector("#reset");

let brand = document.querySelector("#brand");
let model = document.querySelector("#model");
let description = document.querySelector("#description");
let price = document.querySelector("#price");
let rating = document.querySelector("#rating");
let image = document.querySelector("#image");

// RESET
if (reset && form) {
    reset.addEventListener("click", function () {
        form.reset();
        form.classList.remove("was-validated");
    });
}

// SAVE PRODUCT
if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        form.classList.add("was-validated");

        if (!form.checkValidity()) {
            alert("Please fill in all fields!");
            return;
        }

        let mehsullar = JSON.parse(localStorage.getItem("mehsullar")) || [];

        let yeniMehsul = {
            id: Date.now(),
            brand: brand.value.trim(),
            model: model.value.trim(),
            description: description.value.trim(),
            price: price.value,
            rating: rating.value,
            image: image.value.trim()
        };

        mehsullar.push(yeniMehsul);

        localStorage.setItem("mehsullar", JSON.stringify(mehsullar));

        alert("Product added successfully!");

        window.location.href = "created.html";
    });
}


let preview = document.querySelector("#preview");

// IMAGE PREVIEW
if (image && preview) {

    image.addEventListener("input", function () {

        let link = image.value.trim();

        if (link) {
            preview.src = link;
            preview.style.display = "block";
        } else {
            preview.src = "";
            preview.style.display = "none";
        }

    });

    preview.addEventListener("error", function () {
        preview.src = "";
        preview.style.display = "none";
    });

    preview.addEventListener("load", function () {
        preview.style.display = "block";
    });
}