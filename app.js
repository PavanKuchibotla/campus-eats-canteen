const MENU = [
    // ── BREAKFAST ────────────────────────────────────────────────
    { id: 1, name: "Idli", category: "Breakfast", price: 30, isVeg: true, rating: 4.5, badge: "Bestseller", emoji: "🫓", description: "Pillowy soft steamed rice cakes with fluffy texture. Served with sambar & three chutneys — coconut, tomato & mint.", image: "images/Idli.jpg" },
    { id: 2, name: "Plain Dosa", category: "Breakfast", price: 35, isVeg: true, rating: 4.4, badge: null, emoji: "🫔", description: "Paper-thin crispy golden crepe from fermented batter. Pure, simple and perfectly satisfying with sambar & chutney.", image: "images/plain dosa.png" },
    { id: 3, name: "Masala Dosa", category: "Breakfast", price: 55, isVeg: true, rating: 4.8, badge: "❤️ Favourite", emoji: "🌯", description: "The icon of South Indian breakfasts — crispy dosa rolled around spiced potato masala. Served with sambar & 2 chutneys.", image: "images/Masala Dosa.jpg" },
    { id: 4, name: "Kaaram Dosa", category: "Breakfast", price: 50, isVeg: true, rating: 4.6, badge: "🌶 Spicy", emoji: "🔥", description: "Bold Andhra-style dosa slathered with fiery red chutney. For brave hearts who love their breakfast with a punch!", image: "images/Kaaram Dosa.jpg" },
    { id: 5, name: "Onion Dosa", category: "Breakfast", price: 45, isVeg: true, rating: 4.3, badge: null, emoji: "🧅", description: "Crispy golden dosa scattered with sautéed onions, green chilies and fragrant curry leaves. Simple and satisfying.", image: "images/Onion Dosa .jpg" },
    { id: 6, name: "Poori", category: "Breakfast", price: 40, isVeg: true, rating: 4.5, badge: null, emoji: "🫓", description: "Two perfectly puffed golden fried breads served alongside a comforting spiced potato curry. A breakfast classic.", image: "images/Poori.jpg" },
    { id: 7, name: "Mysore Bonda", category: "Breakfast", price: 30, isVeg: true, rating: 4.2, badge: "Crispy", emoji: "🔵", description: "Fluffy round urad dal fritters with ginger, pepper & curry leaves. Crispy outside, cloud-soft inside. Perfect with chutney.", image: "images/Mysore Bonda.jpg" },
    // ── LUNCH ────────────────────────────────────────────────────
    { id: 8, name: "Veg Meals", category: "Lunch", price: 80, isVeg: true, rating: 4.7, badge: "🌟 Value", emoji: "🍱", description: "A wholesome South Indian thali feast — steamed rice, piping sambar, rasam, 2 seasonal curries, papad, pickle & payasam.", image: "images/Veg Meals.jpg" },
    { id: 9, name: "Chicken Curry Rice", category: "Lunch", price: 110, isVeg: false, rating: 4.8, badge: "🔥 Hot Pick", emoji: "🍗", description: "Slow-cooked tender chicken in a rich, spiced gravy ladled generously over steamed rice. Homestyle comfort at its best.", image: "images/Chicken Curry Rice.jpg" },
    { id: 10, name: "Paneer Pulao", category: "Lunch", price: 95, isVeg: true, rating: 4.5, badge: null, emoji: "🧀", description: "Fragrant long-grain basmati rice cooked with golden paneer cubes, whole spices and caramelized onions. Gentle and aromatic.", image: "images/Panneer Pulav .jpg" },
    { id: 11, name: "Egg Fried Rice", category: "Lunch", price: 90, isVeg: false, rating: 4.6, badge: null, emoji: "🍳", description: "Wok-tossed rice with fluffy scrambled eggs, spring onions, a splash of soy and a hint of chili. Quick, satisfying, delicious.", image: "images/Egg Fried Rice.png" },
    { id: 12, name: "Chicken Biryani", category: "Lunch", price: 130, isVeg: false, rating: 4.9, badge: "⭐ Top Rated", emoji: "🍛", description: "Slow dum-cooked aromatic biryani — marinated chicken, saffron-kissed basmati, crispy fried onions, served with cooling raita.", image: "images/Chicken Biryani.jpg" },
    // ── SNACKS ────────────────────────────────────────────────────
    { id: 13, name: "Aloo Samosa", category: "Snacks", price: 15, isVeg: true, rating: 4.5, badge: "Crispy", emoji: "🔺", description: "Golden triangular pastry packed with spiced potato and peas. The ultimate chai-time companion. Crispy every single time.", image: "images/Aaloo Samosa.png" },
    { id: 14, name: "Onion Samosa", category: "Snacks", price: 15, isVeg: true, rating: 4.3, badge: null, emoji: "🧅", description: "Crunchy flaky pastry filled with sweet caramelized onions, herbs and spices. Light yet deeply satisfying.", image: "images/Onion Samosa.png" },
    { id: 15, name: "Corn Samosa", category: "Snacks", price: 18, isVeg: true, rating: 4.4, badge: "✨ New", emoji: "🌽", description: "A delightful twist — sweet corn mixed with cheese and mild spices tucked inside a perfectly golden flaky crust.", image: "images/Corn Samosa.jpg" },
    { id: 16, name: "Veg Puff", category: "Snacks", price: 20, isVeg: true, rating: 4.3, badge: null, emoji: "🥐", description: "Buttery, flaky puff pastry layers encasing a warmly spiced mixed vegetable filling. Fresh from the oven, always.", image: "images/Veg Puff.png" },
    { id: 17, name: "Egg Puff", category: "Snacks", price: 25, isVeg: false, rating: 4.6, badge: "Popular", emoji: "🥚", description: "A soft boiled egg nestled in spiced masala, all wrapped up in crispy golden layered puff pastry. Beautifully indulgent.", image: "images/Egg Puff.jpg" },
    { id: 18, name: "Chips", category: "Snacks", price: 20, isVeg: true, rating: 4.1, badge: null, emoji: "🥔", description: "Thin-sliced crispy potato chips dusted with tangy chaat masala. The perfect crunchy snack between classes.", image: "images/Chips.jpg" },
    { id: 19, name: "Burger", category: "Snacks", price: 70, isVeg: false, rating: 4.7, badge: "😍 Must Try", emoji: "🍔", description: "A proper burger — juicy chicken patty, crisp lettuce, melted cheese and our secret sauce, all in a soft toasted brioche bun.", image: "images/Burger.jpg" },
];

