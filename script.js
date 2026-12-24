/* Alwaan Sweets – products, cart, checkout, WhatsApp ordering */
const CONFIG = {
  currency: 'PKR',
  /* Orders dashboard (orders.html): paste your Firebase details here. Leave empty to turn it off. */
  firebase: { apiKey: '', projectId: '' },
  whatsapp: [
    { label: '+92 319 1395335', wa: '923191395335' },   // primary
    { label: '+92 314 8024492', wa: '923148024492' }
  ]
};

/* ---------- PRODUCT DATA ----------
   Edit prices here: set price to a number (e.g. price: 1850) and it appears everywhere.
   price: null  ->  shows "Price confirmed on WhatsApp" and is left out of the total. */
const PRODUCTS = [
  { id:'choco-bliss-cake', name:'Choco Bliss Cake', category:'cakes', price:null, image:'assets/images/choco-bliss-cake.jpg',
    desc:'White cream cake with a rich chocolate drip, piped red roses and a butterfly topper.' },
  { id:'hello-27-cake', name:'Hello 27 Cake', category:'cakes', price:null, image:'assets/images/hello-27-cake.jpg',
    desc:'A New Year cake with purple buttercream petals, gold details and a personalised message.' },
  { id:'panjeeri', name:'Panjeeri', category:'sweets', price:null, image:'assets/images/panjeeri.jpg',
    desc:'Traditional panjeeri with nuts and raisins.' },
  { id:'sohan-halwa', name:'Sohan Halwa', category:'sweets', price:null, image:'assets/images/sohan-halwa.jpg',
    desc:'Classic sohan halwa squares topped with sliced almonds.' },
  { id:'samosa', name:'Samosa', category:'savouries', price:null, image:'assets/images/samosa.jpg',
    desc:'Crisp golden samosas, fried in clean oil.' },
  { id:'assorted-mithai', name:'Assorted Mithai', category:'sweets', price:null, image:'assets/images/assorted-mithai.jpg',
    desc:'A mixed selection of mithai: gulab jamun, barfi, ladoo and more.' },
  { id:'red-velvet-cake', name:'Red Velvet Cake', category:'cakes', price:null, image:'assets/images/red-velvet-cake.jpg',
    desc:'Moist, soft red velvet cake covered in velvet crumb.' },
  { id:'swirls-of-happiness-cake', name:'Swirls of Happiness Cake', category:'cakes', price:null, image:'assets/images/swirls-of-happiness-cake.jpg',
    desc:'Creamy swirls, rich chocolate and one pink rose on top.' },
  { id:'sweet-details-cake', name:'Sweet Details Cake', category:'cakes', price:null, image:'assets/images/sweet-details-cake.jpg',
    desc:'White cake with red bows and little hearts, made for special moments.' },
  { id:'engagement-cake', name:'Customized Engagement Cake', category:'cakes', price:null, image:'assets/images/engagement-cake.jpg',
    desc:'Customised engagement cake with pearl details. Message us with your design.' },
  { id:'chocolate-marble-glaze-cake', name:"Chocolate Marble Glaze Cake", category:'cakes', price:1450, image:'assets/images/chocolate-marble-glaze-cake.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'cookies-cream-cake', name:"Cookies & Cream Cake", category:'cakes', price:1450, image:'assets/images/cookies-cream-cake.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'chocolate-curl-strawberry-cake', name:"Chocolate Curl Strawberry Cake", category:'cakes', price:1350, image:'assets/images/chocolate-curl-strawberry-cake.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'pineapple-cream-cake', name:"Pineapple Cream Cake", category:'cakes', price:1350, image:'assets/images/pineapple-cream-cake.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'chocolate-petal-rose-cake', name:"Chocolate Petal Rose Cake", category:'cakes', price:1450, image:'assets/images/chocolate-petal-rose-cake.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'dark-chocolate-ganache-cake', name:"Dark Chocolate Ganache Cake", category:'cakes', price:1450, image:'assets/images/dark-chocolate-ganache-cake.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'mocha-chocolate-bar-cake', name:"Mocha Chocolate Bar Cake", category:'cakes', price:750, image:'assets/images/mocha-chocolate-bar-cake.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'chocolate-bar-cake', name:"Chocolate Bar Cake", category:'cakes', price:1450, image:'assets/images/chocolate-bar-cake.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'chocolate-ganache-cake', name:"Chocolate Ganache Cake", category:'cakes', price:750, image:'assets/images/chocolate-ganache-cake.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'cookies-cream-drizzle-cake', name:"Cookies & Cream Drizzle Cake", category:'cakes', price:700, image:'assets/images/cookies-cream-drizzle-cake.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'strawberry-glaze-cake', name:"Strawberry Glaze Cake", category:'cakes', price:700, image:'assets/images/strawberry-glaze-cake.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'mini-chocolate-cake', name:"Mini Chocolate Cake", category:'cakes', price:350, image:'assets/images/mini-chocolate-cake.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'caramel-cake', name:"Caramel Cake", category:'cakes', price:350, image:'assets/images/caramel-cake.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'butterfly-cake', name:"Butterfly Cake", category:'cakes', price:350, image:'assets/images/butterfly-cake.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'premium-rusks', name:"Premium Rusks", category:'bakery', price:130, unit:"piece", image:'assets/images/premium-rusks.jpg',
    desc:"Freshly baked at Alwaan Bakery." },
  { id:'milky-bread-small', name:"Milky Bread - Small", category:'bakery', price:100, unit:"piece", image:'assets/images/milky-bread-small.jpg',
    desc:"Freshly baked at Alwaan Bakery." },
  { id:'milky-bread-large', name:"Milky Bread - Large", category:'bakery', price:170, unit:"piece", image:'assets/images/milky-bread-large.jpg',
    desc:"Freshly baked at Alwaan Bakery." },
  { id:'bran-bread', name:"Bran Bread", category:'bakery', price:140, unit:"piece", image:'assets/images/bran-bread.jpg',
    desc:"Freshly baked at Alwaan Bakery." },
  { id:'fruity-bread', name:"Fruity Bread", category:'bakery', price:140, unit:"piece", image:'assets/images/fruity-bread.jpg',
    desc:"Freshly baked at Alwaan Bakery." },
  { id:'plain-bread-mini', name:"Plain Bread - Mini", category:'bakery', price:90, unit:"piece", image:'assets/images/plain-bread-mini.jpg',
    desc:"Freshly baked at Alwaan Bakery." },
  { id:'plain-bread-medium', name:"Plain Bread - Medium", category:'bakery', price:130, unit:"piece", image:'assets/images/plain-bread-medium.jpg',
    desc:"Freshly baked at Alwaan Bakery." },
  { id:'plain-bread', name:"Plain Bread", category:'bakery', price:160, unit:"piece", image:'assets/images/plain-bread.jpg',
    desc:"Freshly baked at Alwaan Bakery." },
  { id:'plain-bread-large', name:"Plain Bread - Large", category:'bakery', price:200, unit:"piece", image:'assets/images/plain-bread-large.jpg',
    desc:"Freshly baked at Alwaan Bakery." },
  { id:'zeera-biscuits', name:"Zeera Biscuits", category:'biscuits', price:1280, unit:"kg", image:'assets/images/zeera-biscuits.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'checkerboard-biscuits', name:"Checkerboard Biscuits", category:'biscuits', price:1280, unit:"kg", image:'assets/images/checkerboard-biscuits.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'sesame-biscuits', name:"Sesame Biscuits", category:'biscuits', price:1280, unit:"kg", image:'assets/images/sesame-biscuits.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'almond-biscuits', name:"Almond Biscuits", category:'biscuits', price:1280, unit:"kg", image:'assets/images/almond-biscuits.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'jam-sandwich-biscuits', name:"Jam Sandwich Biscuits", category:'biscuits', price:1280, unit:"kg", image:'assets/images/jam-sandwich-biscuits.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'piped-jam-biscuits', name:"Piped Jam Biscuits", category:'biscuits', price:1280, unit:"kg", image:'assets/images/piped-jam-biscuits.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'butter-biscuits', name:"Butter Biscuits", category:'biscuits', price:1280, unit:"kg", image:'assets/images/butter-biscuits.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'chocolate-biscuits', name:"Chocolate Biscuits", category:'biscuits', price:1280, unit:"kg", image:'assets/images/chocolate-biscuits.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'coconut-biscuits', name:"Coconut Biscuits", category:'biscuits', price:1460, unit:"kg", image:'assets/images/coconut-biscuits.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'brown-bakery-biscuits', name:"Brown Bakery Biscuits", category:'biscuits', price:1460, unit:"kg", image:'assets/images/brown-bakery-biscuits.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'seed-mix-biscuits', name:"Seed Mix Biscuits", category:'biscuits', price:1280, unit:"kg", image:'assets/images/seed-mix-biscuits.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'cake-rusk', name:"Cake Rusk", category:'bakery', price:1340, unit:"kg", image:'assets/images/cake-rusk.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'almond-rusk', name:"Almond Rusk", category:'bakery', price:1460, unit:"kg", image:'assets/images/almond-rusk.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'assorted-puff-pastries', name:"Assorted Puff Pastries", category:'biscuits', price:1160, unit:"kg", image:'assets/images/assorted-puff-pastries.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'sugar-puff-pastries', name:"Sugar Puff Pastries", category:'biscuits', price:1160, unit:"kg", image:'assets/images/sugar-puff-pastries.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'sesame-puff-pastries', name:"Sesame Puff Pastries", category:'biscuits', price:1160, unit:"kg", image:'assets/images/sesame-puff-pastries.jpg',
    desc:"Freshly baked at Alwaan Bakery. Sold per kg." },
  { id:'aloo-puff', name:"Aloo Puff", category:'biscuits', price:70, unit:"piece", image:'assets/images/aloo-puff.jpg',
    desc:"Freshly baked at Alwaan Bakery." },
  { id:'chicken-puff', name:"Chicken Puff", category:'biscuits', price:80, unit:"piece", image:'assets/images/chicken-puff.jpg',
    desc:"Freshly baked at Alwaan Bakery." },
  { id:'chocolate-donut', name:"Chocolate Donut", category:'bakery', price:100, unit:"piece", image:'assets/images/chocolate-donut.jpg',
    desc:"Freshly baked at Alwaan Bakery." },
  { id:'sandwiches', name:"Sandwiches", category:'savouries', price:160, unit:"piece", image:'assets/images/sandwiches.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'pizza-bun', name:"Pizza Bun", category:'savouries', price:140, unit:"piece", image:'assets/images/pizza-bun.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'white-bread-sandwich', name:"White Bread Sandwich", category:'savouries', price:140, unit:"piece", image:'assets/images/white-bread-sandwich.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'assorted-sandwiches', name:"Assorted Sandwiches", category:'savouries', price:160, unit:"piece", image:'assets/images/assorted-sandwiches.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'chicken-sandwich', name:"Chicken Sandwich", category:'savouries', price:170, unit:"piece", image:'assets/images/chicken-sandwich.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'chicken-sandwich-pack', name:"Chicken Sandwich Pack", category:'savouries', price:170, unit:"piece", image:'assets/images/chicken-sandwich-pack.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'sandwiches-mixed-breads', name:"Sandwiches - Mixed Breads", category:'savouries', price:160, unit:"piece", image:'assets/images/sandwiches-mixed-breads.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'brown-bread-sandwich', name:"Brown Bread Sandwich", category:'savouries', price:190, unit:"piece", image:'assets/images/brown-bread-sandwich.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'chicken-tikka-skewers', name:"Chicken Tikka Skewers", category:'savouries', price:null, image:'assets/images/chicken-tikka-skewers.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'seekh-kebab', name:"Seekh Kebab", category:'savouries', price:null, image:'assets/images/seekh-kebab.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'chicken-skewer-platter', name:"Chicken Skewer Platter", category:'savouries', price:null, image:'assets/images/chicken-skewer-platter.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'cheese-topped-savoury-bun', name:"Cheese-Topped Savoury Bun", category:'savouries', price:100, unit:"piece", image:'assets/images/cheese-topped-savoury-bun.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'braided-chicken-bun', name:"Braided Chicken Bun", category:'savouries', price:130, unit:"piece", image:'assets/images/braided-chicken-bun.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'braided-sandwich-bun', name:"Braided Sandwich Bun", category:'savouries', price:130, unit:"piece", image:'assets/images/braided-sandwich-bun.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'chocolate-dessert-cups', name:"Chocolate Dessert Cups", category:'cakes', price:170, unit:"piece", image:'assets/images/chocolate-dessert-cups.jpg',
    desc:"Chocolate dessert from Alwaan Sweets." },
  { id:'chocolate-dessert-loaf', name:"Chocolate Dessert Loaf", category:'cakes', price:null, image:'assets/images/chocolate-dessert-loaf.jpg',
    desc:"Chocolate dessert from Alwaan Sweets." },
  { id:'chicken-pizza-bun', name:"Chicken Pizza Bun", category:'savouries', price:190, unit:"piece", image:'assets/images/chicken-pizza-bun.jpg',
    desc:"Freshly made at Alwaan Sweets." },
  { id:'cheese-pizza-bun', name:"Cheese Pizza Bun", category:'savouries', price:140, unit:"piece", image:'assets/images/cheese-pizza-bun.jpg',
    desc:"Freshly made at Alwaan Sweets." },
];
const FEATURED = ['choco-bliss-cake','hello-27-cake','panjeeri','sohan-halwa','samosa','assorted-mithai'];
const CAT_NAMES = { cakes:'Cakes', sweets:'Sweets', bakery:'Bakery', biscuits:'Biscuits & Puffs', savouries:'Fast Food' };

