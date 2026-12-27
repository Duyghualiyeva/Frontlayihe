const $ = s => document.querySelector(s);
const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const set = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const money = n => "$" + n.toFixed(2);
const stars = r => "★".repeat(r) + "☆".repeat(5 - r);
const cart = () => get("cart", {});
const count = () => Object.values(cart()).reduce((a, b) => a + b, 0);
const user = () => get("user", null);
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 1800) };

const P = [
  { id: 1, n: "Hanes Cotton T-Shirt", c: "Clothing", p: 19.99, r: 4, e: "👕" },
  { id: 2, n: "Nike Running Shoes", c: "Footwear", p: 89.99, r: 5, e: "👟" },
  { id: 3, n: "Samsonite Backpack", c: "Accessories", p: 79.99, r: 4, e: "🎒" },
  { id: 4, n: "Apple iPad Pro", c: "Tablets", p: 999, r: 5, e: "📱" },
  { id: 5, n: "HAVIT Gamepad", c: "Accessories", p: 120, r: 4, e: "🎮" },
  { id: 6, n: "AK-900 Keyboard", c: "Accessories", p: 960, r: 3, e: "⌨️" },
  { id: 7, n: "IPS LCD Monitor", c: "Accessories", p: 370, r: 5, e: "🖥️" },
  { id: 8, n: "Denim Jacket", c: "Clothing", p: 59, r: 2, e: "🧥" }
];
const slides = [["iPhone 14 Pro", "Up to 10% off Voucher", "📱"], ["AirPods Max", "Premium sound", "🎧"], ["Smart Watch", "New arrivals", "⌚"], ["Gaming", "Level up", "🎮"], ["Tablets", "Work and play", "📲"]];
let S = { q: "", cat: "", rate: 0, sort: "" }, si = 0, tick = 0, timer, note = "";

const card = p => `<div class="card"><a class="img" href="#/product/${p.id}">${p.e}</a><h4>${p.n}</h4><div class="pr">${money(p.p)}</div><div class="st">${stars(p.r)}</div><button class="dark" data-add="${p.id}">Add to cart</button></div>`;

function header() {
  const u = user(), h = location.hash || "#/";
  $("#nav").innerHTML = `<a class="logo" href="#/">E-commerce</a>
  <nav>${[["#/", "Home"], ["#/contact", "Contact"], ["#/about", "About"], ["#/signup", "Sign Up"]].map(([a, t]) => `<a href="${a}" class="${h === a ? "on" : ""}">${t}</a>`).join("")}<a class="shop" href="#/shop">Shop</a></nav>
  <form class="search" data-form="search"><input name="q" placeholder="What are you looking for?" value="${esc(S.q)}"><button aria-label="Search">🔍</button></form>
  <a href="#/cart" class="cartb" aria-label="Cart">🛒<b>${count()}</b></a>
  ${u ? `<span class="un">👤 ${esc(u.username)}</span><button class="red" id="logout">log out</button>` : `<a class="red" href="#/login">log in</a>`}`;
}

function home() {
  return `<section class="hero"><div><small></small><h2></h2><a class="red" href="#/shop">Shop now</a></div><div class="big"></div><div class="dots">${slides.map((_, i) => `<i data-slide="${i}"></i>`).join("")}</div></section>
  <div class="wrap"><div class="tag">Featured</div><h2>Shop Collection</h2>
  <div class="grid3">
    <a class="tile" href="#/shop" data-cat="Accessories"><span>🎧</span><h3>Headband</h3><u>Collection →</u></a>
    <a class="tile" href="#/shop" data-cat="Accessories"><span>🎧</span><h3>Earbuds</h3><u>Collection →</u></a>
    <a class="tile" href="#/shop" data-cat="Accessories"><span>🔌</span><h3>Accessories</h3><u>Collection →</u></a>
  </div>
  <div class="tag" style="margin-top:60px">Featured</div><h2>Promotion</h2></div>
  <section class="promo"><div class="l">🧑‍🎧</div><div class="r"><small style="color:#2b59ff;font-weight:600">PROMOTION</small><h3>Hurry up! 40% OFF</h3><p>Thousands of high tech are waiting for you</p><p>Offer expires in:</p>
  <div class="cd"><div><b id="d">00</b>Days</div><div><b id="h">00</b>Hours</div><div><b id="m">00</b>Minutes</div><div><b id="s">00</b>Seconds</div></div><a class="dark" href="#/shop">Shop now</a></div></section>`;
}