let cart = [];
let currentCategory = 'Breakfast';
let adminClicks = 0;
let adminClickTimer = null;
let currentTrackingOrder = null;
let trackerInterval = null;
let timerInterval = null;

// Per-item prep times in minutes (0 = no timer for snacks)
const PREP_TIMES = {
  'Idli': 5, 'Plain Dosa': 5, 'Masala Dosa': 5,
  'Kaaram Dosa': 5, 'Onion Dosa': 5, 'Poori': 7, 'Mysore Bonda': 7,
  'Veg Meals': 12, 'Chicken Curry Rice': 13, 'Paneer Pulao': 14,
  'Egg Fried Rice': 13, 'Chicken Biryani': 15
};

// Returns max prep time in seconds for a cart snapshot, or 0 for snacks-only
function calcOrderDuration(cartItems) {
  let maxMins = 0;
  for (const c of cartItems) {
    const t = PREP_TIMES[c.name];
    if (t && t > maxMins) maxMins = t;
  }
  return maxMins * 60; // seconds
}

// Audio Context for beep
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playBeep() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(800, audioCtx.currentTime);
    osc.type = 'sine';
    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.5, audioCtx.currentTime + 0.05);
    gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.3);
    osc.start(audioCtx.currentTime);
    osc.stop(audioCtx.currentTime + 0.3);
}

// ── INIT & LOADER ────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
    // Floating loader emojis
    const emojis = ['🫓', '🍳', '🥐', '🌯', '🍔', '🥗'];
    const loaderEmojis = document.getElementById('loader-emojis');
    for (let i = 0; i < 15; i++) {
        const span = document.createElement('span');
        span.className = 'float-emoji';
        span.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        span.style.left = Math.random() * 100 + '%';
        span.style.top = (50 + Math.random() * 50) + '%';
        loaderEmojis.appendChild(span);
        gsap.to(span, {
            y: -300 - Math.random() * 200,
            x: -50 + Math.random() * 100,
            opacity: Math.random() * 0.5 + 0.2,
            duration: 2 + Math.random() * 2,
            ease: "power1.inOut",
            repeat: -1,
            yoyo: false
        });
    }

    const tlLoader = gsap.timeline();
    tlLoader.to('#loader-emoji', { scale: 1.1, rotation: 360, duration: 2.8, ease: "power1.inOut" }, 0);
    tlLoader.to('#loader-progress', { width: '100%', duration: 2.5, ease: "power2.inOut" }, 0);

    setTimeout(() => {
        document.getElementById('loader-text').innerText = "Warming up fresh food... 🌿";
        gsap.fromTo('#loader-text', { opacity: 0 }, { opacity: 1, duration: 0.5 });
    }, 1000);
    setTimeout(() => {
        document.getElementById('loader-text').innerText = "Almost there! ☀️";
        gsap.fromTo('#loader-text', { opacity: 0 }, { opacity: 1, duration: 0.5 });
    }, 2000);

    setTimeout(() => {
        gsap.to('#loader', {
            opacity: 0,
            duration: 0.8,
            onComplete: () => {
                document.getElementById('loader').style.display = 'none';
                initHeroAnimations();
            }
        });
    }, 2800);

    renderMenu();
    updateCartUI();
    initThreeJS();

    // Check for active order or past orders
    const myHistory = JSON.parse(localStorage.getItem('myOrderHistory') || '[]');
    const active = myHistory.find(o => o.status !== 'completed');
    if(active) {
        currentTrackingOrder = active;
        startTrackerPolling();
    }
    renderPastOrders();
});