/* ---------- helpers ---------- */
const IMGS = window.IMGS || {};
const asset = p => IMGS[p] || p;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => CONFIG.currency + ' ' + Number(n).toLocaleString('en-PK');
const byId = id => PRODUCTS.find(p => p.id === id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
let cart = store.get('alwaan_cart', {});
let wish = store.get('alwaan_wish', []);
Object.keys(cart).forEach(id => { if (!byId(id) || !(cart[id] > 0)) delete cart[id]; });

const saveCart = () => { store.set('alwaan_cart', cart); updateCount(); };
const cartLines = () => Object.keys(cart).map(id => ({ p: byId(id), q: cart[id] }));
const totals = () => {
  let sub = 0, unpriced = 0;
  cartLines().forEach(({ p, q }) => { if (p.price == null) unpriced += q; else sub += p.price * q; });
  return { sub, unpriced };
};
function updateCount() {
  const n = Object.values(cart).reduce((a, b) => a + b, 0);
  $$('[data-cart-count]').forEach(e => { e.textContent = n; e.hidden = n === 0; });
}
let toastT;
function toast(msg) {
  const t = $('.toast'); if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
}
const waLink = (num, text) => 'https://wa.me/' + num + (text ? '?text=' + encodeURIComponent(text) : '');
const icon = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const priceHTML = p => p.price == null
  ? '<span class="price tbc">Price confirmed on WhatsApp</span>'
  : `<span class="price">${money(p.price)}${p.unit ? ' / ' + p.unit : ''}</span>`;
const frame = (p, cls = '') => `<span class="frame ${cls}" style="--bg:url('${asset(p.image)}')"><img src="${asset(p.image)}" alt="${esc(p.name)}" loading="lazy" onerror="imgSlot(this)"></span>`;
/* missing image -> clearly named slot instead of a broken icon */
window.imgSlot = img => {
  const k = img.getAttribute('src'); if (IMGS[k]) { img.removeAttribute('onerror'); img.src = IMGS[k]; return; }
  const d = document.createElement('div'); d.className = 'slot';
  d.textContent = 'Image slot: ' + img.getAttribute('src'); img.replaceWith(d);
};

/* ---------- actions ---------- */
function addToCart(id, q = 1) {
  cart[id] = Math.min(99, (cart[id] || 0) + q); saveCart();
  toast(byId(id).name + ' added to cart');
}
function setQty(id, q) {
  if (q <= 0) delete cart[id]; else cart[id] = Math.min(99, q);
  saveCart(); renderCart(); renderCheckout();
}
function toggleWish(id, btn) {
  wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id];
  store.set('alwaan_wish', wish);
  $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle('on', wish.includes(id)));
  toast(wish.includes(id) ? 'Saved to wishlist' : 'Removed from wishlist');
}

