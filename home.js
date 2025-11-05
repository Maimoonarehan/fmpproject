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


function saveData() {
  var name = document.getElementById("name").value;
  var age = document.getElementById("email").value;
  var city = document.getElementById("message").value;

  var userObj = {
    user_name: name,
    user_email: email,
    user_message: age,
  };

  console.log(userObj);

  // save Data on database

  // set()

  firebase.database()
  .ref("users")
  .set(userObj);

  // push()


  firebase.database().ref("users").push(userObj);
}

// ---------- Slider ----------
const slidesEl = document.getElementById('slides');
const slides = document.querySelectorAll('.slide');
const dotsEl = document.getElementById('dots');
let slideIndex = 0;
const total = slides.length;

function buildDots() {
    for (let i=0;i<total;i++) {
    const d = document.createElement('span'); d.className='dot'; if(i===0) d.classList.add('active');
    d.addEventListener('click', ()=>{ slideIndex=i; updateSlide(); });
    dotsEl.appendChild(d);
    }
}
function updateSlide() {
    const els = document.querySelectorAll('.dot'); els.forEach((el,i)=>el.classList.toggle('active', i===slideIndex));
    slidesEl.style.transform = 'translateX(' + (-slideIndex*100) + '%)';
}
document.getElementById('prevBtn').addEventListener('click', ()=>{ slideIndex = (slideIndex-1+total)%total; updateSlide(); });
document.getElementById('nextBtn').addEventListener('click', ()=>{ slideIndex = (slideIndex+1)%total; updateSlide(); });
buildDots();
setInterval(()=>{ slideIndex = (slideIndex+1)%total; updateSlide(); }, 4500);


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








    

    // ---------- Reviews auto-scroll ----------
(function autoScrollReviews(){
    const track = document.getElementById('reviewsTrack');
    let rIndex=0;
    setInterval(()=> {
    const cardWidth = 282; // approx
    rIndex++; if(rIndex> (track.children.length-1)) rIndex=0;
    track.style.transform = 'translateX(' + (-rIndex * 282) + 'px)';
    },3500);
})();

    // ---------- Newsletter ----------
function subscribeNewsletter(){
    const e = document.getElementById('newsEmail').value.trim();
    document.getElementById('newsEmail').value='';
}

// ---------- utilities ----------
function scrollToSection(id){
    const el = document.getElementById(id);
    if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
}