// Navbar Scroll Morph
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
});

// Theme Toggle (Warm Dark Mode)
const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', () => {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');

    gsap.to(themeBtn, {
        rotation: "+=360",
        scale: 0.5,
        duration: 0.2,
        yoyo: true,
        repeat: 1,
        onRepeat: () => {
            themeBtn.innerText = isDark ? '☀️' : '🌙';
        }
    });

    if (!isDark) {
        // change threejs lights for dark mode
        scene.background = null;
        ambientLight.intensity = 0.4;
        ambientLight.color.setHex(0xFFE8C4);
        sunLight.intensity = 0.5;
    } else {
        // revert to warm light
        ambientLight.intensity = 0.9;
        ambientLight.color.setHex(0xFFF5E4);
        sunLight.intensity = 2.0;
    }
});

// Hover gentle tilt util
function initCardTilt() {
    document.querySelectorAll('.food-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
            card.style.transform = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg) translateY(-6px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(600px) rotateX(0) rotateY(0) translateY(0)`;
        });
        card.addEventListener('mouseenter', () => {
            gsap.to(card, { y: -6, duration: 0.35, ease: 'power2.out', boxShadow: '0 16px 48px rgba(255,149,0,0.18), 0 4px 12px rgba(0,0,0,0.08)' });
            const img = card.querySelector('.food-img');
            gsap.to(img, { scale: 1.05, duration: 0.4, ease: 'power2.out' });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, { y: 0, duration: 0.35, boxShadow: 'var(--shadow-card)' });
            const img = card.querySelector('.food-img');
            gsap.to(img, { scale: 1.0, duration: 0.4 });
        });
    });
}

// Render Menu
function renderMenu() {
    const grid = document.getElementById('menu-grid');
    grid.innerHTML = '';
    const items = MENU.filter(m => m.category === currentCategory);

    items.forEach((item, index) => {
        const el = document.createElement('div');
        el.className = 'food-card';
        el.innerHTML = `
            <div class="food-image-container" onclick="openModal(${item.id})">
                <img src="${item.image}" class="food-img" alt="${item.name}">
                ${item.badge ? `<div class="card-badge">${item.badge}</div>` : ''}
            </div>
            <div class="food-info">
                <div class="food-meta">
                    <div class="veg-indicator ${item.isVeg ? '' : 'non-veg'}"></div>
                    <div class="food-rating">⭐ ${item.rating}</div>
                </div>
                <div class="food-name">${item.name}</div>
                <div class="food-desc">${item.description}</div>
                <div class="food-footer">
                    <div class="food-price">₹${item.price}</div>
                    <button class="add-btn" onclick="addToCartEvent(event, ${item.id})">
                        Add <span style="font-size:12px;">🛒</span>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(el);

        gsap.from(el, {
            y: 40, opacity: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: "back.out(1.5)"
        });
    });

    initCardTilt();
}

// Category Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentCategory = e.target.getAttribute('data-category');
        renderMenu();
    });
});

// Toast
function showToast(msg, icon = '✨') {
    const toast = document.getElementById('toast');
    document.getElementById('toast-icon').innerText = icon;
    document.getElementById('toast-msg').innerText = msg;
    toast.classList.add('active');
    setTimeout(() => { toast.classList.remove('active'); }, 3000);
}

// Add to Cart Logic with Orb
function addToCartEvent(e, id) {
    if (e) e.stopPropagation();
    addToCart(id, 1);

    if (e && e.target) {
        const btn = e.target.closest('.add-btn');
        if (btn) {
            btn.style.background = 'var(--mint-fresh)';
            btn.innerHTML = '✓ Added!';
            setTimeout(() => {
                btn.style.background = '';
                btn.innerHTML = 'Add <span style="font-size:12px;">🛒</span>';
            }, 1000);
        }

        // Flying Orb
        const rect = btn.getBoundingClientRect();
        const orb = document.createElement('div');
        orb.className = 'flying-orb';
        orb.style.left = rect.left + 'px';
        orb.style.top = rect.top + 'px';
        document.body.appendChild(orb);

        const cartBtn = document.getElementById('cart-btn');
        const cartRect = cartBtn.getBoundingClientRect();

        gsap.to(orb, {
            x: cartRect.left - rect.left + 10,
            y: cartRect.top - rect.top + 10,
            duration: 0.9,
            ease: "back.in(1.2)",
            onComplete: () => {
                orb.remove();
                gsap.fromTo(cartBtn, { scale: 1.2 }, { scale: 1, duration: 0.3, ease: "power2.out" });
            }
        });
    }

    const item = MENU.find(m => m.id === id);
    showToast(`${item.name} added! 🎉`);
}