/* ---------- renderers ---------- */
const card = p => `<article class="card">
  <a href="product.html?id=${p.id}" aria-label="${esc(p.name)}">${frame(p)}</a>
  <button class="wish ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Wishlist: ${esc(p.name)}">${icon('heart')}</button>
  <div class="card-b"><h3>${esc(p.name)}</h3>${priceHTML(p)}
    <div class="card-a"><button class="btn btn-p" data-add="${p.id}">Add to Cart</button>
    <a class="btn btn-o" href="product.html?id=${p.id}">View Details</a></div></div></article>`;

function renderGrids() {
  $$('[data-grid]').forEach(g => {
    const mode = g.dataset.grid;
    let list = PRODUCTS;
    if (mode === 'featured') list = FEATURED.map(byId);
    else if (mode !== 'all') list = PRODUCTS.filter(p => p.category === mode);
    const q = (new URLSearchParams(location.search).get('q') || '').trim().toLowerCase();
    if (q) list = list.filter(p => (p.name + ' ' + p.category + ' ' + p.desc).toLowerCase().includes(q));
    g.innerHTML = list.length ? list.map(card).join('')
      : `<div class="empty"><p>No products found${q ? ' for “' + esc(q) + '”' : ''}.</p><a class="btn btn-p" href="shop.html" style="width:auto">View all products</a></div>`;
  });
}

