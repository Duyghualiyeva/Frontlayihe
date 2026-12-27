// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()




// RESET

if (reset && form) {

    reset.addEventListener("click", function () {

        form.reset();
        form.classList.remove("was-validated");
        preview.src = "";

    });

}

// SAVE PRODUCT

if (form) {
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        form.classList.add("was-validated");

        if (!form.checkValidity()) {
            return;
        }

        let mehsullar = JSON.parse(localStorage.getItem("mehsullar")) || [];

        let yeniMehsul = {
            id: Date.now(),
            brand: document.querySelector("#brand").value,
            model: document.querySelector("#model").value,
            description: document.querySelector("#description").value,
            price: document.querySelector("#price").value,
            rating: document.querySelector("#rating").value,
            image: document.querySelector("#image").value
        };

        mehsullar.push(yeniMehsul);

        localStorage.setItem("mehsullar", JSON.stringify(mehsullar));

        alert("Product created successfully!");

        window.location.href = "mehsullar.html";
    });
}

// RESET

if (reset && form) {
    reset.addEventListener("click", function () {
        form.reset();
        form.classList.remove("was-validated");
        preview.src = "";
    });
}


// SAVE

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
            brand: document.querySelector("#brand").value,
            model: document.querySelector("#model").value,
            description: document.querySelector("#description").value,
            price: document.querySelector("#price").value,
            rating: document.querySelector("#rating").value,
            image: document.querySelector("#image").value
        };

        mehsullar.push(yeniMehsul);

        localStorage.setItem("mehsullar", JSON.stringify(mehsullar));

        alert("Product added successfully!");

        window.location.href = "created.html";

    });

}

// RESET

if (reset && form) {

    reset.addEventListener("click", function () {

        form.reset();
        form.classList.remove("was-validated");
        preview.src = "";

    });

}


let form = document.querySelector(".yarat");

let sekil = document.querySelector("#image");
let preview = document.querySelector("#preview");
let reset = document.querySelector("#reset");

// IMAGE PREVIEW

sekil.addEventListener("input", function () {
    preview.src = sekil.value.trim();
});

preview.addEventListener("error", function () {
    preview.src = "";
});

// SAVE PRODUCT

form.addEventListener("submit", function (event) {

    event.preventDefault();

    form.classList.add("was-validated");

    if (!form.checkValidity()) {
        alert("Please fill in all fields correctly!");
        return;
    }

    let mehsullar = JSON.parse(localStorage.getItem("mehsullar")) || [];

    let yeniMehsul = {
        id: Date.now(),
        brand: document.querySelector("#brand").value.trim(),
        model: document.querySelector("#model").value.trim(),
        description: document.querySelector("#description").value.trim(),
        price: document.querySelector("#price").value,
        rating: document.querySelector("#rating").value,
        image: document.querySelector("#image").value.trim()
    };

    mehsullar.push(yeniMehsul);

    localStorage.setItem("mehsullar", JSON.stringify(mehsullar));

    alert("Product added successfully!");

    window.location.href = "created.html";

});

// RESET

reset.addEventListener("click", function () {

    form.reset();

    form.classList.remove("was-validated");

    preview.src = "";

});