function addToCart(id, qty = 1) {
    const existing = cart.find(c => c.id === id);
    if (existing) existing.qty += qty;
    else {
        const menuObj = MENU.find(m => m.id === id);
        cart.push({ ...menuObj, qty });
    }
    updateCartUI();
}

function updateCartQty(id, change) {
    const item = cart.find(c => c.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
        updateCartUI();
    }
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    updateCartUI();
}

function updateCartUI() {
    const cartItems = document.getElementById('cart-items');
    const badge = document.getElementById('cart-badge');
    const totalQty = cart.reduce((acc, c) => acc + c.qty, 0);
    badge.innerText = totalQty;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-emoji">🍽️</div>
                <h4>Your cart is empty</h4>
                <p>Add something delicious!</p>
                <button class="btn-primary" onclick="document.getElementById('cart-close').click(); document.getElementById('menu').scrollIntoView({behavior:'smooth'})">Browse Menu →</button>
            </div>
        `;
        document.getElementById('cart-subtotal').innerText = '₹0';
        document.getElementById('cart-tax').innerText = '₹0';
        document.getElementById('cart-total').innerText = '0';
        return;
    }

    cartItems.innerHTML = '';
    let subtotal = 0;
    cart.forEach(c => {
        subtotal += c.price * c.qty;
        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
            <img src="${c.image}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-name">${c.name}</div>
                <div class="cart-item-price">₹${c.price}</div>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="updateCartQty(${c.id}, -1)">−</button>
                <span style="font-family:'Space Mono'; font-size:14px; font-weight:700;">${c.qty}</span>
                <button class="qty-btn" onclick="updateCartQty(${c.id}, 1)">+</button>
            </div>
            <button class="cart-item-del" onclick="removeFromCart(${c.id})">🗑</button>
        `;
        cartItems.appendChild(el);
    });

    const tax = Math.round(subtotal * 0.05);
    const fee = 5;
    const total = subtotal + tax + fee;

    animateCounter('cart-subtotal', subtotal);
    animateCounter('cart-tax', tax);
    animateCounter('cart-total', total, false); // no ₹ preset
    document.getElementById('pay-total').innerText = total;
}

function animateCounter(id, targetVal, prefix = true) {
    const el = document.getElementById(id);
    const current = parseInt(el.innerText.replace(/\D/g, '')) || 0;
    gsap.to({ val: current }, {
        val: targetVal,
        duration: 0.5,
        roundProps: "val",
        onUpdate: function () {
            el.innerText = `${prefix ? '₹' : ''}${this.targets()[0].val}`;
        }
    });
}

// Cart Drawer Toggles
document.getElementById('cart-btn').addEventListener('click', () => {
    document.getElementById('cart-drawer').classList.add('active');
    document.getElementById('cart-overlay').classList.add('active');
});
document.getElementById('cart-close').addEventListener('click', () => {
    document.getElementById('cart-drawer').classList.remove('active');
    document.getElementById('cart-overlay').classList.remove('active');
});
document.getElementById('cart-overlay').addEventListener('click', () => {
    document.getElementById('cart-drawer').classList.remove('active');
    document.getElementById('cart-overlay').classList.remove('active');
});

// Modal Logic
let modalItemId = null;
let modalQty = 1;

