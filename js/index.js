var modal = document.getElementById("productModal");
var productModal = bootstrap.Modal.getOrCreateInstance(modal);
var productName = document.getElementById("nameInput");
var productPrice = document.getElementById("priceInput");
var productCategory = document.getElementById("ctaegorySelect");
var productImg = document.getElementById("imgInput");
var productDesc = document.getElementById("descInput");
var addBtn = document.getElementById("addProduct")
var cnacelBtn = document.getElementById("cancelModal");
var productList = [];

function addProduct() {
    var product = {
        name: productName.value,
        price: productPrice.value,
        category: productCategory.value,
        img: `images/${productImg.files[0].name}`,
        desc: productDesc.value,
    }

    productList.push(product);
    localStorage.setItem("products", JSON.stringify(productList));
    productModal.hide();
}