function renderProduct() {
  const root = $('#product-root'); if (!root) return;
  const p = byId(new URLSearchParams(location.search).get('id'));
  if (!p) { root.innerHTML = '<div class="empty"><p>We could not find that product.</p><a class="btn btn-p" href="shop.html">Back to Shop All</a></div>'; return; }
  document.title = p.name + ' | Alwaan Sweets';
  const msg = `Assalam o Alaikum! I would like to order: ${p.name}.`;
  root.innerHTML = `<div class="pd">${frame(p)}<div>
    <p class="crumbs"><a href="index.html">Home</a> / <a href="${p.category}.html">${CAT_NAMES[p.category]}</a> / ${esc(p.name)}</p>
    <h1>${esc(p.name)}</h1>${priceHTML(p)}
    <p class="pd-desc">${esc(p.desc)}</p>
    <div class="row"><div class="qty"><button data-pdq="-1" aria-label="Decrease quantity">${icon('minus')}</button><b id="pdq">1</b><button data-pdq="1" aria-label="Increase quantity">${icon('plus')}</button></div>
    <button class="btn btn-p" id="pd-add">Add to Cart</button>
    <button class="wish" style="position:static;border:1px solid var(--line)" data-wish="${p.id}" aria-label="Wishlist">${icon('heart')}</button></div>
    <div class="row" style="margin-top:14px"><a class="btn btn-wa" href="${waLink(CONFIG.whatsapp[0].wa, msg)}" target="_blank" rel="noopener">${icon('wa')} Order this on WhatsApp</a></div>
    <p class="note">Customisation and final price are confirmed with you on WhatsApp.</p></div></div>`;
  $$('[data-wish]', root).forEach(b => b.classList.toggle('on', wish.includes(p.id)));
  let q = 1;
  $$('[data-pdq]', root).forEach(b => b.onclick = () => { q = Math.max(1, Math.min(99, q + +b.dataset.pdq)); $('#pdq').textContent = q; });
  $('#pd-add').onclick = () => addToCart(p.id, q);
  const rel = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 3);
  const r = $('#related'); if (r && rel.length) r.innerHTML = rel.map(card).join('');
  else if (r) r.closest('section').hidden = true;
}

