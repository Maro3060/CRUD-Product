var modal = document.getElementById("productModal");
var productModal = bootstrap.Modal.getOrCreateInstance(modal);
var productName = document.getElementById("nameInput");
var productPrice = document.getElementById("priceInput");
var productCategory = document.getElementById("ctaegorySelect");
var productImg = document.getElementById("imgInput");
var productDesc = document.getElementById("descInput");
var addBtn = document.getElementById("addProductBtn");
var search = document.getElementById("searchInput");
var editBtn = document.getElementById("editProductBtn")
var cnacelBtn = document.getElementById("cancelModal");
var productList = [];

(function defaultDisplay() {
  productList = JSON.parse(localStorage.getItem("products")) || [];

  if(productList.length > 0) {
    productList = JSON.parse(localStorage.getItem("products"));
    displayProducts(productList);
  } else {
    rester();
  }
})();

function rester() {
  document.getElementById("productsArea").innerHTML = `
  <div class="col-12 col-md-12">
                <div class="empty-msg w-25 m-auto pt-5">
                  <div class="emty-photo">
                    <img
                      src="images/empty-box.png"
                      alt="emty-photo"
                      class="img-fluid"
                    />
                  </div>
                  <div class="msg-title text-center">
                    No Products found<br />
                    <span>Click "+ Add Product" to get started</span>
                  </div>
                </div>
              </div>
  `;
}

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
    clearInputs();

    displayProducts(productList);
}

function cancel() {
  clearInputs();

  if(addBtn.classList.contains('d-none')) {
    addBtn.classList.remove("d-none");
    editBtn.classList.add("d-none");
  }
}

function clearInputs() {
  productName.value = "";
  productPrice.value = "";
  productCategory.value = ""
  productImg.value = "";
  productDesc.value ="";
}

function displayProducts(list) {
    var blackBox = "";

    for(var i = 0; i < list.length; i++) {
        blackBox += `
        <div class="col-12 col-md-6">
                  <div class="card mb-3 product-card" style="max-width: 540px">
                    <div class="row g-0">
                      <div class="col-md-4">
                        <img
                          src="${list[i].img}"
                          class="img-fluid rounded-start h-100"
                          alt="${list[i].name}"
                        />
                      </div>
                      <div class="col-md-8">
                        <div class="card-body h-100 d-flex flex-column justify-content-between">
                          <h5 class="card-title">${list[i].hightlighted ? list[i].hightlighted : list[i].name}</h5>
                          <p class="card-text">
                            ${list[i].desc}
                          </p>
                          <div class="footer d-flex justify-content-between align-items-center">
                            <span class="category-padge p-1 rounded-2">
                              ${list[i].category}
                            </span>
                            <div class="actions">
                              <button class="btn btn-danger" onclick="deleteProduct(${i})"><i class="fa-solid fa-trash"></i></button>
                              <button class="btn btn-primary" onclick="editProduct(${i})"><i class="fa-solid fa-pen"></i></button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
        `
    }

    document.getElementById("productsArea").innerHTML = blackBox;
}

function deleteProduct(idx) {
  productList.splice(idx, 1);
  localStorage.setItem("products", JSON.stringify(productList));
  displayProducts(productList);
  
  console.log(productList.length);
  if(productList.length <= 0)
    rester()
}

var updatedIdx;

function editProduct(idx) {
  updatedIdx = idx;

  productName.value = productList[idx].name;
  productPrice.value = productList[idx].price;
  productImg.value = "";
  productCategory.value = productList[idx].category;
  productDesc.value = productList[idx].desc;

  productModal.show();
  
  addBtn.classList.add("d-none");
  editBtn.classList.remove("d-none");
}

function updateProduct() {
  productList[updatedIdx].name = productName.value;
  productList[updatedIdx].price = productPrice.value;
  productList[updatedIdx].category = productCategory.value;
  productList[updatedIdx].desc = productDesc.value;

  if(productImg.files.length > 0) {
    productList[updatedIdx].img = `images/${productImg.files[0].name}`;
  }

  localStorage.setItem("products", JSON.stringify(productList));

  productModal.hide();

  displayProducts(productList);

  addBtn.classList.remove("d-none");
  editBtn.classList.add("d-none");
}

function productSearch() {
  var keyword = search.value.toLowerCase().trim();
  var match = [];

  for(var i = 0; i < productList.length; i++) {
    if(productList[i].name.toLowerCase().includes(keyword)) {
      match.push(productList[i]);
      productList[i].hightlighted = productList[i].name.toLowerCase().replaceAll(keyword, `<span class="text-danger bg-warning">${keyword}</span>`);
    }
  }

  if(match.length > 0) {
    displayProducts(match);
  } else {
    document.getElementById("productsArea").innerHTML = `
    <div class="col-12 col-md-12">
      <div class="empty-msg w-25 m-auto pt-5">
              <div class="emty-photo">
                    <img
                      src="images/empty-box.png"
                      alt="emty-photo"
                      class="img-fluid"
                    />
                  </div>
                  <div class="msg-title text-center">
                    No Products found<br />
                    <span>Click "+ Add Product" to get started</span>
                  </div>
                </div>
              </div>
  `;
  }
}