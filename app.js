// ===== PRODUCT DATA =====
const products = [
  { id: 1, name: "AlphaFit Whey Protein Isolate", price: 1999, original: 2499, category: "protein", img: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&q=80", badge: "BESTSELLER", rating: 4.8, reviews: 2341, desc: "Ultra-pure whey isolate with 27g protein per serving. Zero sugar, zero fat. Ideal post-workout." },
  { id: 2, name: "AlphaFit Mass Gainer Pro", price: 2299, original: 2999, category: "mass", img: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=400&q=80", badge: "HOT", rating: 4.6, reviews: 1876, desc: "High-calorie mass gainer with 1250 kcal per serving. Packed with complex carbs and protein." },
  { id: 3, name: "AlphaFit Creatine Monohydrate", price: 1299, original: 1699, category: "recovery", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", badge: "NEW", rating: 4.9, reviews: 3102, desc: "Micronized creatine for explosive strength and power. 5g per serving, unflavored." },
  { id: 4, name: "AlphaFit Pre-Workout Blast", price: 1499, original: 1999, category: "preworkout", img: "https://images.unsplash.com/photo-1546483875-ad9014c88eba?w=400&q=80", badge: "HOT", rating: 4.7, reviews: 1543, desc: "Explosive energy formula with caffeine, beta-alanine & citrulline. Train harder, longer." },
  { id: 5, name: "AlphaFit BCAA Recovery", price: 1099, original: 1499, category: "recovery", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80", badge: null, rating: 4.5, reviews: 987, desc: "2:1:1 BCAA ratio for muscle recovery and endurance. Refreshing fruit punch flavor." },
  { id: 6, name: "AlphaFit Fat Burner", price: 1199, original: 1599, category: "fatburner", img: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=400&q=80", badge: "SALE", rating: 4.4, reviews: 765, desc: "Thermogenic fat burner with green tea extract, L-carnitine & CLA. Shred faster." },
  { id: 7, name: "AlphaFit Multivitamin", price: 999, original: 1299, category: "vitamins", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80", badge: null, rating: 4.6, reviews: 1234, desc: "Complete daily multivitamin with 25+ essential vitamins and minerals for peak performance." },
  { id: 8, name: "AlphaFit Energy Booster", price: 1399, original: 1799, category: "preworkout", img: "https://images.unsplash.com/photo-1622484212850-eb596d769edc?w=400&q=80", badge: "NEW", rating: 4.5, reviews: 654, desc: "Natural energy blend with ashwagandha, ginseng & B-vitamins. Sustained energy all day." },
];

const reviews = [
  { name: "Rahul Sharma", location: "Mumbai", avatar: "R", rating: 5, product: "Whey Protein Isolate", text: "AlphaFit Whey Protein helped me improve my recovery and strength significantly. Best protein I've ever used!" },
  { name: "Priya Mehta", location: "Delhi", avatar: "P", rating: 5, product: "Fat Burner", text: "Lost 6kg in 2 months with AlphaFit Fat Burner combined with my workout. Absolutely love the results!" },
  { name: "Arjun Singh", location: "Bangalore", avatar: "A", rating: 5, product: "Pre-Workout Blast", text: "The Pre-Workout Blast is insane! Incredible pump and energy. I can push through every session now." },
  { name: "Neha Gupta", location: "Pune", avatar: "N", rating: 4, product: "BCAA Recovery", text: "Great taste and my muscle soreness has reduced a lot. Recovering faster between sessions now." },
  { name: "Vikram Patel", location: "Ahmedabad", avatar: "V", rating: 5, product: "Mass Gainer Pro", text: "Gained 4kg of lean mass in 6 weeks. The Mass Gainer Pro mixes well and tastes amazing." },
  { name: "Ananya Roy", location: "Kolkata", avatar: "A", rating: 5, product: "Creatine Monohydrate", text: "Pure creatine, no fillers. My strength on bench press went up by 15kg in just one month!" },
];

// ===== CART STATE =====
let cart = [];

// ===== HELPERS =====
function stars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  let s = '';
  for (let i = 0; i < full; i++) s += '<i class="fas fa-star"></i>';
  if (half) s += '<i class="fas fa-star-half-alt"></i>';
  return s;
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function formatPrice(p) { return '₹' + p.toLocaleString('en-IN'); }

// ===== RENDER PRODUCTS =====
function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  grid.innerHTML = filtered.map(p => `
    <div class="product-card fade-in" data-category="${p.category}">
      ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      <div class="product-img"><img src="${p.img}" alt="${p.name}" loading="lazy" /></div>
      <div class="product-body">
        <p class="product-category">${p.category.toUpperCase()}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-rating">
          <span class="stars">${stars(p.rating)}</span>
          <span class="rating-count">${p.rating} (${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-footer">
          <div class="product-price">
            <span class="original">${formatPrice(p.original)}</span>
            ${formatPrice(p.price)}
          </div>
          <button class="add-to-cart" onclick="addToCart(${p.id})">
            <i class="fas fa-cart-plus"></i> Add
          </button>
        </div>
      </div>
    </div>
  `).join('');
  observeFadeIns();
}

// ===== RENDER SLIDER =====
function renderSlider() {
  const track = document.getElementById('sliderTrack');
  const dotsEl = document.getElementById('sliderDots');
  const best = products.filter(p => p.badge === 'BESTSELLER' || p.rating >= 4.7);
  track.innerHTML = best.map(p => `
    <div class="slider-card">
      <div class="product-img"><img src="${p.img}" alt="${p.name}" loading="lazy" /></div>
      <div class="product-body">
        <p class="product-category">${p.category.toUpperCase()}</p>
        <h3 class="product-name" style="font-size:15px">${p.name}</h3>
        <div class="product-rating" style="margin-bottom:12px">
          <span class="stars">${stars(p.rating)}</span>
          <span class="rating-count">${p.rating}</span>
        </div>
        <div class="product-footer">
          <div class="product-price" style="font-size:1.3rem">${formatPrice(p.price)}</div>
          <button class="add-to-cart" onclick="addToCart(${p.id})">Add</button>
        </div>
      </div>
    </div>
  `).join('');
  dotsEl.innerHTML = best.map((_, i) => `<div class="dot ${i === 0 ? 'active' : ''}" data-i="${i}"></div>`).join('');
  dotsEl.querySelectorAll('.dot').forEach(d => d.addEventListener('click', () => goToSlide(+d.dataset.i)));
}

let sliderIndex = 0;
function goToSlide(i) {
  const track = document.getElementById('sliderTrack');
  const cards = track.querySelectorAll('.slider-card');
  const cardW = cards[0] ? cards[0].offsetWidth + 24 : 304;
  const max = Math.max(0, cards.length - Math.floor(track.parentElement.offsetWidth / cardW));
  sliderIndex = Math.max(0, Math.min(i, max));
  track.style.transform = `translateX(-${sliderIndex * cardW}px)`;
  document.querySelectorAll('.dot').forEach((d, idx) => d.classList.toggle('active', idx === sliderIndex));
}

// ===== RENDER REVIEWS =====
function renderReviews() {
  document.getElementById('reviewsGrid').innerHTML = reviews.map(r => `
    <div class="review-card fade-in">
      <div class="review-stars">${'<i class="fas fa-star"></i>'.repeat(r.rating)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="reviewer">
        <div class="reviewer-avatar">${r.avatar}</div>
        <div class="reviewer-info">
          <h5>${r.name}</h5>
          <p>${r.location} · ${r.product}</p>
        </div>
      </div>
    </div>
  `).join('');
  observeFadeIns();
}

// ===== CART =====
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) { existing.qty++; }
  else { cart.push({ ...product, qty: 1 }); }
  updateCart();
  showToast(`✅ ${product.name} added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCart();
}

function updateCart() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById('cartCount').textContent = count;
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    footerEl.style.display = 'none';
  } else {
    itemsEl.innerHTML = cart.map(c => `
      <div class="cart-item">
        <div class="cart-item-img"><img src="${c.img}" alt="${c.name}" style="width:100%;height:100%;object-fit:cover;border-radius:8px" /></div>
        <div class="cart-item-info">
          <h5>${c.name}</h5>
          <p>${formatPrice(c.price)} × ${c.qty}</p>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${c.id})"><i class="fas fa-trash"></i></button>
      </div>
    `).join('');
    footerEl.style.display = 'block';
    document.getElementById('cartTotal').textContent = formatPrice(total);
  }
}

// ===== FILTER =====
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(btn.dataset.filter);
  });
});

// Category cards filter
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', e => {
    e.preventDefault();
    const filter = card.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.filter === filter);
    });
    renderProducts(filter);
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

document.getElementById('searchToggle').addEventListener('click', () => {
  document.getElementById('searchBar').classList.toggle('open');
  if (document.getElementById('searchBar').classList.contains('open')) {
    document.getElementById('searchInput').focus();
  }
});

document.getElementById('searchBtn').addEventListener('click', doSearch);
document.getElementById('searchInput').addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });

function doSearch() {
  const q = document.getElementById('searchInput').value.toLowerCase().trim();
  if (!q) return;
  const match = products.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  const grid = document.getElementById('productsGrid');
  if (match.length === 0) {
    grid.innerHTML = '<p style="color:var(--gray);text-align:center;grid-column:1/-1;padding:40px">No products found for "' + q + '"</p>';
  } else {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('[data-filter="all"]').classList.add('active');
    grid.innerHTML = match.map(p => `
      <div class="product-card fade-in" data-category="${p.category}">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <div class="product-img">${p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy" />` : ''}</div>
        <div class="product-body">
          <p class="product-category">${p.category.toUpperCase()}</p>
          <h3 class="product-name">${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="product-rating">
            <span class="stars">${stars(p.rating)}</span>
            <span class="rating-count">${p.rating} (${p.reviews.toLocaleString()})</span>
          </div>
          <div class="product-footer">
            <div class="product-price">
              <span class="original">${formatPrice(p.original)}</span>
              ${formatPrice(p.price)}
            </div>
            <button class="add-to-cart" onclick="addToCart(${p.id})">
              <i class="fas fa-cart-plus"></i> Add
            </button>
          </div>
        </div>
      </div>
    `).join('');
    observeFadeIns();
  }
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  document.getElementById('searchBar').classList.remove('open');
}

// ===== CART SIDEBAR =====
document.getElementById('cartToggle').addEventListener('click', () => {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
});
document.getElementById('closeCart').addEventListener('click', closeCartFn);
document.getElementById('cartOverlay').addEventListener('click', closeCartFn);
function closeCartFn() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

// ===== SLIDER CONTROLS =====
document.getElementById('sliderNext').addEventListener('click', () => goToSlide(sliderIndex + 1));
document.getElementById('sliderPrev').addEventListener('click', () => goToSlide(sliderIndex - 1));

// Auto-slide
setInterval(() => {
  const track = document.getElementById('sliderTrack');
  const cards = track.querySelectorAll('.slider-card');
  const cardW = cards[0] ? cards[0].offsetWidth + 24 : 304;
  const max = Math.max(0, cards.length - Math.floor(track.parentElement.offsetWidth / cardW));
  goToSlide(sliderIndex >= max ? 0 : sliderIndex + 1);
}, 4000);

// ===== NEWSLETTER =====
document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  showToast('🎉 Subscribed! Welcome to AlphaFit family.');
  e.target.reset();
});

// ===== INTERSECTION OBSERVER =====
function observeFadeIns() {
  const els = document.querySelectorAll('.fade-in:not(.visible)');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// Add fade-in to static sections
document.querySelectorAll('.benefit-card, .cat-card, .section-header').forEach(el => el.classList.add('fade-in'));

// ===== INIT =====
renderProducts();
renderSlider();
renderReviews();
observeFadeIns();