function summaryHTML(withBtn) {
  const t = totals();
  return `<div class="sum"><span>Subtotal</span><span>${t.sub ? money(t.sub) : (t.unpriced ? 'To be confirmed' : money(0))}</span></div>
  <div class="sum"><span>Delivery</span><span>Confirmed on WhatsApp</span></div>
  <div class="sum t"><span>Total</span><span>${t.sub ? money(t.sub) : (t.unpriced ? 'To be confirmed' : money(0))}${t.sub && t.unpriced ? ' +' : ''}</span></div>
  ${t.unpriced ? `<p class="note">${t.unpriced} item${t.unpriced > 1 ? 's' : ''} priced on WhatsApp${t.sub ? '; added to the total once confirmed' : ''}.</p>` : ''}`;
}
const emptyCart = '<div class="empty panel"><p>Your cart is empty.</p><a class="btn btn-p" href="shop.html" style="width:auto">Browse Shop All</a></div>';

function renderCart() {
  const root = $('#cart-root'); if (!root) return;
  const lines = cartLines();
  if (!lines.length) { root.innerHTML = emptyCart; return; }
  root.innerHTML = `<div class="split"><div class="panel">${lines.map(({ p, q }) => `<div class="line">
    <a href="product.html?id=${p.id}">${frame(p)}</a>
    <div><h3>${esc(p.name)}</h3>${priceHTML(p)}</div>
    <div class="line-r"><div class="qty"><button data-q="${p.id}" data-d="-1" aria-label="Decrease quantity">${icon('minus')}</button><b>${q}</b><button data-q="${p.id}" data-d="1" aria-label="Increase quantity">${icon('plus')}</button></div>
    ${p.price != null ? `<b>${money(p.price * q)}</b>` : ''}
    <button class="rm" data-rm="${p.id}">${icon('trash')} Remove</button></div></div>`).join('')}</div>
    <aside class="panel"><h2>Order summary</h2>${summaryHTML()}<a class="btn btn-p" href="checkout.html">Proceed to Checkout</a>
    <a class="btn btn-o" href="shop.html">Continue Shopping</a></aside></div>`;
}