function openModal(id) {
    const item = MENU.find(m => m.id === id);
    if (!item) return;
    modalItemId = id;
    modalQty = 1;

    document.getElementById('modal-img').src = item.image;
    document.getElementById('modal-name').innerText = item.name;
    document.getElementById('modal-desc').innerText = item.description;

    document.getElementById('modal-badge').innerText = item.badge || item.category;
    document.getElementById('modal-badge').style.display = item.badge ? 'inline-block' : 'none';

    const vegEl = document.getElementById('modal-veg');
    vegEl.className = 'veg-indicator ' + (item.isVeg ? '' : 'non-veg');

    document.getElementById('modal-rating-text').innerText = `(${item.rating} · 124 reviews)`;

    updateModalPrice();

    const overlay = document.getElementById('food-modal-overlay');
    overlay.classList.add('active');
    gsap.fromTo('#food-modal', { scale: 0.88, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.5)" });

    // Handle 3D canvas visibility config
    document.getElementById('modal-img').style.opacity = 1;
    document.getElementById('modal-3d-canvas').style.opacity = 0;
    sceneObjectConfig(item.name); // match object to food type in three.js
}
document.getElementById('modal-close').addEventListener('click', () => {
    gsap.to('#food-modal', { scale: 0.88, opacity: 0, duration: 0.3 });
    setTimeout(() => { document.getElementById('food-modal-overlay').classList.remove('active'); }, 300);
});

function updateModalPrice() {
    const item = MENU.find(m => m.id === modalItemId);
    const price = item.price * modalQty;
    document.getElementById('modal-qty-val').innerText = modalQty;
    document.getElementById('modal-price').innerText = `₹${price}`;
}

document.getElementById('modal-qty-inc').addEventListener('click', () => { modalQty++; updateModalPrice(); });
document.getElementById('modal-qty-dec').addEventListener('click', () => { if (modalQty > 1) { modalQty--; updateModalPrice(); } });

document.getElementById('modal-add-btn').addEventListener('click', () => {
    addToCartEvent(null, modalItemId);
    updateCartQty(modalItemId, modalQty - 1); // since addToCartEvent adds 1
    document.getElementById('modal-close').click();
});

// 3D View Toggle inside Modal
document.getElementById('toggle-3d-btn').addEventListener('click', () => {
    const img = document.getElementById('modal-img');
    const cvs = document.getElementById('modal-3d-canvas');
    if (cvs.style.opacity == 1) {
        img.style.opacity = 1; cvs.style.opacity = 0;
    } else {
        img.style.opacity = 0; cvs.style.opacity = 1;
    }
});


// Payment & Flow Logic
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) return;
    document.getElementById('cart-close').click();
    document.getElementById('payment-modal').classList.add('active');
    document.querySelectorAll('.payment-stage').forEach(el => el.classList.remove('active'));
    document.getElementById('pay-stage-1').classList.add('active');
});
document.getElementById('payment-close').addEventListener('click', () => {
    document.getElementById('payment-modal').classList.remove('active');
});

// Payment Method selection
document.querySelectorAll('.pay-method').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.pay-method').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        // add gentle animation
        gsap.fromTo(btn, { scale: 0.95 }, { scale: 1, duration: 0.3, ease: "back.out(2)" });
    });
});

document.getElementById('confirm-pay-btn').addEventListener('click', () => {
    document.getElementById('pay-stage-1').classList.remove('active');
    document.getElementById('pay-stage-2').classList.add('active');

    setTimeout(() => {
        document.getElementById('pay-stage-2').classList.remove('active');
        document.getElementById('pay-stage-3').classList.add('active');

        // Confetti
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FF9500', '#FFD700', '#4CAF7D', '#FFFFFF', '#FF6B6B']
        });

        // Generate Token
        const token = "C-" + Math.floor(Math.random() * 900 + 100);
        document.getElementById('success-token').innerText = "#" + token;

        // Save Order to LocalStorage for Admin
        const orderDuration = calcOrderDuration(cart);
        const orderData = {
            id: token,
            items: cart.map(c => `${c.qty}x ${c.name}`).join(', '),
            cartSnapshot: cart.map(c => ({ name: c.name, category: c.category })),
            amount: document.getElementById('cart-total').innerText,
            status: 'confirmed',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            timestamp: Date.now(),
            duration: orderDuration   // seconds; 0 = snacks only
        };
        let orders = JSON.parse(localStorage.getItem('campusEatsOrders') || '[]');
        orders.push(orderData);
        localStorage.setItem('campusEatsOrders', JSON.stringify(orders));

        // Save to my local history
        let myHistory = JSON.parse(localStorage.getItem('myOrderHistory') || '[]');
        myHistory.push(orderData);
        localStorage.setItem('myOrderHistory', JSON.stringify(myHistory));

        currentTrackingOrder = orderData;
        cart = []; // clear cart
        renderPastOrders();
        updateCartUI();

    }, 2500); // 2.5s simulated process
});

function showTracker() {
    document.getElementById('payment-modal').classList.remove('active');
    
    // Scroll correctly to the menu or tracker
    setTimeout(() => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 100);

    startTrackerPolling();
}

