const products = [
  { name: "Phone", price: 20000, rating: 4.5, category: "Electronics" },
  { name: "Laptop", price: 60000, rating: 4.7, category: "Electronics" },
  { name: "Headphones", price: 3000, rating: 4.2, category: "Electronics" },
  { name: "T-Shirt", price: 800, rating: 4.0, category: "Clothing" },
  { name: "Jeans", price: 1500, rating: 4.3, category: "Clothing" },
  { name: "Jacket", price: 3000, rating: 4.6, category: "Clothing" },
  { name: "Novel", price: 400, rating: 4.1, category: "Books" },
  { name: "Textbook", price: 900, rating: 4.4, category: "Books" },
  { name: "Comics", price: 250, rating: 3.9, category: "Books" },
  { name: "Watch", price: 2500, rating: 4.5, category: "Accessories" },
  { name: "Sunglasses", price: 1200, rating: 4.2, category: "Accessories" },
  { name: "Wallet", price: 700, rating: 4.0, category: "Accessories" },
  { name: "Tablet", price: 30000, rating: 4.6, category: "Electronics" },
  { name: "Shoes", price: 2200, rating: 4.3, category: "Clothing" },
  { name: "E-Reader", price: 9000, rating: 4.4, category: "Electronics" },
  { name: "Backpack", price: 1800, rating: 4.1, category: "Accessories" },
  { name: "Notebook", price: 150, rating: 3.8, category: "Books" },
  { name: "Keyboard", price: 1200, rating: 4.2, category: "Electronics" },
  { name: "Cap", price: 400, rating: 3.9, category: "Accessories" },
  { name: "Sweater", price: 2000, rating: 4.4, category: "Clothing" }
];

const productContainer = document.getElementById("productContainer");
const sortSelect = document.getElementById("sortSelect");
const categorySelect = document.getElementById("categorySelect");

function displayProducts(list) {
  productContainer.innerHTML = "";

  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h4>${p.name}</h4>
      <p>Price: ₹${p.price}</p>
      <p>Rating: ${p.rating}</p>
      <p>Category: ${p.category}</p>
    `;

    productContainer.appendChild(card);
  });
}

function applyFilterAndSort() {
  let filtered = [...products];

  const category = categorySelect.value;
  if (category !== "All") {
    filtered = filtered.filter(p => p.category === category);
  }

  const sortValue = sortSelect.value;

  if (sortValue === "priceAsc") filtered.sort((a,b) => a.price - b.price);
  if (sortValue === "priceDesc") filtered.sort((a,b) => b.price - a.price);
  if (sortValue === "nameAsc") filtered.sort((a,b) => a.name.localeCompare(b.name));
  if (sortValue === "nameDesc") filtered.sort((a,b) => b.name.localeCompare(a.name));
  if (sortValue === "ratingAsc") filtered.sort((a,b) => a.rating - b.rating);
  if (sortValue === "ratingDesc") filtered.sort((a,b) => b.rating - a.rating);

  displayProducts(filtered);
}

sortSelect.onchange = applyFilterAndSort;
categorySelect.onchange = applyFilterAndSort;

displayProducts(products);