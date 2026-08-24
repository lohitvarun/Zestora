const foods = [
  {id:1,name:"Zestora Signature Bowl",category:"Main Course",price:249,desc:"Rice, grilled chicken, greens and our creamy house sauce.",img:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80"},
  {id:2,name:"Smoky Paneer Bowl",category:"Main Course",price:219,desc:"Spiced paneer, fragrant rice, corn and fresh salad.",img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"},
  {id:3,name:"Zesty Margherita",category:"Pizza",price:299,desc:"Classic tomato, mozzarella, basil and a Zestora drizzle.",img:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"},
  {id:4,name:"Fiery Chicken Pizza",category:"Pizza",price:349,desc:"Tender chicken, peppers, cheese and a spicy signature sauce.",img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80"},
  {id:5,name:"Classic Zest Burger",category:"Burgers",price:229,desc:"Crispy chicken, lettuce, cheese and our special sauce.",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"},
  {id:6,name:"Crispy Chicken Burger",category:"Burgers",price:259,desc:"Crunchy chicken fillet with fresh slaw and smoky mayo.",img:"https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80"},
  {id:7,name:"Chocolate Lava Cake",category:"Desserts",price:179,desc:"Warm chocolate cake with a gooey molten center.",img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80"},
  {id:8,name:"Berry Cheesecake",category:"Desserts",price:189,desc:"Silky cheesecake topped with bright seasonal berries.",img:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"},
  {id:9,name:"Mango Sparkler",category:"Drinks",price:129,desc:"Chilled mango, citrus and bubbles for a sunny sip.",img:"https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80"}
];

let cart = JSON.parse(localStorage.getItem("zestoraCart") || "[]");
let activeCategory = "All";

const foodGrid = document.getElementById("foodGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const noResults = document.getElementById("noResults");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");

function renderFoods() {
  const search = searchInput.value.trim().toLowerCase();
  let list = foods.filter(f =>
    (activeCategory === "All" || f.category === activeCategory) &&
    (`${f.name} ${f.category} ${f.desc}`.toLowerCase().includes(search))
  );

  if (sortSelect.value === "low") list.sort((a,b)=>a.price-b.price);
  if (sortSelect.value === "high") list.sort((a,b)=>b.price-a.price);

  foodGrid.innerHTML = list.map(f => `
    <article class="food-card">
      <img class="food-img" src="${f.img}" alt="${f.name}">
      <div class="food-info">
        <div class="food-top"><h3 class="food-name">${f.name}</h3><span class="price">₹${f.price}</span></div>
        <p class="food-desc">${f.desc}</p>
        <div class="food-bottom"><span class="tag">${f.category}</span><button class="add-btn" onclick="addToCart(${f.id})">+ Add</button></div>
      </div>
    </article>`).join("");
  noResults.classList.toggle("hidden", list.length > 0);
}

function addToCart(id) {
  const item = foods.find(f => f.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({...item, qty:1});
  saveCart();
  showToast(`${item.name} added to your order`);
}

function saveCart() {
  localStorage.setItem("zestoraCart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum,i)=>sum+i.qty,0);
  const total = cart.reduce((sum,i)=>sum+i.price*i.qty,0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = `₹${total}`;

  const box = document.getElementById("cartItems");
  box.innerHTML = cart.length ? cart.map(i => `
    <div class="cart-item">
      <img src="${i.img}" alt="${i.name}">
      <div><h4>${i.name}</h4><p>₹${i.price} × ${i.qty}</p></div>
      <button class="remove-item" onclick="removeFromCart(${i.id})">Remove</button>
    </div>`).join("") : `<div class="empty-cart">Your cart is empty.<br>Add something delicious! 🍴</div>`;
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
}

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("show");
}
function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("show");
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),2200);
}

document.querySelectorAll(".category").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderFoods();
    document.getElementById("menu").scrollIntoView({behavior:"smooth"});
  });
});

searchInput.addEventListener("input", renderFoods);
sortSelect.addEventListener("change", renderFoods);
document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.getElementById("checkoutBtn").addEventListener("click", async () => {
  if (!cart.length) return showToast("Your cart is empty");
  try {
    const response = await fetch("/api/order", {
      method:"POST", headers:{"Content-Type":"application/json"},
      body:JSON.stringify({items:cart})
    });
    const data = await response.json();
    if (data.success) {
      cart = [];
      saveCart();
      showToast(`Order ${data.order_id} placed successfully!`);
      closeCart();
    }
  } catch {
    showToast("Backend not running. Start the Python server first.");
  }
});

document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const formMessage = document.getElementById("formMessage");
  const payload = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value
  };
  try {
    const response = await fetch("/api/contact", {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload)
    });
    const data = await response.json();
    formMessage.textContent = data.message;
    e.target.reset();
  } catch {
    formMessage.textContent = "Start the Python backend to send this message.";
  }
});

document.getElementById("menuBtn").addEventListener("click",()=>{
  document.getElementById("mainNav").classList.toggle("mobile-open");
});

document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>{
  document.getElementById("mainNav").classList.remove("mobile-open");
}));

renderFoods();
renderCart();