function startTrackerPolling() {
    document.getElementById('tracker').style.display = 'block';
    document.getElementById('tracker-token').innerText = "#" + currentTrackingOrder.id;

    clearInterval(trackerInterval);
    clearInterval(timerInterval);

    syncTrackerState();
    trackerInterval = setInterval(syncTrackerState, 1000);
    
    const totalDuration = currentTrackingOrder.duration || 0;
    const timerEl = document.getElementById('tracker-timer');

    // Hide timer entirely for snacks-only orders
    if (totalDuration === 0) {
        timerEl.style.display = 'none';
    } else {
        timerEl.style.display = 'block';
        // Show initial value immediately
        const initElapsed = Math.floor((Date.now() - (currentTrackingOrder.timestamp || Date.now())) / 1000);
        const initRemaining = Math.max(0, totalDuration - initElapsed);
        const im = Math.floor(initRemaining / 60), is = initRemaining % 60;
        timerEl.innerText = `${im}:${is.toString().padStart(2, '0')}`;
    }

    // Auto-advance milestones: 25% = preparing, 80% = ready, 100% = completed
    const autoT1 = totalDuration > 0 ? Math.floor(totalDuration * 0.25) : 10;
    const autoT2 = totalDuration > 0 ? Math.floor(totalDuration * 0.80) : 40;
    const autoT3 = totalDuration > 0 ? totalDuration : 70;

    timerInterval = setInterval(() => {
        if (!currentTrackingOrder) return;
        const now = Date.now();
        const start = currentTrackingOrder.timestamp || now;
        const elapsed = Math.floor((now - start) / 1000);

        // Countdown display (only for non-snack orders)
        if (totalDuration > 0) {
            let remaining = Math.max(0, totalDuration - elapsed);
            if (currentTrackingOrder.status === 'completed') remaining = 0;
            if (remaining === 0) clearInterval(timerInterval);
            const m = Math.floor(remaining / 60);
            const s = remaining % 60;
            timerEl.innerText = `${m}:${s.toString().padStart(2, '0')}`;
        }

        // Auto advance pipeline
        if (elapsed > autoT1 && currentTrackingOrder.status === 'confirmed') setOrderStatus(currentTrackingOrder.id, 'preparing');
        if (elapsed > autoT2 && currentTrackingOrder.status === 'preparing') setOrderStatus(currentTrackingOrder.id, 'ready');
        if (elapsed > autoT3 && currentTrackingOrder.status === 'ready') setOrderStatus(currentTrackingOrder.id, 'completed');
    }, 1000);
}

function syncTrackerState() {
     if (!currentTrackingOrder) return;
     let orders = JSON.parse(localStorage.getItem('campusEatsOrders') || '[]');
     let ord = orders.find(o => o.id === currentTrackingOrder.id);
     if (ord) {
         if (ord.status !== currentTrackingOrder.status && ord.status === 'ready') {
             playBeep();
         }
         currentTrackingOrder = ord;
         // update my history
         let myHistory = JSON.parse(localStorage.getItem('myOrderHistory') || '[]');
         let myIdx = myHistory.findIndex(o => o.id === ord.id);
         if(myIdx !== -1) { myHistory[myIdx] = ord; localStorage.setItem('myOrderHistory', JSON.stringify(myHistory)); }
         
         const statuses = ['confirmed', 'preparing', 'ready', 'completed'];
         const idx = statuses.indexOf(ord.status);
         updateTrackerStage(idx + 1, statuses);
         
         if (ord.status === 'completed') {
             clearInterval(trackerInterval);
             clearInterval(timerInterval);
             renderPastOrders();
         }
     }
}

function updateTrackerStage(activeIdx, allStatuses) {
    const lineFill = document.querySelector('.pipeline-fill');
    for (let i = 1; i <= 4; i++) {
        const step = document.getElementById('step-' + i);
        if (i <= activeIdx) {
            step.classList.add('active');
            gsap.to(step.querySelector('.step-icon'), { scale: 1, duration: 0.5, ease: "back.out(2)" });
        } else {
            step.classList.remove('active');
            gsap.to(step.querySelector('.step-icon'), { scale: 0.8, duration: 0.5 });
        }
    }
    // Update line height
    if (!lineFill) return;
    const heights = [0, 33, 66, 100];
    gsap.to('.pipeline-fill', { height: heights[activeIdx - 1] + "%", duration: 1 });
}

function renderPastOrders() {
    const container = document.getElementById('past-orders-container');
    if(!container) return;
    let myHistory = JSON.parse(localStorage.getItem('myOrderHistory') || '[]');
    const completed = myHistory.filter(o => o.status === 'completed').reverse();
    
    if(completed.length === 0) {
        container.innerHTML = '<p style="color:var(--text-muted); font-size:14px;">No past deliveries yet.</p>';
        return;
    }
    
    container.innerHTML = '<h3 style="font-family:Nunito; font-size:18px; margin-bottom:12px;">Past Deliveries:</h3>';
    completed.forEach(o => {
        container.innerHTML += `<div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:14px; padding:12px; background:var(--bg-card); border-radius:12px; border:1px solid var(--border-soft);">
            <div style="font-weight:700;">#${o.id} <span style="font-weight:400; color:var(--text-muted);">(${o.time})</span></div>
            <div style="color:var(--mint-fresh); font-weight:700;">Delivered ✅</div>
        </div>`;
    });
}

