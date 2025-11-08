const products = [
  { id: 1, name: "T-Shirt", price: 20, image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400" },
  { id: 2, name: "Sneakers", price: 45, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400" },
  { id: 3, name: "Watch", price: 30, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" },
  { id: 4, name: "Cap", price: 10, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400" }
];



const productList = document.getElementById("product-list");
const cartCount = document.getElementById("cart-count");
let cart = [];

function displayProducts() {
  products.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  cartCount.textContent = cart.length;
  alert(`${product.name} added to cart!`);
}

displayProducts();