function shop() {
  const q = S.q.toLowerCase();
  let L = P.filter(p => (!S.cat || p.c === S.cat) && p.r >= S.rate && (!q || (p.n + " " + p.c).toLowerCase().includes(q)));
  if (S.sort === "low") L.sort((a, b) => a.p - b.p);
  if (S.sort === "high") L.sort((a, b) => b.p - a.p);
  const cats = ["Clothing", "Footwear", "Accessories", "Tablets"];
  return `<div class="wrap shopl"><aside class="side"><h2 style="font-size:22px">Shop</h2>
  <h4>Category</h4>${cats.map(c => `<a class="${S.cat === c ? "on" : ""}" data-cat="${c}">${c}</a>`).join("")}
  <h4>Rate</h4>${[5, 4, 3, 2, 1].map(r => `<a class="stars ${S.rate === r ? "on" : ""}" data-rate="${r}">${stars(r)}</a>`).join("")}<a data-rate="0" style="font-weight:400;font-size:12px">Clear rating</a></aside>
  <div><div class="bar"><span class="red" data-cat="" style="cursor:pointer">All products</span>
  <select data-sort><option value="">Sort by</option><option value="low" ${S.sort === "low" ? "selected" : ""}>Price: low to high</option><option value="high" ${S.sort === "high" ? "selected" : ""}>Price: high to low</option></select></div>
  ${S.q ? `<p>Results for "<b>${esc(S.q)}</b>"</p>` : ""}
  ${L.length ? `<div class="pgrid">${L.map(card).join("")}</div>` : `<p>No products found. Try another word or clear the filters.</p>`}</div></div>`;
}

function cartPage() {
  const c = cart(), ids = Object.keys(c);
  if (!ids.length) return `<div class="wrap"><h2>Cart</h2><p>Your cart is empty. <a href="#/shop" style="color:#DB4444">Go to shop</a></p></div>`;
  let sub = 0;
  const rows = ids.map(id => { const p = P.find(x => x.id == id), q = c[id]; sub += p.p * q; return `<tr><td><span class="th">${p.e}</span>${p.n}</td><td>${money(p.p)}</td><td><input type="number" min="1" value="${q}" data-qty="${id}"></td><td>${money(p.p * q)}</td><td><button class="red" data-rm="${id}">Remove</button></td></tr>` }).join("");
  return `<div class="wrap"><h2>Cart</h2><table><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th></th></tr>${rows}</table>
  <div class="box"><h4>Cart total</h4><p><span>Subtotal</span><span>${money(sub)}</span></p><p><span>Shipping</span><span>Free</span></p><p><span>Total</span><span>${money(sub)}</span></p><a class="red" href="#/checkout">Proceed to checkout</a></div></div>`;
}

function checkout() {
  if (!user()) { note = "Log in to check out"; location.hash = "#/login"; return ""; }
  const c = cart(), tot = Object.keys(c).reduce((a, id) => a + P.find(x => x.id == id).p * c[id], 0);
  if (!tot) return `<div class="wrap"><h2>Checkout</h2><p>Your cart is empty. <a href="#/shop" style="color:#DB4444">Go to shop</a></p></div>`;
  const f = (l, n, t = "text") => `<label>${l}</label><input name="${n}" type="${t}" required>`;
  return `<form class="wrap co" data-form="pay"><div class="form" style="margin:0;max-width:none">${f("First name", "fn")}${f("Last name", "ln")}
  <label>State</label><select name="st" required><option value="">Choose...</option><option>Baku</option><option>Ganja</option><option>Sumgait</option></select>
  ${f("City", "city")}${f("Address", "ad")}${f("Zip", "zip")}${f("Tel", "tel", "tel")}${f("Email", "em", "email")}
  <label><input type="checkbox" required style="width:auto"> Agree to terms and conditions</label></div>
  <div class="form" style="margin:0;max-width:none"><div style="font-size:26px">💳 VISA · Mastercard</div>${f("Card number", "card")}${f("Expiration (MM)", "mm")}${f("Expiration (YY)", "yy")}${f("Card security code", "cvv")}
  <div class="tot" style="margin-top:20px"><p><span>Subtotal</span><span>${money(tot)}</span></p><p><span>Shipping</span><span>FREE</span></p><p><span>Total</span><span>${money(tot)}</span></p></div>
  <button class="red">Place order</button></div></form>`;
}

function signup() {
  const f = (l, n, t = "text") => `<label>${l}</label><input name="${n}" type="${t}" required>`;
  return `<div class="wrap"><form class="form" data-form="signup"><h2>Create an account</h2>${f("Name", "name")}${f("Surname", "surname")}${f("Email", "email", "email")}${f("Username", "username")}${f("Password", "password", "password")}<button class="red">Create account</button><small>Already have account? <a href="#/login">Log in</a></small></form></div>`;
}

function login() {
  const m = note; note = "";
  return `<div class="wrap"><form class="form" data-form="login"><h2>Log in</h2>${m ? `<small style="color:#DB4444">${m}</small>` : ""}<label>Username</label><input name="username" required><label>Password</label><input name="password" type="password" required><button class="red">Log in</button><small>No account? <a href="#/signup">Sign up</a></small></form></div>`;
}