function newOrderFlow() {
    document.getElementById('tracker').style.display = 'none';
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    // reset tracker view
    for (let i = 1; i <= 4; i++) document.getElementById('step-' + i).classList.remove('active');
    document.querySelector('.pipeline-fill').style.height = '0%';
    currentTrackingOrder = null;
    clearInterval(trackerInterval);
    clearInterval(timerInterval);
}

// ── THREE.JS GRAPHICS ────────────────────────────────────────────────
let scene, camera, renderer, modalRenderer, modalScene, modalCamera;
let ambientLight, sunLight;
let foodObjects = [];
let modalFoodMesh;

function initThreeJS() {
    // Hero Scene
    const container = document.getElementById('hero-canvas');
    scene = new THREE.Scene();
    scene.background = null;

    const w = container.clientWidth;
    const h = container.clientHeight;
    camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(0, 0, 15);

    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Warm Lights
    sunLight = new THREE.DirectionalLight(0xFFE4B5, 2.0);
    sunLight.position.set(5, 10, 5);
    const fillLight = new THREE.DirectionalLight(0xFFF8DC, 0.8);
    fillLight.position.set(-4, 3, 3);
    ambientLight = new THREE.AmbientLight(0xFFF5E4, 0.9);
    scene.add(sunLight, fillLight, ambientLight);

    // Abstract Food Geometries (Warm & Cheerful)
    const geos = [
        new THREE.CylinderGeometry(1.5, 1.5, 0.5, 32), // Idli shape
        new THREE.TorusGeometry(1, 0.4, 16, 50),       // Donut/Vada
        new THREE.SphereGeometry(1.2, 32, 32)          // Bonda
    ];
    const colors = [0xFFFAF0, 0xDAA520, 0xCD853F, 0xF5DEB3, 0xD4AF37, 0x4CAF7D, 0xFF6B6B];

    for (let i = 0; i < 8; i++) {
        const mat = new THREE.MeshStandardMaterial({
            color: colors[i % colors.length],
            roughness: 0.3,
            metalness: 0.1
        });
        const mesh = new THREE.Mesh(geos[i % geos.length], mat);

        // Scatter around
        mesh.position.set(
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 8
        );
        mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        mesh.userData = {
            rx: (Math.random() - 0.5) * 0.01,
            ry: (Math.random() - 0.5) * 0.01,
            oy: mesh.position.y,
            speed: 0.02 + Math.random() * 0.02
        };
        scene.add(mesh);
        foodObjects.push(mesh);
    }

    // Modal Scene
    const mContainer = document.getElementById('modal-3d-canvas');
    modalScene = new THREE.Scene();
    modalCamera = new THREE.PerspectiveCamera(45, mContainer.clientWidth / (mContainer.clientHeight || 250), 0.1, 100);
    modalCamera.position.set(0, 0, 8);

    modalRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    modalRenderer.setSize(mContainer.clientWidth, mContainer.clientHeight || 250);
    mContainer.appendChild(modalRenderer.domElement);

    const mLight1 = new THREE.DirectionalLight(0xFFE4B5, 1.5); mLight1.position.set(2, 5, 2);
    const mLight2 = new THREE.AmbientLight(0xFFF5E4, 1.0);
    modalScene.add(mLight1, mLight2);

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);

        if (mContainer.clientWidth > 0 && mContainer.clientHeight > 0) {
            modalCamera.aspect = mContainer.clientWidth / mContainer.clientHeight;
            modalCamera.updateProjectionMatrix();
            modalRenderer.setSize(mContainer.clientWidth, mContainer.clientHeight);
        }
    });

    // Modal Drag Event
    let isDragging = false, prevX = 0;
    mContainer.addEventListener('mousedown', (e) => { isDragging = true; prevX = e.clientX; });
    window.addEventListener('mouseup', () => isDragging = false);
    mContainer.addEventListener('mousemove', (e) => {
        if (isDragging && modalFoodMesh) {
            modalFoodMesh.rotation.y += (e.clientX - prevX) * 0.01;
            prevX = e.clientX;
        }
    });
}

function sceneObjectConfig(foodName) {
    if (modalFoodMesh) modalScene.remove(modalFoodMesh);

    let geo = new THREE.SphereGeometry(2, 32, 32);
    let color = 0xCD853F; // default warm brown

    if (foodName.includes('Idli')) { geo = new THREE.CylinderGeometry(2, 2, 0.8, 32); color = 0xFFFAF0; }
    else if (foodName.includes('Dosa')) { geo = new THREE.CylinderGeometry(0.5, 0.5, 4, 32); color = 0xDAA520; }
    else if (foodName.includes('Burger')) { geo = new THREE.CylinderGeometry(2, 2, 2, 32); color = 0xDEB887; }
    else if (foodName.includes('Biryani')) { geo = new THREE.CylinderGeometry(2, 1.5, 2, 32); color = 0xD4AF37; }

    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.4 });
    modalFoodMesh = new THREE.Mesh(geo, mat);
    if (foodName.includes('Dosa')) modalFoodMesh.rotation.z = Math.PI / 2;
    modalScene.add(modalFoodMesh);
}

