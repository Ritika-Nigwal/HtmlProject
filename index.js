const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    category: "electronics",
    price: 134900,
    rating: 4.8,
    stock: 15,
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    category: "electronics",
    price: 79999,
    rating: 4.6,
    stock: 23,
  },
  {
    id: 3,
    name: "MacBook Air M2",
    category: "electronics",
    price: 114900,
    rating: 4.9,
    stock: 8,
  },
  {
    id: 4,
    name: "Sony WH-1000XM5",
    category: "electronics",
    price: 29990,
    rating: 4.7,
    stock: 30,
  },
  {
    id: 5,
    name: "Levi's Jeans",
    category: "clothing",
    price: 2999,
    rating: 4.3,
    stock: 50,
  },
  {
    id: 6,
    name: "Nike Air Max",
    category: "clothing",
    price: 8999,
    rating: 4.5,
    stock: 20,
  },
  {
    id: 7,
    name: "Formal Shirt",
    category: "clothing",
    price: 1499,
    rating: 4.1,
    stock: 100,
  },
  {
    id: 8,
    name: "JavaScript: The Good Parts",
    category: "books",
    price: 599,
    rating: 4.6,
    stock: 45,
  },
  {
    id: 9,
    name: "Clean Code",
    category: "books",
    price: 799,
    rating: 4.8,
    stock: 35,
  },
  {
    id: 10,
    name: "You Don't Know JS",
    category: "books",
    price: 1299,
    rating: 4.7,
    stock: 25,
  },
];

let cart = [];

function displayProducts(productToShow) {
  const container = document.getElementById("productsContainer");

  if (productToShow.length === 0) {
    container.innerHTML = `<div class="no-products">No products found</div>`;
  }

  container.innerHTML = "";

  productToShow.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";

    productCard.innerHTML = `
        <h3>${product.name}</h3>
        <span class="product-category">${product.category}</span>
        <div class="product-price">${product.price}</div>
        <div class="product-rating">⭐ ${product.rating}</div>
        <div class="product-stock">${product.stock}</div>
        <button class="add-to-cart-btn ${product.stock === 0 ? "disabled" : ""}" onclick="addToCart(${product.id})">
        ${product.stock === 0 ? "Out of stock" : "Add to Cart"}
        </button> 
    `;

    container.appendChild(productCard);
  });
}

function filterByCategory(category) {
  if (category === "all") {
    displayProducts(products);
    updateStats(products);
    return;
  }

  const filtered = products.filter((product) => product.category === category);
  displayProducts(filtered);
  updateStats(filtered);
}

function filterByPrice(minPrice, maxPrice) {
  const filtered = products.filter(
    (product) => product.price >= minPrice && product.price <= maxPrice,
  );

  displayProducts(filtered);
  updateStats(filtered);
}

function searchProducts() {
  const searchTerm = document.getElementById("searchInput").value;

  if (searchTerm === "") {
    displayProducts(products);
    updateStats(products);
    return;
  }

  const result = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  displayProducts(result);
  updateStats(result);
}

function sortProducts(sortType) {
  let sortedProducts = [...products];

  if (sortType === "price-low") {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  displayProducts(sortedProducts);
  updateStats(sortProducts);
}

function updateStats(productsArray) {
  const total = productsArray.length;
  document.getElementById("totalProducts").textContent = total;

  const totalPrice = productsArray.reduce((sum, product) => {
    return sum + product.price;
  }, 0);

  const avgPrice = total > 0 ? Math.round(totalPrice / total) : 0;
  document.getElementById("avgPrice").textContent =
    "₹" + avgPrice.toLocaleString("en-IN");

  const highest = productsArray.reduce((max, product) => {
    return product.price > max ? product.price : max;
  }, 0);

  document.getElementById("highestPrice").textContent =
    "₹" + highest.toLocaleString("en-IN");
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);

  if (!product) {
    alert("Product not found");
  }

  if (product.stock === 0) {
    alert("Product out of stock");
  }

  cart.push(product);
  updateCartSummary();
}

function updateCartSummary() {
  const itemCount = cart.length;
  document.getElementById("cartCount").textContent = itemCount;

  const totalAmount = cart.reduce((total, product) => {
    return total + product.price;
  }, 0);

  document.getElementById("cartTotal").textContent =
    "₹" + totalAmount.toLocaleString("en-IN");
}

window.onload = function () {
  displayProducts(products);
  updateStats(products);
};