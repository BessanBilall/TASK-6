let products = JSON.parse(localStorage.getItem("products")) || [];

const form = document.getElementById("productForm");
const productIdInput = document.getElementById("productId");
const nameInput = document.getElementById("nameInput");
const priceInput = document.getElementById("priceInput");
const catInput = document.getElementById("catInput");
const imageInput = document.getElementById("imageInput");
const submitBtn = document.getElementById("submitBtn");
const productTable = document.getElementById("productTable");

let currentImage = "";

imageInput.addEventListener("change", function () {
  const file = imageInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function () {
    currentImage = reader.result;
  };
  reader.readAsDataURL(file);
});

function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

function renderTable() {
  productTable.innerHTML = "";

  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="${p.image}"></td>
      <td>${p.name}</td>
      <td>$${p.price}</td>
      <td>${p.category}</td>
      <td>
        <button class="edit-btn" onclick="editProduct(${p.id})">Edit</button>
        <button class="delete-btn" onclick="deleteProduct(${p.id})">Delete</button>
      </td>
    `;
    productTable.appendChild(row);
  }
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const id = productIdInput.value;
  const name = nameInput.value;
  const price = priceInput.value;
  const category = catInput.value;

  if (id === "") {
    const newProduct = {
      id: Date.now(),
      name: name,
      price: Number(price),
      category: category,
      image: currentImage || "https://via.placeholder.com/300"
    };
    products.push(newProduct);
  } else {
    for (let i = 0; i < products.length; i++) {
      if (products[i].id == id) {
        products[i].name = name;
        products[i].price = Number(price);
        products[i].category = category;
        if (currentImage !== "") {
          products[i].image = currentImage;
        }
      }
    }
  }

  saveProducts();
  renderTable();
  form.reset();
  productIdInput.value = "";
  currentImage = "";
  submitBtn.textContent = "Add Product";
});

function editProduct(id) {
  const p = products.find(p => p.id === id);
  if (!p) return;

  productIdInput.value = p.id;
  nameInput.value = p.name;
  priceInput.value = p.price;
  catInput.value = p.category;
  currentImage = p.image;
  submitBtn.textContent = "Update Product";
}

function deleteProduct(id) {
  products = products.filter(p => p.id !== id);
  saveProducts();
  renderTable();
}

renderTable();
