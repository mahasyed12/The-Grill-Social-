// App State
const state = {
    currentPage: 'home',
    currentTheme: 'dark',
    cart: [],
    menu: {
        "Pizza": [
            { id: 'tp-01', name: 'Meat lovers', description: 'BBQ Base, Beef, Pepperoni, Italian Sausages, Chicken, Cheese, BBQ Swirl.', price: 19.99, image: 'assets/images/meat-lovers-pizza.png' },
            { id: 'vp-02', name: 'Pepperoni Pizza', description: 'Tomato Base, Pepperoni, Cheese.', price: 15.99, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=500' },
            { id: 'tp-05', name: 'Godfather', description: 'Tomato Base, Pepperoni, Sausage, Capsicum, Fresh Tomato, Olives, Garlic, Cheese, Oregano.', price: 19.99, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=500' },
            { id: 'tc-01', name: 'Tandoori Chicken Pizza', description: 'Tomato base, Onion, Cheese, Mushrooms, Capsicum and Tandoori Chicken.', price: 19.99, image: 'assets/images/tandoori-pizza.png' },
            { id: 'vp-06', name: 'Margarita', description: 'Tomato Base, Tomatoes, Basil Swirl, Cheese.', price: 15.99, image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad50?auto=format&fit=crop&q=80&w=500' }
        ],
        "Kebabs": [
            { id: 'kb-01', name: 'Mixed Grill Kebab', description: 'Lamb & Chicken served with fresh salad and choice of 3 sauces.', price: 15.99, image: 'assets/images/kebab.png' },
            { id: 'sw-01', name: 'Lamb Shawarma', description: 'Choice of meat, Chips, Salad, Sauces & Pickles.', price: 16.99, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&q=80&w=800' }
        ],
        "HSP": [
            { id: 'hsp-01', name: 'Classic HSP', description: 'Lamb, Chicken or Mix over goldent chips with holy trinity of sauces.', price: 16.99, image: 'assets/images/hsp.png' },
            { id: 'hsp-03', name: 'Family HSP Box', description: 'A massive portion for the whole family.', price: 34.99, image: 'assets/images/hsp.png' }
        ],
        "Seafood": [
            { id: 'sf-01', name: 'Seafood Platter', description: 'Premium selection of seafood with house special spices.', price: 21.99, image: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&q=80&w=500' },
            { id: 'sf-02', name: 'Garlic Prawn Pizza', description: 'Garlic, Capsicum, Seasoned Prawns, Black Pepper, Cheese, Oregano.', price: 21.99, image: 'assets/images/garlic-prawn-pizza.png' }
        ],
        "Indian Fusion": [
            { id: 'if-01', name: 'Butter Chicken Pizza', description: 'Creamy butter sauce, marinated chicken, and melted cheese.', price: 21.99, image: 'assets/images/butter-chicken-pizza.png' },
            { id: 'if-02', name: 'Paneer Tikka Pizza', description: 'Paneer cubes, mint chutney swirl, and Indian spices.', price: 21.99, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=500' }
        ],
        "Sides": [
            { id: 'sd-01', name: 'Garlic Bread', description: 'Freshly baked with garlic butter.', price: 5.99, image: 'assets/images/garlic-bread.png' },
            { id: 'sd-03', name: 'Loaded Wedges', description: 'With Cheese + Any sauce.', price: 9.99, image: 'assets/images/loaded-potato-wedges.jpg' },
            { id: 'sd-04', name: 'Cheesy Garlic Bread', description: 'Cheese, butter sauce, onion, Jalapeno.', price: 9.99, image: 'assets/images/cheesy-garlic-bread.jpg' }
        ]
    },
    jokes: [
        "Why did the tomato turn red? Because it saw the salad dressing!",
        "What do you call a fake noodle? An impasta!",
        "I'm on a seafood diet. I see food and I eat it.",
        "How do you make a kebab laugh? Tell it a skewer-less joke!",
        "Why did the pizza maker go to the doctor? He had dough fever!",
        "How do you fix a broken pizza? With tomato paste!",
        "What's a pizza's favorite song? 'Slice, Slice Baby'!",
        "Why did the burger go to the gym? To get better buns!",
        "I told my wife she was drawing her eyebrows too high. She looked surprised.",
        "What do you call a belt made of watches? A waist of time!",
        "What did the buffalo say to his son when he left for college? Bison!",
        "Why did the grill get arrested? For being too hot to handle!",
        "My wife told me to stop impersonating a flamingo. I had to put my foot down."
    ],
    reviews: [
        { name: "Sarah J.", rating: 5, comment: "Best HSP in town! The holy trinity of sauces is perfection.", date: "Today" },
        { name: "Mike R.", rating: 4, comment: "The Tandoori Pizza is a game changer. Friendly staff too.", date: "Yesterday" },
        { name: "Ayesha K.", rating: 5, comment: "Love the new menu grid. So easy to order now!", date: "2 days ago" }
    ]
};

// DOM Elements (will be initialized in DOMContentLoaded)
let mainContent;
let navItems;
let cartCount;

// Navigation Logic
function initNavigation() {
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.getAttribute('data-page');
            navigateTo(page);
        });
    });
}

function navigateTo(page) {
    state.currentPage = page;
    
    // Update active nav item
    navItems.forEach(item => {
        if (item.getAttribute('data-page') === page) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Render Page
    renderPage(page);
    window.scrollTo(0, 0);
}

window.navigateToCategory = (categoryName) => {
    navigateTo('menu');
    // Wait for the menu to render before scrolling
    setTimeout(() => {
        scrollToCategory(categoryName);
    }, 100);
};

function renderPage(page) {
    switch(page) {
        case 'home':
            renderHome();
            break;
        case 'menu':
            renderMenu();
            break;
        case 'cart':
            renderCart();
            break;
        case 'reservation':
            renderReservation();
            break;
        case 'account':
            renderAccount();
            break;
        default:
            renderHome();
    }
    // Re-initialize icons for dynamcially added content
    if (window.lucide) {
        lucide.createIcons();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('App Initializing...');
    
    // Capture elements
    mainContent = document.getElementById('main-content');
    navItems = document.querySelectorAll('.nav-item');
    cartCount = document.getElementById('cart-count');

    if (!mainContent) {
        console.error('Fatal error: main-content element not found!');
        return;
    }

    try {
        initNavigation();
        renderHome();
        updateCartBadge();
        if (window.lucide) {
            lucide.createIcons();
        }
        console.log('App Initialized successfully.');
    } catch (error) {
        console.error('Initial rendering failed:', error);
    }
});

// Page Renderers
function getThemeSwitcherHTML() {
    return `
        <div class="theme-switcher-corner">
            <div class="theme-dot dark-opt ${state.currentTheme === 'dark' ? 'active' : ''}" onclick="setTheme('dark')" title="Dark Mode"></div>
            <div class="theme-dot light-opt ${state.currentTheme === 'light' ? 'active' : ''}" onclick="setTheme('light')" title="Light Mode"></div>
            <div class="theme-dot neutral-opt ${state.currentTheme === 'neutral' ? 'active' : ''}" onclick="setTheme('neutral')" title="Neutral Mode"></div>
        </div>
    `;
}

function renderHome() {
    mainContent.innerHTML = `
        <div class="home-screen fade-in">
            ${getThemeSwitcherHTML()}
            <header class="home-header">
                <div class="logo-container">
                    <img src="assets/images/grill social logo.jpg" alt="The Grill Social" class="main-logo">
                </div>
            </header>

            <section class="special-banner">
                <div class="banner-content">
                    <span class="tag">Special Offer</span>
                    <h2>The Grill Social Special</h2>
                    <p>Get a complimentary drink with every Tandoori Platter!</p>
                    <button class="btn-primary" onclick="navigateTo('menu')">Order Now</button>
                </div>
            </section>

            <section class="humor-section">
                <div class="joke-card">
                    <div class="joke-header">
                        <i data-lucide="laugh"></i>
                        <span>Grill Humor</span>
                    </div>
                    <p class="joke-text">"${state.jokes[Math.floor(Math.random() * state.jokes.length)]}"</p>
                </div>
            </section>

            <section class="quick-actions">
                <div class="action-card" onclick="navigateTo('menu')">
                    <i data-lucide="book-open"></i>
                    <span>Menu</span>
                </div>
                <div class="action-card" onclick="navigateTo('reservation')">
                    <i data-lucide="calendar-plus"></i>
                    <span>Reserve</span>
                </div>
                <div class="action-card" onclick="showContactPopup()">
                    <i data-lucide="phone"></i>
                    <span>Contact</span>
                </div>
            </section>

            <section class="home-categories">
                <h3>Quick Categories</h3>
                <div class="category-grid">
                    <div class="category-card" onclick="navigateToCategory('Pizza')">
                        <img src="assets/images/tandoori-pizza.png" alt="Pizza">
                        <span>Pizza</span>
                    </div>
                    <div class="category-card" onclick="navigateToCategory('Kebabs')">
                        <img src="assets/images/kebab.png" alt="Kebabs">
                        <span>Kebabs</span>
                    </div>
                    <div class="category-card" onclick="navigateToCategory('HSP')">
                        <img src="assets/images/hsp.png" alt="HSP">
                        <span>HSP</span>
                    </div>
                    <div class="category-card" onclick="navigateToCategory('Seafood')">
                        <img src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=400" alt="Seafood">
                        <span>Seafood</span>
                    </div>
                    <div class="category-card" onclick="navigateToCategory('Indian Fusion')">
                        <img src="assets/images/butter-chicken-pizza.png" alt="Indian Fusion">
                        <span>Indian Fusion</span>
                    </div>
                    <div class="category-card" onclick="navigateToCategory('Sides')">
                        <img src="assets/images/garlic-bread.png" alt="Sides">
                        <span>Sides</span>
                    </div>
                </div>
            </section>

            <section class="featured-items">
                <h3>Featured Today</h3>
                <div class="horizontal-scroll">
                    <div class="featured-card">
                        <img src="assets/images/tandoori-pizza.png" alt="Tandoori">
                        <div class="featured-info">
                            <h4>Tandoori Pizza</h4>
                            <span class="price">$19.99</span>
                        </div>
                    </div>
                    <div class="featured-card">
                        <img src="assets/images/garlic-prawn-pizza.png" alt="Pizza">
                        <div class="featured-info">
                            <h4>Garlic Prawn Pizza</h4>
                            <span class="price">$21.99</span>
                        </div>
                    </div>
                    <div class="featured-card">
                        <img src="assets/images/meat-lovers-pizza.png" alt="Meat Lovers">
                        <div class="featured-info">
                            <h4>Meat Lovers</h4>
                            <span class="price">$19.99</span>
                        </div>
                    </div>
                </div>
            </section>

            <section class="home-reviews">
                <div class="section-header">
                    <h3>Customer Reviews</h3>
                    <span class="view-all" onclick="showAllReviews()">View All</span>
                </div>
                <div class="reviews-container">
                    ${state.reviews.map(review => `
                        <div class="review-card">
                            <div class="review-header">
                                <span class="reviewer-name">${review.name}</span>
                                <div class="review-stars">
                                    ${Array(5).fill(0).map((_, i) => `<i data-lucide="star" class="${i < review.rating ? 'filled' : ''}"></i>`).join('')}
                                </div>
                            </div>
                            <p class="review-comment">"${review.comment}"</p>
                            <span class="review-date">${review.date}</span>
                        </div>
                    `).join('')}
                </div>
            </section>
        </div>
    `;
    if (window.lucide) lucide.createIcons();
}

function renderMenu() {
    mainContent.innerHTML = `
        <div class="menu-screen fade-in">
            <header class="page-header">
                <h2>Our Menu</h2>
                <div class="search-bar">
                    <i data-lucide="search"></i>
                    <input type="text" placeholder="Search for dishes..." oninput="filterMenu(this.value)">
                </div>
            </header>

            <div class="category-tabs">
                ${Object.keys(state.menu).map(cat => `
                    <div class="tab" onclick="scrollToCategory('${cat}')">${cat}</div>
                `).join('')}
            </div>

            <div class="menu-list">
                ${Object.entries(state.menu).map(([category, items]) => `
                    <div class="category-section" id="cat-${category.replace(/\s+/g, '-')}">
                        <h3>${category}</h3>
                        <div class="menu-grid">
                            ${items.map(item => `
                                <div class="menu-item-card fade-in" onclick="showDishModal('${item.id}')">
                                    <div class="item-image">
                                        ${Math.random() > 0.7 ? '<span class="special-badge">Popular</span>' : ''}
                                        <img src="${item.image}" alt="${item.name}">
                                    </div>
                                    <div class="item-details">
                                        <h4>${item.name}</h4>
                                        <p>${item.description}</p>
                                        <div class="item-footer">
                                            <span class="price">$${item.price.toFixed(2)}</span>
                                            <button class="add-btn" onclick="event.stopPropagation(); addToCart('${item.id}')">+</button>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    if (window.lucide) lucide.createIcons();
}

window.filterMenu = (query) => {
    // Simplified search logic for now
    const sections = document.querySelectorAll('.category-section');
    sections.forEach(section => {
        const cards = section.querySelectorAll('.menu-item-card');
        let visibleCount = 0;
        cards.forEach(card => {
            const name = card.querySelector('h4').innerText.toLowerCase();
            const desc = card.querySelector('p').innerText.toLowerCase();
            if (name.includes(query.toLowerCase()) || desc.includes(query.toLowerCase())) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        section.style.display = visibleCount > 0 ? 'block' : 'none';
    });
};

function renderCart() {
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = subtotal > 0 ? 5.00 : 0;
    const total = subtotal + deliveryFee;

    mainContent.innerHTML = `
        <div class="cart-screen fade-in">
            <header class="page-header">
                <h2>Your Order</h2>
                <p>${state.cart.length} items to be grilled</p>
            </header>
            
            <div class="cart-items container">
                ${state.cart.length === 0 ? `
                    <div class="empty-state">
                        <div class="empty-icon-wrapper">
                            <i data-lucide="shopping-basket"></i>
                        </div>
                        <h3>Your cart is empty</h3>
                        <p>Seems like you haven't picked your grill yet!</p>
                        <button class="btn-primary" onclick="navigateTo('menu')">Browse Menu</button>
                    </div>
                ` : `
                    <div class="cart-list">
                        ${state.cart.map((item, index) => `
                            <div class="cart-item card shadow-sm">
                                <div class="cart-item-img">
                                    <img src="${item.image}" alt="${item.name}">
                                </div>
                                <div class="cart-item-details">
                                    <div class="cart-item-header">
                                        <h4>${item.name}</h4>
                                        <button class="remove-btn" onclick="removeFromCart(${index})">
                                            <i data-lucide="x"></i>
                                        </button>
                                    </div>
                                    <div class="cart-item-controls">
                                        <span class="price">$${(item.price * item.quantity).toFixed(2)}</span>
                                        <div class="quantity-picker">
                                            <button onclick="updateQuantity(${index}, -1)">-</button>
                                            <span>${item.quantity}</span>
                                            <button onclick="updateQuantity(${index}, 1)">+</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="cart-summary card shadow-lg">
                        <div class="summary-container">
                            <div class="summary-row">
                                <span>Subtotal</span>
                                <span>$${subtotal.toFixed(2)}</span>
                            </div>
                            <div class="summary-row">
                                <span>Delivery Fee</span>
                                <span>$${deliveryFee.toFixed(2)}</span>
                            </div>
                            <div class="summary-row total">
                                <span>Total Amount</span>
                                <span>$${total.toFixed(2)}</span>
                            </div>
                        </div>

                        <div class="order-type-selector">
                            <div class="type-btn active">Delivery</div>
                            <div class="type-btn">Self Pickup</div>
                        </div>

                        <button class="btn-primary w-full shadow-lg pulse-hover" onclick="placeOrder()">Checkout Now</button>
                    </div>
                `}
            </div>
        </div>
    `;
    if (window.lucide) lucide.createIcons();
}

function renderReservation() {
    mainContent.innerHTML = `
        <div class="reservation-screen fade-in">
            <header class="page-header">
                <h2>Book a Table</h2>
                <p>Reserve your spot at The Grill Social</p>
            </header>

            <div class="reservation-banner">
                <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800" alt="Restaurant Ambiance">
                <div class="banner-overlay">
                    <span class="tag">Dine-in Experience</span>
                </div>
            </div>

            <form class="reservation-form card" onsubmit="event.preventDefault(); confirmReservation();">
                <div class="form-row">
                    <div class="form-group">
                        <label><i data-lucide="calendar"></i> Date</label>
                        <input type="date" required value="${new Date().toISOString().split('T')[0]}">
                    </div>
                    <div class="form-group">
                        <label><i data-lucide="clock"></i> Time</label>
                        <input type="time" required value="19:00">
                    </div>
                </div>
                
                <div class="form-group">
                    <label><i data-lucide="users"></i> Guests</label>
                    <div class="guest-selector">
                        ${[1,2,3,4,5,6].map(n => `
                            <div class="guest-btn ${n === 2 ? 'active' : ''}" onclick="this.parentElement.querySelectorAll('.guest-btn').forEach(b => b.classList.remove('active')); this.classList.add('active')">${n}</div>
                        `).join('')}
                    </div>
                </div>

                <div class="form-group">
                    <label><i data-lucide="message-square"></i> Special Requests</label>
                    <textarea placeholder="e.g. Birthday, Anniversary, Window seat..."></textarea>
                </div>

                <button type="submit" class="btn-primary w-full shadow-lg">Confirm Booking</button>
                <p class="form-hint text-center">Instant confirmation upon booking.</p>
            </form>
        </div>
    `;
    if (window.lucide) lucide.createIcons();
}

function renderAccount() {
    mainContent.innerHTML = `
        <div class="account-screen fade-in">
            <header class="page-header">
                <h2>Account</h2>
            </header>
            <div class="profile-section">
                <div class="account-logo-wrapper">
                    <img src="assets/images/grill social logo.jpg" alt="Logo" class="account-logo">
                </div>
                <h3>The Grill Social Guest</h3>
                <p>Welcome to your grill!</p>
            </div>
            <div class="loyalty-card card">
                <div class="loyalty-info">
                    <p>Loyalty Points</p>
                    <span class="points-val">125 pts</span>
                </div>
                <div class="loyalty-progress-container">
                    <div class="loyalty-progress" style="width: 60%"></div>
                </div>
                <p class="loyalty-hint">75 more points to get a <strong>FREE Garlic Bread</strong></p>
            </div>

            <div class="account-menu">
                <div class="menu-link">
                    <i data-lucide="history"></i>
                    <span>Order History</span>
                    <i data-lucide="chevron-right"></i>
                </div>
                <div class="menu-link">
                    <i data-lucide="map-pin"></i>
                    <span>Saved Addresses</span>
                    <i data-lucide="chevron-right"></i>
                </div>
                <div class="menu-link">
                    <i data-lucide="credit-card"></i>
                    <span>Payment Methods</span>
                    <i data-lucide="chevron-right"></i>
                </div>
                <div class="menu-link" onclick="showFeedbackPopup()">
                    <i data-lucide="message-square"></i>
                    <span>Feedback & Reviews</span>
                    <i data-lucide="chevron-right"></i>
                </div>
                <div class="menu-link logout">
                    <i data-lucide="log-out"></i>
                    <span>Logout</span>
                </div>
            </div>
        </div>
    `;
}

function renderContact() {
    mainContent.innerHTML = `
        <div class="contact-screen fade-in">
            <header class="page-header">
                <h2>Contact Us</h2>
            </header>
            <div class="contact-card card">
                <div class="contact-item">
                    <i data-lucide="phone"></i>
                    <div>
                        <p class="label">Phone</p>
                        <p>+61 38597 69 49</p>
                    </div>
                </div>
                <div class="contact-item">
                    <i data-lucide="mail"></i>
                    <div>
                        <p class="label">Email</p>
                        <p>Info@thegrillsocial.com.au</p>
                    </div>
                </div>
                <div class="contact-item">
                    <i data-lucide="map-pin"></i>
                    <div>
                        <p class="label">Address</p>
                        <p>334 Chapel St, Prahran VIC 3181, Australia.</p>
                    </div>
                </div>
                <div class="contact-item">
                    <i data-lucide="globe"></i>
                    <div>
                        <p class="label">Website</p>
                        <p>www.thegrillsocial.com.au</p>
                    </div>
                </div>
            </div>
            <div class="map-placeholder">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600" alt="Map Location">
                <span class="map-overlay">Open in Google Maps</span>
            </div>
        </div>
    `;
}

// Global scope functions
window.navigateTo = navigateTo;
window.removeFromCart = (index) => {
    state.cart.splice(index, 1);
    updateCartBadge();
    renderCart();
    if (window.lucide) lucide.createIcons();
};

window.confirmReservation = () => {
    mainContent.innerHTML = `
        <div class="success-screen fade-in">
            <i data-lucide="check-circle" class="success-icon"></i>
            <h2>Table Reserved!</h2>
            <p>We've sent a confirmation to your email.</p>
            <button class="btn-primary" onclick="navigateTo('home')">Back to Home</button>
        </div>
    `;
    if (window.lucide) lucide.createIcons();
};

window.placeOrder = () => {
    state.cart = [];
    updateCartBadge();
    mainContent.innerHTML = `
        <div class="success-screen fade-in">
            <i data-lucide="sparkles" class="success-icon"></i>
            <h2>Order Placed!</h2>
            <p>Your grill is getting hot. Estimated delivery: 30 mins.</p>
            <button class="btn-primary" onclick="navigateTo('home')">Back to Home</button>
        </div>
    `;
    if (window.lucide) lucide.createIcons();
};

window.addToCart = (id) => {
    const allItems = Object.values(state.menu).flat();
    const item = allItems.find(i => i.id === id);
    if (item) {
        const cartItem = state.cart.find(i => i.id === id);
        if (cartItem) {
            cartItem.quantity += 1;
        } else {
            state.cart.push({ ...item, quantity: 1 });
        }
        updateCartBadge();
        showToast(`Added ${item.name} to cart`);
    }
};

window.updateQuantity = (index, delta) => {
    state.cart[index].quantity += delta;
    if (state.cart[index].quantity <= 0) {
        state.cart.splice(index, 1);
    }
    updateCartBadge();
    renderCart();
};

function updateCartBadge() {
    if (!cartCount) return;
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
}

function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}

function scrollToCategory(id) {
    const el = document.getElementById(`cat-${id.replace(/\s+/g, '-')}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

window.showContactPopup = () => {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-card">
            <button class="close-modal" onclick="closeModal(this)">
                <i data-lucide="x"></i>
            </button>
            <div class="modal-header">
                <i data-lucide="phone-call"></i>
                <h3>Get in Touch</h3>
            </div>
            <div class="modal-details">
                <div class="modal-info-item">
                    <i data-lucide="phone"></i>
                    <div>
                        <p class="label">Phone</p>
                        <p>+61 38597 69 49</p>
                    </div>
                </div>
                <div class="modal-info-item">
                    <i data-lucide="mail"></i>
                    <div>
                        <p class="label">Email</p>
                        <p>Info@thegrillsocial.com.au</p>
                    </div>
                </div>
                <div class="modal-info-item">
                    <i data-lucide="map-pin"></i>
                    <div>
                        <p class="label">Address</p>
                        <p>334 Chapel St, Prahran VIC 3181, Australia.</p>
                    </div>
                </div>
                <div class="modal-info-item">
                    <i data-lucide="globe"></i>
                    <div>
                        <p class="label">Website</p>
                        <p>www.thegrillsocial.com.au</p>
                    </div>
                </div>
            </div>
            <button class="btn-primary w-full" style="margin-top: 30px" onclick="closeModal(this)">Close</button>
        </div>
    `;
    document.body.appendChild(modal);
    
    // Trigger animation
    setTimeout(() => modal.classList.add('active'), 10);
    
    if (window.lucide) lucide.createIcons();
};

window.closeModal = (btn) => {
    const modal = btn.closest('.modal-overlay');
    modal.classList.remove('active');
    setTimeout(() => modal.remove(), 300);
};

window.setTheme = (theme) => {
    state.currentTheme = theme;
    document.body.classList.remove('light-theme', 'neutral-theme');
    if (theme === 'light') document.body.classList.add('light-theme');
    if (theme === 'neutral') document.body.classList.add('neutral-theme');
    
    // Immediate feedback for dots
    const dots = document.querySelectorAll('.theme-dot');
    dots.forEach(dot => {
        dot.classList.remove('active');
        if (dot.classList.contains(theme + '-opt')) dot.classList.add('active');
    });
};

window.showDishModal = (id) => {
    const allItems = Object.values(state.menu).flat();
    const item = allItems.find(i => i.id === id);
    if (!item) return;

    let tempQuantity = 1;

    const modal = document.createElement('div');
    modal.className = 'modal-overlay dish-modal';
    modal.innerHTML = `
        <div class="modal-card dish-detail-card">
            <button class="close-modal" onclick="closeModal(this)">
                <i data-lucide="x"></i>
            </button>
            <div class="dish-modal-img">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="dish-modal-info">
                <div class="dish-modal-header">
                    <h3>${item.name}</h3>
                    <span class="price">$${item.price.toFixed(2)}</span>
                </div>
                <p class="description">${item.description}</p>
                <div class="dish-modal-controls">
                    <div class="quantity-picker-large">
                        <button onclick="changeModalQty(-1)">-</button>
                        <span id="modal-qty">1</span>
                        <button onclick="changeModalQty(1)">+</button>
                    </div>
                    <button class="btn-primary flex-1" onclick="addFromModal('${item.id}')">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);
    if (window.lucide) lucide.createIcons();

    window.changeModalQty = (delta) => {
        tempQuantity = Math.max(1, tempQuantity + delta);
        const qtyEl = document.getElementById('modal-qty');
        if (qtyEl) qtyEl.innerText = tempQuantity;
    };

    window.addFromModal = (itemId) => {
        const cartItem = state.cart.find(i => i.id === itemId);
        if (cartItem) {
            cartItem.quantity += tempQuantity;
        } else {
            state.cart.push({ ...item, quantity: tempQuantity });
        }
        updateCartBadge();
        showToast(`Added ${tempQuantity} x ${item.name} to cart`);
        const modalOverlay = document.querySelector('.dish-modal');
        if (modalOverlay) closeModal(modalOverlay.querySelector('.close-modal'));
    };
};

window.showFeedbackPopup = () => {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-card">
            <button class="close-modal" onclick="closeModal(this)">
                <i data-lucide="x"></i>
            </button>
            <div class="modal-header">
                <i data-lucide="message-square"></i>
                <h3>Send Feedback</h3>
                <p>We'd love to hear your thoughts!</p>
            </div>
            <form id="feedback-form" onsubmit="submitFeedback(event, this)">
                <div class="form-group">
                    <label>Rating</label>
                    <div class="star-rating-input">
                        ${[1,2,3,4,5].map(i => `<i data-lucide="star" onclick="setRating(${i}, this)" class="star-input"></i>`).join('')}
                    </div>
                </div>
                <div class="form-group">
                    <label>Your Comment</label>
                    <textarea placeholder="Tell us about your experience..." required></textarea>
                </div>
                <button type="submit" class="btn-primary w-full">Submit Feedback</button>
            </form>
        </div>
    `;
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);
    if (window.lucide) lucide.createIcons();

    let currentRating = 5;
    window.setRating = (rating, el) => {
        currentRating = rating;
        const stars = el.parentElement.querySelectorAll('i');
        stars.forEach((star, i) => {
            if (i < rating) star.classList.add('filled');
            else star.classList.remove('filled');
        });
    };

    window.submitFeedback = (e, form) => {
        e.preventDefault();
        const comment = form.querySelector('textarea').value;
        state.reviews.unshift({
            name: "Guest User",
            rating: currentRating,
            comment: comment,
            date: "Just now"
        });
        showToast("Thank you for your feedback!");
        closeModal(form.closest('.modal-overlay'));
        if (state.currentPage === 'home') renderHome();
    };
};

window.showAllReviews = () => {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-card" style="max-height: 80vh; overflow-y: auto;">
            <button class="close-modal" onclick="closeModal(this)">
                <i data-lucide="x"></i>
            </button>
            <div class="modal-header">
                <i data-lucide="star"></i>
                <h3>Customer Reviews</h3>
            </div>
            <div class="reviews-list">
                ${state.reviews.map(review => `
                    <div class="review-item" style="border-bottom: 1px solid rgba(255,255,255,0.05); padding: 15px 0;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                            <strong>${review.name}</strong>
                            <span style="font-size: 11px; color: var(--color-text-secondary);">${review.date}</span>
                        </div>
                        <div class="review-stars" style="margin-bottom: 8px;">
                            ${Array(5).fill(0).map((_, i) => `<i data-lucide="star" class="${i < review.rating ? 'filled' : ''}" style="width: 14px; height: 14px;"></i>`).join('')}
                        </div>
                        <p style="font-size: 13px; font-style: italic;">"${review.comment}"</p>
                    </div>
                `).join('')}
            </div>
            <button class="btn-primary w-full" style="margin-top: 20px;" onclick="closeModal(this)">Close</button>
        </div>
    `;
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);
    if (window.lucide) lucide.createIcons();
};
