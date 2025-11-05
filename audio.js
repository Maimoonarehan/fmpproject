// var firebaseConfig = {
//   apiKey: "AIzaSyBXoytg--KkAcebZfFOGqLjHFCA3dd_2z4",
//   authDomain: "fmpproject-98aed.firebaseapp.com",
//   projectId: "fmpproject-98aed",
//   storageBucket: "fmpproject-98aed.firebasestorage.app",
//   messagingSenderId: "753465907745",
//   appId: "1:753465907745:web:f2a5bca58bba2f1a1f6160",
//   measurementId: "G-6ZN9S0G4Y6"
// };

// // Initialize Firebase
// var app = firebase.initializeApp(firebaseConfig);
// const db = firebase.databse();
// ---------- Search ----------
document.getElementById('searchBtn').addEventListener('click', () => {
  const q = document.getElementById('searchInput').value.trim();
  console.log("Searching:", q);
});

// 🛒 Simple cart array
let cart = [];

// 🛍️ Add product to cart
function openBuy(name, price) {
  if (!name || !price) return alert("Missing product info!");
  // Add to cart
  cart.push({ name, price, qty: 1 });
  document.getElementById("cartCount").textContent = cart.length;
}

// 🧾 Open cart modal
function openCart() {
  console.log("openCart() called ✅"); // debug log

  const modal = document.getElementById("cartModal");

  const list = document.getElementById("cartList");
  const totalEl = document.getElementById("cartTotal");

  list.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    list.innerHTML = "<div style='opacity:.7'>Your cart is empty.</div>";
  } else {
    cart.forEach((item) => {
      total += item.price * item.qty;
      const div = document.createElement("div");
      div.style.display = "flex";
      div.style.justifyContent = "space-between";
      div.style.padding = "6px 0";
      div.innerHTML = `
        <div>${item.name}</div>
        <div>Rs. ${item.price.toLocaleString()}</div>
      `;
      list.appendChild(div);
    });
  }

  totalEl.textContent = total.toLocaleString();

  // 🔥 This line makes modal visible
  modal.classList.add("open");
}

// ❌ Close cart modal
function closeCart() {
  const modal = document.getElementById("cartModal");
  if (modal) modal.classList.remove("open");
};