/* ============================================
   BuildCore — Main JavaScript
   Features: Cart, Typing Effect, Scroll Reveal,
   Particles, Filters, Form Validation, Navbar
   ============================================ */

// ──────────────────────────────────────────────
// PRODUCT DATA
// ──────────────────────────────────────────────
const allProducts = [
  // Cement
  { id: 3, name: "Ambuja Plus Cement", category: "cement", price: 370, desc: "Water-resistant cement ideal for all construction conditions.", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80" },

  // Steel
  { id: 5, name: "JSW NeoSteel 600", category: "steel", price: 6200, desc: "Corrosion-resistant TMT rebars for coastal construction.", img: "https://images.unsplash.com/photo-1567789884554-0b844b597180?w=400&q=80" },
  { id: 6, name: "SAIL TMT Fe-500", category: "steel", price: 5500, desc: "Reliable TMT bars with superior weldability.", img: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=400&q=80" },

  // Bricks
  { id: 7, name: "Red Clay Bricks (1000 pcs)", category: "bricks", price: 7500, desc: "Traditional kiln-fired clay bricks for walls.", img: "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=400&q=80" },

  // Tiles
  { id: 9, name: "Italian Marble Floor Tiles", category: "tiles", price: 120, desc: "Premium polished marble tiles — per sq. ft.", img: "https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=400&q=80" },
  { id: 10, name: "Ceramic Wall Tiles (Box)", category: "tiles", price: 850, desc: "Designer 12×18 ceramic tiles for kitchens & bathrooms.", img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80" },
  { id: 11, name: "Vitrified Floor Tiles", category: "tiles", price: 95, desc: "Anti-skid nano-polished vitrified tiles — per sq. ft.", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&q=80" },

  // Paint
  { id: 12, name: "Asian Royale Luxury Emulsion", category: "paint", price: 2800, desc: "Washable interior paint with silk-smooth finish (4L).", img: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&q=80" },
  { id: 13, name: "Berger WeatherCoat", category: "paint", price: 3200, desc: "Long-lasting exterior paint with anti-algal formula (4L).", img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&q=80" },


  // Plumbing
  { id: 15, name: "Astral CPVC Pipe Set", category: "plumbing", price: 1200, desc: "Hot & cold water CPVC pipes — complete fitting set.", img: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&q=80" },
  { id: 16, name: "Jaquar Faucet — Aria Series", category: "plumbing", price: 4500, desc: "Chrome-plated single-lever basin mixer faucet.", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&q=80" },

  // Tools
  { id: 17, name: "Bosch Drill Machine", category: "tools", price: 3500, desc: "13mm impact drill with variable speed & reverse.", img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&q=80" },
  { id: 18, name: "Stanley 45-Piece Tool Kit", category: "tools", price: 2800, desc: "Essential hand tools set for construction & repair.", img: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=400&q=80" },
  { id: 19, name: "Mason's Level & Trowel Set", category: "tools", price: 950, desc: "Professional spirit level + stainless steel trowels.", img: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&q=80" },
];

// Featured products (shown on homepage)
const featuredIds = [9, 12, 17, 7];

// ──────────────────────────────────────────────
// CART STATE
// ──────────────────────────────────────────────
let cartCount = parseInt(localStorage.getItem('buildcore_cart') || '0');

function updateCartUI() {
  document.querySelectorAll('#cartCount').forEach(el => {
    el.textContent = cartCount;
  });
  localStorage.setItem('buildcore_cart', cartCount);
}

function addToCart(btn) {
  cartCount++;
  updateCartUI();
  // Button feedback
  btn.textContent = '✓ Added';
  btn.classList.add('added');
  setTimeout(() => {
    btn.textContent = 'Add to Cart';
    btn.classList.remove('added');
  }, 1200);
}

// ──────────────────────────────────────────────
// RENDER PRODUCT CARDS
// ──────────────────────────────────────────────
function renderProducts(containerId, products) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  grid.innerHTML = '';
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card reveal';
    card.setAttribute('data-category', p.category);
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" class="product-img" loading="lazy" />
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <div class="product-bottom">
          <span class="price">₹${p.price.toLocaleString('en-IN')}</span>
          <button class="btn-add-cart" onclick="addToCart(this)">Add to Cart</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
  // Re-init scroll reveal for new cards
  initScrollReveal();
}

// ──────────────────────────────────────────────
// CATEGORY FILTER (Products page)
// ──────────────────────────────────────────────
function initFilters() {
  const filterBar = document.getElementById('filterBar');
  if (!filterBar) return;
  const buttons = filterBar.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter');
      const filtered = cat === 'all'
        ? allProducts
        : allProducts.filter(p => p.category === cat);
      renderProducts('productsGrid', filtered);
    });
  });
}

// ──────────────────────────────────────────────
// TYPING EFFECT (Home hero)
// ──────────────────────────────────────────────
function initTypingEffect() {
  const el = document.getElementById('typed-text');
  if (!el) return;
  const words = ['BuildCore.', 'Build Dreams.', 'Build Legacy.'];
  let wordIdx = 0, charIdx = 0, isDeleting = false;
  function type() {
    const current = words[wordIdx];
    if (isDeleting) {
      el.textContent = current.substring(0, charIdx--);
    } else {
      el.textContent = current.substring(0, charIdx++);
    }
    let speed = isDeleting ? 50 : 100;
    if (!isDeleting && charIdx === current.length + 1) {
      speed = 1800; // Pause at end
      isDeleting = true;
    }
    if (isDeleting && charIdx < 0) {
      isDeleting = false;
      wordIdx = (wordIdx + 1) % words.length;
      speed = 400;
    }
    setTimeout(type, speed);
  }
  type();
}

// ──────────────────────────────────────────────
// FLOATING PARTICLES (Home hero)
// ──────────────────────────────────────────────
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = 4 + Math.random() * 8 + 's';
    p.style.animationDelay = Math.random() * 6 + 's';
    p.style.width = p.style.height = 3 + Math.random() * 6 + 'px';
    container.appendChild(p);
  }
}

// ──────────────────────────────────────────────
// SCROLL REVEAL
// ──────────────────────────────────────────────
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal:not(.active)');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  reveals.forEach(el => observer.observe(el));
}

// ──────────────────────────────────────────────
// STICKY NAVBAR
// ──────────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Hamburger toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }
}

// ──────────────────────────────────────────────
// CONTACT FORM VALIDATION
// ──────────────────────────────────────────────
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // Name
    const name = document.getElementById('name');
    toggleError(name, name.value.trim().length < 2, 'nameError');
    if (name.value.trim().length < 2) valid = false;

    // Email
    const email = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    toggleError(email, !emailRegex.test(email.value), 'emailError');
    if (!emailRegex.test(email.value)) valid = false;

    // Phone
    const phone = document.getElementById('phone');
    const phoneClean = phone.value.replace(/\s/g, '');
    toggleError(phone, !/^\d{10}$/.test(phoneClean), 'phoneError');
    if (!/^\d{10}$/.test(phoneClean)) valid = false;

    // Message
    const message = document.getElementById('message');
    toggleError(message, message.value.trim().length < 5, 'messageError');
    if (message.value.trim().length < 5) valid = false;

    if (valid) {
      form.reset();
      document.getElementById('formSuccess').classList.add('show');
      // Clear all error states
      form.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
      setTimeout(() => {
        document.getElementById('formSuccess').classList.remove('show');
      }, 5000);
    }
  });

  // Animated focus labels
  form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('focus', () => {
      input.closest('.form-group').querySelector('label').style.color = '#ff6b2b';
    });
    input.addEventListener('blur', () => {
      input.closest('.form-group').querySelector('label').style.color = '';
    });
  });
}

function toggleError(input, hasError, errorId) {
  const group = input.closest('.form-group');
  if (hasError) {
    group.classList.add('error');
  } else {
    group.classList.remove('error');
  }
}

// ──────────────────────────────────────────────
// INIT ON DOM READY
// ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();
  initNavbar();
  initTypingEffect();
  initParticles();
  initScrollReveal();
  initFilters();
  initContactForm();

  // Render featured products on homepage
  const featuredProducts = allProducts.filter(p => featuredIds.includes(p.id));
  renderProducts('featuredGrid', featuredProducts);

  // Render all products on products page
  renderProducts('productsGrid', allProducts);
});
