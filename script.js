// ===== Product Data =====
const products = [
  {
    id: 1,
    title: "Classic Fit T-Shirt",
    category: "men",
    price: 29.99,
    originalPrice: 49.99,
    rating: 4.5,
    reviews: 128,
    badge: "Sale",
    badgeClass: "sale",
    icon: "👕",
    color: "#3498db"
  },
  {
    id: 2,
    title: "Slim Fit Denim Jacket",
    category: "men",
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.7,
    reviews: 95,
    badge: "New",
    badgeClass: "new",
    icon: "🧥",
    color: "#2c3e50"
  },
  {
    id: 3,
    title: "Casual Linen Shirt",
    category: "men",
    price: 49.99,
    originalPrice: 69.99,
    rating: 4.3,
    reviews: 67,
    badge: null,
    icon: "👔",
    color: "#e67e22"
  },
  {
    id: 4,
    title: "Summer Floral Dress",
    category: "women",
    price: 59.99,
    originalPrice: 89.99,
    rating: 4.8,
    reviews: 210,
    badge: "Sale",
    badgeClass: "sale",
    icon: "👗",
    color: "#e74c3c"
  },
  {
    id: 5,
    title: "Elegant Blouse",
    category: "women",
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.6,
    reviews: 145,
    badge: "New",
    badgeClass: "new",
    icon: "👘",
    color: "#9b59b6"
  },
  {
    id: 6,
    title: "High-Waist Skirt",
    category: "women",
    price: 44.99,
    originalPrice: 64.99,
    rating: 4.4,
    reviews: 88,
    badge: null,
    icon: "👚",
    color: "#e74c3c"
  },
  {
    id: 7,
    title: "Cozy Kids Hoodie",
    category: "kids",
    price: 34.99,
    originalPrice: 49.99,
    rating: 4.5,
    reviews: 73,
    badge: "Sale",
    badgeClass: "sale",
    icon: "🧶",
    color: "#f39c12"
  },
  {
    id: 8,
    title: "Kids Party Wear Set",
    category: "kids",
    price: 54.99,
    originalPrice: 79.99,
    rating: 4.7,
    reviews: 52,
    badge: null,
    icon: "🎀",
    color: "#1abc9c"
  },
  {
    id: 9,
    title: "Denim Overalls",
    category: "kids",
    price: 42.99,
    originalPrice: 59.99,
    rating: 4.3,
    reviews: 41,
    badge: "New",
    badgeClass: "new",
    icon: "👖",
    color: "#2980b9"
  },
  {
    id: 10,
    title: "Leather Crossbody Bag",
    category: "accessories",
    price: 69.99,
    originalPrice: 99.99,
    rating: 4.6,
    reviews: 167,
    badge: "Sale",
    badgeClass: "sale",
    icon: "👜",
    color: "#8e44ad"
  },
  {
    id: 11,
    title: "Classic Aviator Sunglasses",
    category: "accessories",
    price: 24.99,
    originalPrice: 39.99,
    rating: 4.4,
    reviews: 203,
    badge: null,
    icon: "🕶️",
    color: "#34495e"
  },
  {
    id: 12,
    title: "Premium Smart Watch",
    category: "accessories",
    price: 199.99,
    originalPrice: 299.99,
    rating: 4.8,
    reviews: 312,
    badge: "New",
    badgeClass: "new",
    icon: "⌚",
    color: "#2c3e50"
  },
  {
    id: 13,
    title: "Wool Blend Blazer",
    category: "men",
    price: 129.99,
    originalPrice: 179.99,
    rating: 4.6,
    reviews: 58,
    badge: null,
    icon: "🧥",
    color: "#1a1a2e"
  },
  {
    id: 14,
    title: "Silk Evening Gown",
    category: "women",
    price: 149.99,
    originalPrice: 229.99,
    rating: 4.9,
    reviews: 94,
    badge: "New",
    badgeClass: "new",
    icon: "👗",
    color: "#e74c3c"
  },
  {
    id: 15,
    title: "Kids Cartoon Tee Pack",
    category: "kids",
    price: 24.99,
    originalPrice: 34.99,
    rating: 4.2,
    reviews: 136,
    badge: "Sale",
    badgeClass: "sale",
    icon: "👕",
    color: "#f1c40f"
  },
  {
    id: 16,
    title: "Silver Chain Necklace",
    category: "accessories",
    price: 44.99,
    originalPrice: 64.99,
    rating: 4.5,
    reviews: 89,
    badge: null,
    icon: "📿",
    color: "#bdc3c7"
  }
];