function product(id) {
  const p = P.find(x => x.id == id) || P[0], rel = P.filter(x => x.id !== p.id).slice(0, 4);
  return `<div class="wrap"><h2>Product page</h2><div class="pd"><div class="main">${p.e}</div><div><h3 style="font-weight:500;margin:0">${p.n}</h3><div class="st">${stars(p.r)}</div><div style="font-size:22px;margin:8px 0">${money(p.p)}</div>
  <p>High quality product with fast delivery and easy returns.</p><hr><button class="red" data-add="${p.id}" style="margin:20px 0">Add to cart</button>
  <div class="info"><b>Free Delivery</b><br>Enter your postal code for delivery availability</div><div class="info" style="border-top:0"><b>Return Delivery</b><br>Free 30 days delivery returns</div></div></div>
  <div class="rel"><div class="tag">Related item</div><div class="pgrid">${rel.map(card).join("")}</div></div></div>`;
}

const page = (t, x) => () => `<div class="wrap"><h2>${t}</h2><p>${x}</p></div>`;
const R = { "": home, shop, cart: cartPage, checkout, signup, login, product, about: page("About", "We sell headphones, clothing, shoes and gadgets with free delivery."), contact: page("Contact", "exclusive@gmail.com · +88015-88888-9999 · 111 Bijoy sarani, Dhaka") };

function setSlide(i) {
  si = i; const h = $(".hero"); if (!h) return;
  const s = slides[i]; h.querySelector("small").textContent = s[1]; h.querySelector("h2").textContent = s[0]; h.querySelector(".big").textContent = s[2];
  h.querySelectorAll("i").forEach((x, j) => x.classList.toggle("on", j === i));
}
function countdown() {
  let end = get("end", 0); if (!end) { end = Date.now() + 5 * 864e5; set("end", end) }
  let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
  [["d", 86400], ["h", 3600], ["m", 60], ["s", 1]].forEach(([id, u]) => { const el = $("#" + id); if (el) { el.textContent = String(Math.floor(s / u)).padStart(2, "0"); s %= u } });
}

function render() {
  const [r, id] = location.hash.slice(2).split("/");
  clearInterval(timer);
  $("#app").innerHTML = (R[r] || home)(id);
  header(); scrollTo(0, 0);
  if ($(".hero")) { setSlide(0); countdown(); timer = setInterval(() => { tick++; if (tick % 4 === 0) setSlide((si + 1) % slides.length); countdown() }, 1000) }
}
addEventListener("hashchange", render);

document.addEventListener("click", e => {
  const t = e.target.closest("[data-add],[data-rm],[data-cat],[data-rate],[data-slide],#logout"); if (!t) return;
  const d = t.dataset, c = cart();
  if (d.add) { c[d.add] = (c[d.add] || 0) + 1; set("cart", c); header(); toast("Added to cart") }
  else if (d.rm) { delete c[d.rm]; set("cart", c); render() }
  else if (d.cat !== undefined) { S.cat = d.cat; S.q = ""; if (location.hash === "#/shop") render() }
  else if (d.rate !== undefined) { S.rate = +d.rate; render() }
  else if (d.slide !== undefined) setSlide(+d.slide);
  else if (t.id === "logout") { localStorage.removeItem("user"); toast("Logged out"); location.hash === "#/" || location.hash === "" ? render() : location.hash = "#/" }
});

document.addEventListener("change", e => {
  const t = e.target, c = cart();
  if (t.dataset.qty) { c[t.dataset.qty] = Math.max(1, +t.value || 1); set("cart", c); render() }
  if (t.hasAttribute("data-sort")) { S.sort = t.value; render() }
});

document.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f)), k = f.dataset.form, users = get("users", []);
  if (k === "search") { S.q = d.q.trim(); S.cat = ""; S.rate = 0; location.hash === "#/shop" ? render() : location.hash = "#/shop" }
  else if (k === "signup") {
    if (users.some(u => u.username === d.username)) return toast("This username is taken");
    users.push(d); set("users", users); set("user", { username: d.username }); toast("Account created"); location.hash = "#/";
  }
  else if (k === "login") {
    const u = users.find(u => u.username === d.username && u.password === d.password);
    if (!u) return toast("Wrong username or password");
    set("user", { username: u.username }); toast("Welcome, " + u.username); location.hash = "#/";
  }
  else if (k === "pay") { set("cart", {}); header(); $("#app").innerHTML = `<div class="wrap"><h2>Thank you!</h2><p>Your order was placed. <a href="#/shop" style="color:#DB4444">Continue shopping</a></p></div>` }
  else if (k === "sub") { toast("Subscribed!"); f.reset() }
});

render();