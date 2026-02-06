// ==========================
// CATEGORY FILTER LOGIC
// ==========================
const categoryButtons = document.querySelectorAll(".category-btn");
const products = document.querySelectorAll(".product-card");

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.textContent.toLowerCase();

    // active button style
    categoryButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    // filter products
    products.forEach(product => {
      const productCategory = product.dataset.category;

      if (category === "all" || productCategory === category) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  });
});


// ==========================
// ADD TO CART LOGIC
// ==========================
function addToCart(name, price, image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    name: name,
    price: price,
    image: image
  });

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart 🛒");
}

// ==========================
// CHECKOUT PAGE LOGIC
// ==========================
const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");

if (checkoutItems && checkoutTotal) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = 0;

  checkoutItems.innerHTML = "";

  cart.forEach(item => {
    total += item.price;

    checkoutItems.innerHTML += `
      <p>${item.name} - UGX ${item.price}</p>
    `;
  });

  checkoutTotal.textContent = "Total: UGX " + total;
}

function placeOrder() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("Your cart is empty 🛒");
    return;
  }

  alert(
    "Order placed successfully 🎉\n\n" +
    "Payment request sent.\n" +
    "Please confirm on your phone."
  );

  localStorage.removeItem("cart");
  window.location.href = "index.html";
}

function sendMessage() {
  alert("Message sent successfully ✅\nWe’ll get back to you soon.");
}
// ==========================
// PRODUCT DETAILS PAGE LOGIC
// ==========================
const productsData = {
  airjordan13: {
    name: "Air Jordan 13 Flint 2026",
    price: 350000,
    image: "images/air jordan 13 flint 2026.jpg",
    description: "Premium sneakers with iconic design and comfort."
  },

  hoodie: {
    name: "Classic Hoodie",
    price: 150000,
    image: "images/hoodie.jpg",
    description: "High quality hoodie, perfect for daily wear."
  },

   "gold-chain": {
    name: "Gold Chain",
    price: 150000,
    image: "images/OIP.jpg",
    description: "Stylish gold chain for all occasions."
  },

  "satin-skirt": {
    name: "Satin Bias Maxi Skirt (Black)",
    price: 150000,
    image: "images/satin bias maxi skirt in blac.jpg",
    description: "Elegant satin maxi skirt with a premium finish."
  }
};


const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

if (productId && productsData[productId]) {
  const product = productsData[productId];

  document.getElementById("product-name").textContent = product.name;
  document.getElementById("product-price").textContent = "UGX " + product.price. toLocaleString();
  document.getElementById("product-image").src = product.image;
  document.getElementById("product-description").textContent = product.description;

  document.getElementById("addToCartBtn").onclick = () => {
    addToCart(product.name, product.price, product.image);
  };
}
if (!productId || !productsData[productId]) {
  document.getElementById("product-name").textContent = "Product not found";
  document.getElementById("product-description").textContent =
    "Please go back to the shop and select a product.";
  document.getElementById("addToCartBtn").style.display = "none";
}