// ===== Cart State =====
let cart = JSON.parse(localStorage.getItem("fashionFusionCart")) || [];

// ===== DOM References =====
const productGrid = document.getElementById("productGrid");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartIcon = document.getElementById("cartIcon");
const closeCart = document.getElementById("closeCart");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const filterBtns = document.querySelectorAll(".filter-btn");
const navLinks = document.querySelectorAll(".navbar ul li a");
const newsletterForm = document.getElementById("newsletterForm");

// ===== Render Products =====
function renderProducts(filter = "all", searchTerm = "") {
  productGrid.innerHTML = "";

  let filteredProducts = products;

  if (filter !== "all") {
    filteredProducts = products.filter(p => p.category === filter);
  }

  if (searchTerm.trim() !== "") {
    const term = searchTerm.toLowerCase().trim();
    filteredProducts = filteredProducts.filter(p =>
      p.title.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term)
    );
  }

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = `
      <div class="no-products">
        <i class="fas fa-search" style="font-size:48px;color:#ccc;display:block;margin-bottom:16px;"></i>
        <p style="color:#888;font-size:18px;">No products found matching your search.</p>
      </div>
    `;
    productGrid.style.display = "flex";
    productGrid.style.justifyContent = "center";
    productGrid.style.padding = "60px 0";
    return;
  }

  productGrid.style.display = "grid";
  productGrid.style.padding = "0";

  filteredProducts.forEach(product => {
    const discountPercent = product.originalPrice
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : 0;

    const stars = generateStars(product.rating);

    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      ${product.badge ? `<span class="product-badge ${product.badgeClass}">${product.badge}</span>` : ""}
      <button class="product-wishlist" title="Add to Wishlist">
        <i class="far fa-heart"></i>
      </button>
      <div class="product-image" style="background:linear-gradient(135deg, ${product.color}22, ${product.color}44);">
        <span style="font-size:64px;">${product.icon}</span>
      </div>
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3 class="product-title">${product.title}</h3>
        <div class="product-rating">
          <span class="stars">${stars}</span>
          <span>(${product.reviews})</span>
        </div>
        <div class="product-price">
          <span class="current-price">$${product.price.toFixed(2)}</span>
          ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ""}
          ${discountPercent > 0 ? `<span style="font-size:12px;color:#27ae60;font-weight:600;">-${discountPercent}%</span>` : ""}
        </div>
        <button class="add-to-cart-btn" data-id="${product.id}">
          <i class="fas fa-shopping-bag"></i>
          Add to Cart
        </button>
      </div>
    `;

    productGrid.appendChild(card);
  });

  // Attach event listeners to "Add to Cart" buttons
  document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
    btn.addEventListener("click", function() {
      const id = parseInt(this.dataset.id);
      addToCart(id);
    });
  });

  // Wishlist toggle
  document.querySelectorAll(".product-wishlist").forEach(btn => {
    btn.addEventListener("click", function() {
      const icon = this.querySelector("i");
      icon.classList.toggle("far");
      icon.classList.toggle("fas");
      this.style.color = icon.classList.contains("fas") ? "#e74c3c" : "";
    });
  });
}

// ===== Generate Star Rating =====
function generateStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;

  let stars = "";
  for (let i = 0; i < full; i++) stars += "★";
  if (half) stars += "⯪";
  for (let i = 0; i < empty; i++) stars += "☆";
  return stars;
}

// ===== Cart Functions =====
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      icon: product.icon,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`${product.title} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

function updateQuantity(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem("fashionFusionCart", JSON.stringify(cart));
}

function getCartTotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

function getCartCount() {
  return cart.reduce((count, item) => count + item.quantity, 0);
}

function updateCartUI() {
  // Update cart count badge
  cartCount.textContent = getCartCount();

  // Update cart total
  cartTotal.textContent = `$${getCartTotal().toFixed(2)}`;

  // Render cart items
  renderCartItems();
}

function renderCartItems() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-bag"></i>
        <p>Your cart is empty</p>
        <p style="font-size:14px;color:#aaa;">Add some items to get started!</p>
      </div>
    `;
    return;
  }

  cart.forEach(item => {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
      <div class="cart-item-image">${item.icon}</div>
      <div class="cart-item-details">
        <p class="cart-item-title">${item.title}</p>
        <p class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</p>
        <div class="cart-item-qty">
          <button class="qty-minus" data-id="${item.id}">−</button>
          <span>${item.quantity}</span>
          <button class="qty-plus" data-id="${item.id}">+</button>
        </div>
      </div>
      <button class="cart-item-remove" data-id="${item.id}">
        <i class="fas fa-trash-alt"></i>
      </button>
    `;

    cartItems.appendChild(cartItem);
  });

  // Attach quantity event listeners
  document.querySelectorAll(".qty-minus").forEach(btn => {
    btn.addEventListener("click", function() {
      updateQuantity(parseInt(this.dataset.id), -1);
    });
  });

  document.querySelectorAll(".qty-plus").forEach(btn => {
    btn.addEventListener("click", function() {
      updateQuantity(parseInt(this.dataset.id), 1);
    });
  });

  document.querySelectorAll(".cart-item-remove").forEach(btn => {
    btn.addEventListener("click", function() {
      removeFromCart(parseInt(this.dataset.id));
    });
  });
}

