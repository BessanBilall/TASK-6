let products = JSON.parse(localStorage.getItem("products")) || [];

if (products.length === 0) {
  products = [
    {
      id: 1,
      name: "T-Shirt",
      price: 25,
      category: "Clothes",
      image: "https://picsum.photos/id/103/300/300"
    },
    {
      id: 2,
      name: "Jeans",
      price: 45,
      category: "Clothes",
      image: "https://picsum.photos/id/104/300/300"
    },
    {
      id: 3,
      name: "Smart Watch",
      price: 120,
      category: "Electronics",
      image: "https://picsum.photos/id/106/300/300"
    },
    {
      id: 4,
      name: "Sunglasses",
      price: 30,
      category: "Accessories",
      image: "https://picsum.photos/id/107/300/300"
    }
  ];
  localStorage.setItem("products", JSON.stringify(products));
}

const slider = document.getElementById("productSlider");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const sortSelect = document.getElementById("sortSelect");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function renderProducts(list) {
  slider.innerHTML = "";

  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}">
      <h3>${p.name}</h3>
      <div class="category">${p.category}</div>
      <div class="price">$${p.price}</div>
    `;
    slider.appendChild(card);
  }
}

function getFilteredProducts() {
  const stored = JSON.parse(localStorage.getItem("products")) || [];
  let result = stored;

  const searchText = searchInput.value.toLowerCase();
  if (searchText !== "") {
    result = result.filter(p => p.name.toLowerCase().includes(searchText));
  }

  const cat = categorySelect.value;
  if (cat !== "all") {
    result = result.filter(p => p.category === cat);
  }

  const sortVal = sortSelect.value;
  if (sortVal === "lowHigh") {
    result = result.slice().sort((a, b) => a.price - b.price);
  } else if (sortVal === "highLow") {
    result = result.slice().sort((a, b) => b.price - a.price);
  }

  return result;
}

function updateView() {
  const filtered = getFilteredProducts();
  renderProducts(filtered);
}

searchInput.addEventListener("keyup", updateView);
categorySelect.addEventListener("change", updateView);
sortSelect.addEventListener("change", updateView);

prevBtn.addEventListener("click", function () {
  slider.scrollLeft -= 240;
});

nextBtn.addEventListener("click", function () {
  slider.scrollLeft += 240;
});

updateView();