function buildOrder(f, ref) {
  const t = totals();
  const items = cartLines().map(({ p, q }, i) => `${i + 1}. ${p.name} x ${q}${p.unit === 'kg' ? ' kg' : ''}` + (p.price != null ? ` - ${money(p.price)} each = ${money(p.price * q)}` : ' - price to be confirmed')).join('\n');
  return `*New Order - Alwaan Sweets*\nOrder ref: ${ref}\n\n*Customer*\nName: ${f.name}\nPhone: ${f.phone}\nAddress: ${f.address}\n` +
    (f.notes ? `Notes: ${f.notes}\n` : '') + `\n*Items*\n${items}\n\n` +
    (t.sub ? `Subtotal (priced items): ${money(t.sub)}\n` : '') + (t.unpriced ? `${t.unpriced} item(s) need price confirmation.\n` : '') +
    'Delivery charges to be confirmed.';
}

/* saves a copy of each order to Firebase (only if configured); WhatsApp ordering works regardless */
function saveOrder(f, ref) {
  const F = CONFIG.firebase; if (!F || !F.apiKey || !F.projectId) return;
  const t = totals(), s = v => ({ stringValue: String(v || '') });
  const body = { fields: {
    ref: s(ref), name: s(f.name), phone: s(f.phone), address: s(f.address), notes: s(f.notes), whatsapp: s(f.wa), status: s('new'),
    subtotal: { integerValue: String(Math.round(t.sub)) }, unpriced: { integerValue: String(t.unpriced) },
    createdAt: { timestampValue: new Date().toISOString() },
    items: { arrayValue: { values: cartLines().map(({ p, q }) => ({ mapValue: { fields: {
      name: s(p.name), qty: { integerValue: String(q) }, price: p.price == null ? { nullValue: null } : { integerValue: String(Math.round(p.price)) } } } })) } } } };
  fetch(`https://firestore.googleapis.com/v1/projects/${F.projectId}/databases/(default)/documents/orders?key=${F.apiKey}`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true }).catch(() => {});
}