// ===== Toast Notification =====
function showToast(message) {
  // Remove existing toast
  const existingToast = document.querySelector(".toast");
  if (existingToast) existingToast.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
  document.body.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add("show");
  });

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// ===== Cart Sidebar Toggle =====
function openCart() {
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCartSidebar() {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

cartIcon.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartSidebar);
cartOverlay.addEventListener("click", closeCartSidebar);

// ===== Filter Products =====
filterBtns.forEach(btn => {
  btn.addEventListener("click", function() {
    filterBtns.forEach(b => b.classList.remove("active"));
    this.classList.add("active");

    const filter = this.dataset.filter;
    renderProducts(filter, searchInput.value);

    // Scroll to products
    document.getElementById("products").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ===== Navbar Category Links =====
navLinks.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const category = this.dataset.category;

    navLinks.forEach(l => l.classList.remove("active"));
    this.classList.add("active");

    // Update filter buttons to match
    filterBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.filter === category);
    });

    renderProducts(category, searchInput.value);

    if (category === "all") {
      document.getElementById("products").scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      document.querySelector(".hero").scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ===== Hero / Category Card Navigation =====
document.querySelectorAll("[data-category]").forEach(el => {
  if (el.classList.contains("category-card")) {
    el.addEventListener("click", function() {
      const category = this.dataset.category;

      navLinks.forEach(l => l.classList.remove("active"));
      document.querySelector(`.navbar ul li a[data-category="${category}"]`).classList.add("active");

      filterBtns.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === category);
      });

      renderProducts(category, searchInput.value);
      document.getElementById("products").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
});

// Hero buttons
document.querySelectorAll(".hero-actions .btn").forEach(btn => {
  btn.addEventListener("click", function(e) {
    e.preventDefault();
    const category = this.dataset.category;

    navLinks.forEach(l => l.classList.remove("active"));
    document.querySelector(`.navbar ul li a[data-category="${category}"]`).classList.add("active");

    filterBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.filter === category);
    });

    renderProducts(category, searchInput.value);
    document.getElementById("products").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ===== Search =====
function performSearch() {
  const term = searchInput.value;
  const activeFilter = document.querySelector(".filter-btn.active");
  const filter = activeFilter ? activeFilter.dataset.filter : "all";
  renderProducts(filter, term);
}

searchBtn.addEventListener("click", performSearch);
searchInput.addEventListener("keyup", function(e) {
  if (e.key === "Enter") performSearch();
});

// ===== Newsletter Form =====
newsletterForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const email = this.querySelector("input").value;
  showToast(`🎉 Subscribed with ${email}! Welcome to the club.`);
  this.reset();
});

// ===== Checkout =====
document.querySelector(".btn-checkout").addEventListener("click", function() {
  if (cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }

  const total = getCartTotal().toFixed(2);
  showToast(`🎉 Order placed! Total: $${total}. Thank you for shopping!`);
  cart = [];
  saveCart();
  updateCartUI();
  closeCartSidebar();
});

// ===== Initial Render =====
renderProducts("all", "");
updateCartUI();