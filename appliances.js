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

// ---------- Cart System ----------
let cart = [];
let selectedProduct = { name: "", price: 0 };

// ✅ Open Buy Modal
function openBuy(name, price) {
  selectedProduct = { name, price };

  const modal = document.getElementById('buyModal');
  document.getElementById('buyInfo').innerText = `${name} — Rs. ${price.toLocaleString()}`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

// ✅ Close Buy Modal
function closeBuy() {
  const modal = document.getElementById('buyModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

// ✅ Confirm Buy → Add to Cart
function confirmBuy() {
  const buyer = document.getElementById('buyerName')?.value || 'Guest';
  addToCart(selectedProduct.name, selectedProduct.price);
  alert(`${selectedProduct.name} added to cart by ${buyer}!`);
  closeBuy();
}

// ✅ Add to Cart Function
function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  updateCartCount();
  console.log("🛒 Cart:", cart);
}

// ✅ Update Cart Count
function updateCartCount() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const countEl = document.getElementById('cartCount');
  if (countEl) countEl.innerText = totalQty;
}

// ✅ Open Cart Modal
function openCart() {
  const modal = document.getElementById('cartModal');
  const list = document.getElementById('cartList');
  const totalEl = document.getElementById('cartTotal');

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  list.innerHTML = '';

  let total = 0;

  if (cart.length === 0) {
    list.innerHTML = '<div style="opacity:.7">Your cart is empty.</div>';
  } else {
    cart.forEach(item => {
      total += item.price * item.qty;
      const div = document.createElement('div');
      div.style.display = 'flex';
      div.style.justifyContent = 'space-between';
      div.style.padding = '8px 4px';
      div.innerHTML = `
        <div>${item.name} × ${item.qty}</div>
        <div>Rs. ${(item.price * item.qty).toLocaleString()}</div>
      `;
      list.appendChild(div);
    });
  }

  if (totalEl) totalEl.innerText = total.toLocaleString();
}

// ✅ Close Cart Modal
function closeCart() {
  const modal = document.getElementById('cartModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

// ✅ Checkout
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert('✅ Checkout successful! Thank you for your purchase.');
  cart = [];
  updateCartCount();
  closeCart();
}