function renderCheckout() {
  const root = $('#checkout-root'); if (!root || root.dataset.done) return;
  const lines = cartLines();
  if (!lines.length) { root.innerHTML = emptyCart; return; }
  const keep = root.querySelector('form') ? Object.fromEntries(new FormData(root.querySelector('form'))) : {};
  root.innerHTML = `<div class="split"><form class="panel" id="co-form" novalidate><h2>Delivery details</h2>
    <label for="f-name">Full name</label><input type="text" id="f-name" name="name" autocomplete="name" required value="${esc(keep.name || '')}">
    <label for="f-phone">Phone number</label><input type="tel" id="f-phone" name="phone" autocomplete="tel" placeholder="03XX XXXXXXX" required value="${esc(keep.phone || '')}">
    <label for="f-addr">Delivery address</label><textarea id="f-addr" name="address" autocomplete="street-address" required>${esc(keep.address || '')}</textarea>
    <label for="f-notes">Order notes (optional)</label><textarea id="f-notes" name="notes" placeholder="Cake message, delivery time, customisation...">${esc(keep.notes || '')}</textarea>
    <label>Send order to</label>
    ${CONFIG.whatsapp.map((w, i) => `<label class="opt"><input type="radio" name="wa" value="${w.wa}" ${(keep.wa ? keep.wa === w.wa : i === 0) ? 'checked' : ''}> WhatsApp ${w.label}${i === 0 ? ' (main)' : ''}</label>`).join('')}
    <p class="note" id="co-err" role="alert" style="color:#a3262f"></p>
    <button class="btn btn-wa" type="submit">${icon('wa')} Place Order on WhatsApp</button>
    <p class="note">This opens WhatsApp with your order ready to send. Payment is arranged directly with Alwaan Sweets; no online payment is taken on this website.</p></form>
    <aside class="panel"><h2>Your order</h2>${lines.map(({ p, q }) => `<div class="sum"><span>${esc(p.name)} x ${q}</span><span>${p.price != null ? money(p.price * q) : 'TBC'}</span></div>`).join('')}
    <div style="margin-top:10px">${summaryHTML()}</div><a class="btn btn-o" href="cart.html">Edit Cart</a></aside></div>`;
  $('#co-form').onsubmit = e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    ['name', 'phone', 'address'].forEach(k => f[k] = (f[k] || '').trim());
    const err = $('#co-err');
    if (!f.name || !f.address) { err.textContent = 'Please enter your name and delivery address.'; return; }
    if (f.phone.replace(/\D/g, '').length < 10) { err.textContent = 'Please enter a valid phone number.'; return; }
    err.textContent = '';
    const ref = 'AW-' + Date.now().toString(36).toUpperCase().slice(-6);
    const link = waLink(f.wa, buildOrder(f, ref));
    root.dataset.done = '1';
    root.innerHTML = `<div class="panel done">${icon('star')}<h2>Your order is ready, ${esc(f.name.split(' ')[0])}</h2>
      <p>Reference <b>${ref}</b>. Your order is not sent yet. Tap the button to open WhatsApp, then press send so Alwaan Sweets can confirm it with you.</p>
      <div class="row"><a class="btn btn-wa" href="${link}" target="_blank" rel="noopener">${icon('wa')} Open WhatsApp</a>
      <a class="btn btn-o" href="index.html">Back to Home</a></div></div>`;
    window.open(link, '_blank', 'noopener');
    saveOrder(f, ref);
    cart = {}; saveCart(); window.scrollTo({ top: 0, behavior: 'smooth' });
  };
}

/* ---------- contact form -> WhatsApp ---------- */
function initContact() {
  const f = $('#contact-form'); if (!f) return;
  f.onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    const text = `Hello Alwaan Sweets,\nName: ${d.name}\nPhone: ${d.phone}\n\n${d.message}`;
    window.open(waLink(CONFIG.whatsapp[0].wa, text), '_blank', 'noopener');
    toast('Opening WhatsApp. Press send to deliver your message.');
  };
}

/* ---------- global events ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button,[data-menu-toggle],[data-search-toggle]'); if (!t) return;
  if (t.dataset.add) addToCart(t.dataset.add);
  else if (t.dataset.wish) toggleWish(t.dataset.wish);
  else if (t.dataset.q) setQty(t.dataset.q, (cart[t.dataset.q] || 0) + +t.dataset.d);
  else if (t.dataset.rm) setQty(t.dataset.rm, 0);
  else if (t.hasAttribute('data-menu-toggle')) {
    const open = document.body.classList.toggle('menu-open'); t.setAttribute('aria-expanded', open);
  } else if (t.hasAttribute('data-search-toggle')) {
    const s = $('.searchbar'); s.classList.toggle('open'); if (s.classList.contains('open')) $('input', s).focus();
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { document.body.classList.remove('menu-open'); $('.searchbar')?.classList.remove('open'); } });
$('.searchbar form')?.addEventListener('submit', e => {
  e.preventDefault(); const q = $('input', e.target).value.trim();
  location.href = 'shop.html' + (q ? '?q=' + encodeURIComponent(q) : '');
});
$$('.menu a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));

renderGrids(); renderProduct(); renderCart(); renderCheckout(); initContact(); updateCount();
const sq = new URLSearchParams(location.search).get('q');
if (sq && $('#shop-q')) $('#shop-q').textContent = 'Results for “' + sq + '”';

/* embedded images (images.js): works even without an assets folder */
$$('img[src^="assets/images/"]').forEach(i => { const k = i.getAttribute('src'); if (IMGS[k]) { i.removeAttribute('onerror'); i.src = IMGS[k]; } });
$$('[style*="assets/images/"]').forEach(e => e.setAttribute('style', e.getAttribute('style').replace(/assets\/images\/[\w-]+\.(jpg|png)/g, k => IMGS[k] || k)));