function animate() {
    requestAnimationFrame(animate);

    const t = Date.now() * 0.001;
    foodObjects.forEach((mesh, i) => {
        mesh.rotation.x += mesh.userData.rx;
        mesh.rotation.y += mesh.userData.ry;
        mesh.position.y = mesh.userData.oy + Math.sin(t * mesh.userData.speed * 10) * 0.5;
    });

    renderer.render(scene, camera);

    if (modalFoodMesh) {
        modalFoodMesh.rotation.y += 0.005;
        modalRenderer.render(modalScene, modalCamera);
    }
}

// Hero texts animation on init
function initHeroAnimations() {
    gsap.from("#hero-title", {
        y: 40, opacity: 0, duration: 1, ease: "power3.out"
    });
    gsap.from("#hero-sub", {
        y: 20, opacity: 0, duration: 1, delay: 0.3, ease: "power3.out"
    });
    gsap.from("#hero-btns", {
        y: 20, opacity: 0, duration: 1, delay: 0.5, ease: "power3.out"
    });
    gsap.from("#hero-stats", {
        y: 20, opacity: 0, duration: 1, delay: 0.7, ease: "power3.out"
    });
}


// ── ADMIN PANEL ────────────────────────────────────────────────
// Secret combo (5 clicks on logo)
document.getElementById('logo').addEventListener('click', () => {
    adminClicks++;
    clearTimeout(adminClickTimer);
    adminClickTimer = setTimeout(() => { adminClicks = 0; }, 1500);
    if (adminClicks >= 5) {
        adminClicks = 0;
        openAdmin();
    }
});
// Keyboard combo Ctrl+Shift+A
window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        openAdmin();
    }
});

let adminInterval;
function openAdmin() {
    document.getElementById('admin-dashboard').classList.add('active');
    updateAdminData();
    adminInterval = setInterval(updateAdminData, 2000);
}
function closeAdmin() {
    document.getElementById('admin-dashboard').classList.remove('active');
    clearInterval(adminInterval);
}

function updateAdminData() {
    let orders = JSON.parse(localStorage.getItem('campusEatsOrders') || '[]');
    const tbody = document.getElementById('admin-table-body');

    // Stats
    let revenue = 0;
    let activeCnt = 0;
    orders.forEach(o => {
        revenue += parseInt(o.amount);
        if (o.status !== 'completed') activeCnt++;
    });

    document.getElementById('admin-stat-orders').innerText = orders.length;
    document.getElementById('admin-stat-revenue').innerText = "₹" + revenue;
    document.getElementById('admin-stat-active').innerText = activeCnt;

    tbody.innerHTML = '';
    orders.slice().reverse().forEach(o => {
        let badgeColor = '#9CA3AF'; // grey for completed
        let label = 'Completed';
        if (o.status === 'confirmed') { badgeColor = '#3B82F6'; label = 'Confirmed'; }
        if (o.status === 'preparing') { badgeColor = '#F59E0B'; label = 'Preparing'; }
        if (o.status === 'ready') { badgeColor = '#10B981'; label = 'Ready'; }

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="font-family:'Space Mono'; font-weight:700;">#${o.id}</td>
            <td style="max-width:250px; font-size:14px; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${o.items}</td>
            <td style="font-family:'Space Mono'; color:#F5A623; font-weight:700;">₹${o.amount}</td>
            <td><span style="background:${badgeColor}; color:white; padding:4px 12px; border-radius:999px; font-size:12px; font-weight:700;">${label}</span></td>
            <td>${o.time}</td>
            <td>
                ${o.status === 'confirmed' ? `<button class="btn-admin-action" style="background:#F59E0B" onclick="setOrderStatus('${o.id}', 'preparing')">Start Cook</button>` : ''}
                ${o.status === 'preparing' ? `<button class="btn-admin-action" style="background:#10B981" onclick="setOrderStatus('${o.id}', 'ready')">Mark Ready</button>` : ''}
                ${o.status === 'ready' ? `<button class="btn-admin-action" style="background:#9CA3AF" onclick="setOrderStatus('${o.id}', 'completed')">Complete</button>` : ''}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function setOrderStatus(id, status) {
    let orders = JSON.parse(localStorage.getItem('campusEatsOrders') || '[]');
    let ord = orders.find(o => o.id === id);
    if (ord) ord.status = status;
    localStorage.setItem('campusEatsOrders', JSON.stringify(orders));
    updateAdminData();
}
