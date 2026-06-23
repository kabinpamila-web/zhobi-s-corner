/**
 * Zhobi's Corner - Client SPA Application Controller
 * Version: 2026.06.12
 */

// --- PRODUCT DATABASE ---
const PRODUCTS = [
  {
    id: 1,
    name: "Zhobi Pro Desk 2026",
    category: "Workspace Essentials",
    price: 1899.00,
    oldPrice: 2199.00,
    rating: 4.9,
    reviews: 42,
    image: "assets/hero_workspace.png",
    inStock: true,
    isHot: true,
    isAiRec: true,
    desc: "A futuristic electric standing desk built with carbon fiber support struts and a solid matte black oak desktop. Integrates surface-embedded 15W Qi wireless chargers, custom cable routing channels, and a built-in LED ambient display panel.",
    specs: {
      "Desktop Material": "Matte Black Solid Oak & Carbon Fiber",
      "Elevation Range": "65cm - 130cm (Dual Motor)",
      "Charging Surface": "Dual 15W Qi Wireless charging spots",
      "Weight Capacity": "150 kg"
    }
  },
  {
    id: 2,
    name: "Neural Watch Controller",
    category: "Tech & Gadgets",
    price: 499.00,
    oldPrice: null,
    rating: 4.8,
    reviews: 28,
    image: "assets/tech_gadget.png",
    inStock: true,
    isHot: true,
    isAiRec: true,
    desc: "Experience high-fidelity workspace control. The Neural Watch uses miniature surface-muscle sensors to translate subtle wrist gestures into custom macros for coding compilers, design dashboards, and audio engineering mixers.",
    specs: {
      "Casing Material": "Grade-5 Titanium & Sapphire Glass",
      "Sensor Interface": "Electro-myographic (EMG) band",
      "Connectivity": "Bluetooth Ultra-Low Latency 5.4 & RF",
      "Battery Life": "7 Days active use"
    }
  },
  {
    id: 3,
    name: "Spectra Mechanical Keyboard",
    category: "Workspace Essentials",
    price: 279.00,
    oldPrice: 319.00,
    rating: 5.0,
    reviews: 79,
    image: "assets/workspace_essential.png",
    inStock: true,
    isHot: false,
    isAiRec: true,
    desc: "A stunning 75% hot-swappable mechanical keyboard featuring solid aluminum weight bars and translucent double-shot keycaps. Equipped with factory-lubricated Zhobi Linear Violet switches for a deep, marbly acoustical typing response.",
    specs: {
      "Form Factor": "75% Minimalist Layout",
      "Switches": "Zhobi Linear Violet (Pre-lubed, 45g actuation)",
      "Backlight": "North-facing Cyan/Magenta addressable LEDs",
      "Mounting Style": "Gasket mount with PORON dampeners"
    }
  },
  {
    id: 4,
    name: "Acoustic Noise-Cancelling Headphones",
    category: "Tech & Gadgets",
    price: 399.00,
    oldPrice: null,
    rating: 4.7,
    reviews: 134,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400",
    inStock: true,
    isHot: false,
    isAiRec: false,
    desc: "High-resolution wireless headphones featuring custom beryllium drivers. Engineered with intelligent hybrid active noise cancellation (ANC) to suppress chatter and ambient noise in coworking offices and airports.",
    specs: {
      "Driver Diameter": "40mm Pure Beryllium Diaphragm",
      "ANC Suppression": "Up to -45dB active suppression",
      "Frequency Response": "5Hz - 40kHz (Hi-Res Audio)",
      "Battery Capacity": "40 Hours with ANC active"
    }
  },
  {
    id: 5,
    name: "Ergonomic Mesh Task Chair",
    category: "Workspace Essentials",
    price: 850.00,
    oldPrice: 999.00,
    rating: 4.9,
    reviews: 65,
    image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&q=80&w=400",
    inStock: true,
    isHot: false,
    isAiRec: false,
    desc: "Engineered to minimize fatigue during long engineering or design sprints. Features automated lumbar support that conforms to changes in posture, 4D adjustable armrests, and highly breathable, elasticity-balanced mesh fabric.",
    specs: {
      "Mesh Quality": "Elastomer polymer high-durability weave",
      "Recline Angle": "90° to 135° locking positions",
      "Armrests": "Height, angle, depth, and width adjustable",
      "Warranty": "10-Year structural replacement"
    }
  },
  {
    id: 6,
    name: "Dual-Screen Hub & Monitor Dock",
    category: "Professional Tools",
    price: 349.00,
    oldPrice: null,
    rating: 4.6,
    reviews: 18,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=400",
    inStock: true,
    isHot: false,
    isAiRec: false,
    desc: "A robust structural stand and docking station that routes two 4K 144Hz monitors through a single cable. Features a variety of ports for data transfers, external SSD slots, and up to 100W laptop Power Delivery.",
    specs: {
      "Video Output": "2x HDMI 2.1 or 2x DisplayPort 1.4",
      "Upstream Power": "USB-C 100W Laptop Power Delivery",
      "Storage Bay": "Internal M.2 NVMe SSD enclosure slot",
      "Data Transfer": "10 Gbps USB-A and USB-C ports"
    }
  },
  {
    id: 7,
    name: "Premium Leather Desk Pad",
    category: "Smart Accessories",
    price: 89.00,
    oldPrice: 110.00,
    rating: 4.8,
    reviews: 92,
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=400",
    inStock: true,
    isHot: false,
    isAiRec: false,
    desc: "Protect your desk in style. Handcrafted from vegetable-tanned full-grain leather, this desk mat offers a smooth surface optimized for optical mouse tracking. Backed with high-friction natural suede to prevent slippage.",
    specs: {
      "Material": "Full-grain vegetable-tanned leather",
      "Underside": "Soft natural anti-slip suede backing",
      "Dimensions": "900mm x 400mm x 4mm thickness",
      "Stitching": "Hand-sewn waxed linen edges"
    }
  },
  {
    id: 8,
    name: "Merino Wool Tech Blazer",
    category: "Fashion for Professionals",
    price: 299.00,
    oldPrice: null,
    rating: 4.5,
    reviews: 24,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=400",
    inStock: true,
    isHot: false,
    isAiRec: false,
    desc: "The modern uniform for executives and creators. Crafted from water-resistant, ultra-breathable Australian Merino wool. Features tailored athletic cuts, hidden travel passport pockets, and integrated cable routing for in-ear monitors.",
    specs: {
      "Fabric Composition": "85% Merino Wool, 12% Nylon, 3% Lycra",
      "Performance": "Water-repellent, odor-resistant, crease-recovery",
      "Pocket Layout": "Dual exterior welt, 3 zippered security interior",
      "Ventilation": "Laser-perforated underarm details"
    }
  }
];

// --- APP STATE ---
const state = {
  cart: JSON.parse(localStorage.getItem("zhobi_cart")) || [],
  wishlist: JSON.parse(localStorage.getItem("zhobi_wishlist")) || [],
  theme: localStorage.getItem("zhobi_theme") || "dark",
  filters: {
    categories: [],
    priceMin: null,
    priceMax: null,
    stockOnly: true,
    aiRecommended: false
  },
  checkout: {
    step: 1,
    shipping: {},
    payment: {},
    totalPrice: 0.00
  },
  orders: JSON.parse(localStorage.getItem("zhobi_orders")) || [
    {
      id: "ZC-2026-98112",
      date: "June 01, 2026",
      items: [
        { productId: 3, name: "Spectra Mechanical Keyboard", price: 279.00, qty: 1, image: "assets/workspace_essential.png" }
      ],
      subtotal: 279.00,
      tax: 22.32,
      total: 301.32,
      status: "Delivered",
      timelineStep: 4 // Delivered
    }
  ]
};

// --- MOCK TESTIMONIALS ---
const TESTIMONIALS = [
  {
    text: "Zhobi's Corner is the only store that respects professional aesthetics. The Spectra keyboard completely transformed my daily writing speed, and the glassmorphic setup feels incredibly premium.",
    author: "Elena Rostova",
    role: "Senior UX Architect, TechLabs",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    text: "The Pro Standing Desk is built like a tank. No wobbles at high adjustments, and the dual Qi surface charging simplifies my cable layout. Shipping was done in just 2 days.",
    author: "Devon Carter",
    role: "Lead Game Developer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    text: "Being a tech enthusiast, I appreciate components that aren't generic. The Neural Watch gestures worked out of the box with my video rendering timelines. Absolute game changer.",
    author: "Marcus Vance",
    role: "Digital Media Producer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  }
];

// --- CORE APP NAMESPACE ---
const app = {
  
  // --- INITIALIZE APPLICATION ---
  init() {
    this.setupTheme();
    this.setupRouter();
    this.setupEventListeners();
    this.updateBadges();
    this.setupAutocomplete();
    
    // Testimonials autoplay
    this.currentTestimonialIndex = 0;
    this.renderTestimonials();
    this.startTestimonialAutoplay();
    
    console.log("Zhobi's Corner Application initialized successfully.");
  },

  // --- ROUTER SYSTEM ---
  setupRouter() {
    const handleRoute = () => {
      const hash = window.location.hash || "#home";
      const parts = hash.split("?");
      const route = parts[0];
      const queryParams = new URLSearchParams(parts[1] || "");
      
      // Update header scroll class on routing
      window.scrollTo(0, 0);

      // Extract Route and ID if needed
      // e.g. #product/2
      const productMatch = route.match(/^#product\/(\d+)$/);
      
      // Hide all views
      document.querySelectorAll(".view-section").forEach(sec => {
        sec.classList.remove("active");
      });
      
      // Remove active states on nav links
      document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
      });

      if (productMatch) {
        const id = parseInt(productMatch[1]);
        this.renderProductDetail(id);
        document.getElementById("product-view").classList.add("active");
      } else if (route === "#home" || route === "#") {
        this.renderHome();
        document.getElementById("home-view").classList.add("active");
        document.getElementById("nav-home").classList.add("active");
      } else if (route === "#shop") {
        const categoryParam = queryParams.get("category");
        if (categoryParam) {
          state.filters.categories = [categoryParam];
        }
        this.renderShop();
        document.getElementById("shop-view").classList.add("active");
        document.getElementById("nav-shop").classList.add("active");
      } else if (route === "#cart") {
        this.renderCart();
        document.getElementById("cart-view").classList.add("active");
      } else if (route === "#wishlist") {
        this.renderWishlist();
        document.getElementById("wishlist-view").classList.add("active");
      } else if (route === "#checkout") {
        this.renderCheckout();
        document.getElementById("checkout-view").classList.add("active");
      } else if (route === "#profile") {
        this.renderProfile();
        document.getElementById("profile-view").classList.add("active");
        document.getElementById("nav-profile").classList.add("active");
      } else {
        // Fallback home
        this.renderHome();
        document.getElementById("home-view").classList.add("active");
        document.getElementById("nav-home").classList.add("active");
      }

      // Close mobile drawer on routing
      document.getElementById("mobile-nav").classList.remove("open");
    };

    window.addEventListener("hashchange", handleRoute);
    window.addEventListener("DOMContentLoaded", handleRoute);
  },

  // --- STATE PERSISTENCE ---
  saveState() {
    localStorage.setItem("zhobi_cart", JSON.stringify(state.cart));
    localStorage.setItem("zhobi_wishlist", JSON.stringify(state.wishlist));
    localStorage.setItem("zhobi_orders", JSON.stringify(state.orders));
    this.updateBadges();
  },

  updateBadges() {
    const cartCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const wishlistCount = state.wishlist.length;
    
    document.getElementById("cart-badge").textContent = cartCount;
    document.getElementById("wishlist-badge").textContent = wishlistCount;
  },

  // --- EVENT LISTENERS SETUP ---
  setupEventListeners() {
    // Scroll header styling
    window.addEventListener("scroll", () => {
      const header = document.getElementById("main-header");
      if (window.scrollY > 40) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });

    // Mobile Menu
    document.getElementById("mobile-menu-toggle").addEventListener("click", () => {
      document.getElementById("mobile-nav").classList.toggle("open");
    });

    // Light/Dark Theme toggle
    document.getElementById("theme-toggle").addEventListener("click", () => {
      const newTheme = state.theme === "dark" ? "light" : "dark";
      this.setTheme(newTheme);
    });

    // AI Advisor toggles
    document.getElementById("ai-advisor-trigger-btn").addEventListener("click", () => {
      document.getElementById("ai-advisor-chat-panel").classList.toggle("show");
    });

    document.getElementById("ai-advisor-close-btn").addEventListener("click", () => {
      document.getElementById("ai-advisor-chat-panel").classList.remove("show");
    });

    // Send AI message input
    document.getElementById("btn-ai-send-msg").addEventListener("click", () => {
      this.sendAiCustomMessage();
    });

    document.getElementById("ai-chat-input").addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.sendAiCustomMessage();
      }
    });

    // Testimonial Navigation
    document.getElementById("testimonial-prev").addEventListener("click", () => {
      this.navigateTestimonials(-1);
    });

    document.getElementById("testimonial-next").addEventListener("click", () => {
      this.navigateTestimonials(1);
    });

    // Newsletter submit
    document.getElementById("newsletter-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = e.target.querySelector("input").value;
      this.showToast(`Subscribed successfully: ${email}`, "success");
      e.target.reset();
    });

    // Modal close
    document.getElementById("modal-close-btn").addEventListener("click", () => {
      document.getElementById("quickview-modal-overlay").classList.remove("show");
    });

    // Reset filters inside sidebar
    document.getElementById("reset-all-filters").addEventListener("click", () => {
      state.filters = {
        categories: [],
        priceMin: null,
        priceMax: null,
        stockOnly: true,
        aiRecommended: false
      };
      
      // reset checkboxes
      document.querySelectorAll(".sidebar-cat-checkbox").forEach(chk => chk.checked = false);
      document.getElementById("filter-price-min").value = "";
      document.getElementById("filter-price-max").value = "";
      document.getElementById("filter-stock-only").checked = true;
      document.getElementById("filter-ai-recommended").checked = false;
      
      this.renderShop();
      this.showToast("Filters reset successfully.", "info");
    });

    // Apply Price filter inside sidebar
    document.getElementById("apply-price-filter").addEventListener("click", () => {
      const min = parseFloat(document.getElementById("filter-price-min").value);
      const max = parseFloat(document.getElementById("filter-price-max").value);
      state.filters.priceMin = isNaN(min) ? null : min;
      state.filters.priceMax = isNaN(max) ? null : max;
      this.renderShop();
      this.showToast("Price filters applied.", "success");
    });

    // Stock & AI switches
    document.getElementById("filter-stock-only").addEventListener("change", (e) => {
      state.filters.stockOnly = e.target.checked;
      this.renderShop();
    });

    document.getElementById("filter-ai-recommended").addEventListener("change", (e) => {
      state.filters.aiRecommended = e.target.checked;
      this.renderShop();
    });

    // Sorting select inside shop header
    document.getElementById("shop-sort-select").addEventListener("change", () => {
      this.renderShop();
    });

    // Checkout Stripe/PayPal panels switch
    document.getElementById("pay-stripe-btn").addEventListener("click", () => {
      document.getElementById("pay-stripe-btn").classList.add("active");
      document.getElementById("pay-paypal-btn").classList.remove("active");
      document.getElementById("rad-stripe").checked = true;
      document.getElementById("stripe-input-details").style.display = "block";
      document.getElementById("paypal-input-details").style.display = "none";
      document.getElementById("credit-card-preview-container").style.display = "flex";
      
      // set validation rules
      document.getElementById("card-name").required = true;
      document.getElementById("card-num").required = true;
      document.getElementById("card-exp").required = true;
      document.getElementById("card-cvc").required = true;
    });

    document.getElementById("pay-paypal-btn").addEventListener("click", () => {
      document.getElementById("pay-paypal-btn").classList.add("active");
      document.getElementById("pay-stripe-btn").classList.remove("active");
      document.getElementById("rad-paypal").checked = true;
      document.getElementById("stripe-input-details").style.display = "none";
      document.getElementById("paypal-input-details").style.display = "block";
      document.getElementById("credit-card-preview-container").style.display = "none";
      
      // clear validation rules
      document.getElementById("card-name").required = false;
      document.getElementById("card-num").required = false;
      document.getElementById("card-exp").required = false;
      document.getElementById("card-cvc").required = false;
    });
  },

  // --- THEME SYSTEM ---
  setupTheme() {
    this.setTheme(state.theme);
  },

  setTheme(themeName) {
    document.documentElement.setAttribute("data-theme", themeName);
    state.theme = themeName;
    localStorage.setItem("zhobi_theme", themeName);
    
    // Toggle sun/moon icons
    const sunIcon = document.getElementById("theme-icon-sun");
    const moonIcon = document.getElementById("theme-icon-moon");
    if (themeName === "light") {
      sunIcon.style.display = "inline-block";
      moonIcon.style.display = "none";
    } else {
      sunIcon.style.display = "none";
      moonIcon.style.display = "inline-block";
    }
  },

  // --- TOAST SYSTEMS ---
  showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    const icon = type === "success" ? "✓" : (type === "warning" ? "⚠" : "ℹ");
    
    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Trigger animation frame
    setTimeout(() => {
      toast.classList.add("show");
    }, 10);
    
    // Remove after delay
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 3500);
  },

  // --- CAROUSEL: TESTIMONIALS ---
  renderTestimonials() {
    const container = document.getElementById("testimonial-carousel");
    const dotsContainer = document.getElementById("testimonial-dots-container");
    
    container.innerHTML = "";
    dotsContainer.innerHTML = "";

    TESTIMONIALS.forEach((t, index) => {
      const slide = document.createElement("div");
      slide.className = `testimonial-slide ${index === this.currentTestimonialIndex ? "active" : ""}`;
      slide.innerHTML = `
        <div class="testimonial-card">
          <img class="testimonial-avatar" src="${t.avatar}" alt="${t.author}">
          <p class="testimonial-text">"${t.text}"</p>
          <div class="testimonial-author">${t.author}</div>
          <div class="testimonial-role">${t.role}</div>
        </div>
      `;
      container.appendChild(slide);

      const dot = document.createElement("div");
      dot.className = `testimonial-dot ${index === this.currentTestimonialIndex ? "active" : ""}`;
      dot.addEventListener("click", () => {
        this.currentTestimonialIndex = index;
        this.updateTestimonials();
      });
      dotsContainer.appendChild(dot);
    });
  },

  updateTestimonials() {
    const slides = document.querySelectorAll(".testimonial-slide");
    const dots = document.querySelectorAll(".testimonial-dot");
    
    slides.forEach((slide, index) => {
      if (index === this.currentTestimonialIndex) {
        slide.classList.add("active");
      } else {
        slide.classList.remove("active");
      }
    });

    dots.forEach((dot, index) => {
      if (index === this.currentTestimonialIndex) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  },

  navigateTestimonials(direction) {
    this.currentTestimonialIndex += direction;
    if (this.currentTestimonialIndex >= TESTIMONIALS.length) {
      this.currentTestimonialIndex = 0;
    } else if (this.currentTestimonialIndex < 0) {
      this.currentTestimonialIndex = TESTIMONIALS.length - 1;
    }
    this.updateTestimonials();
    this.resetTestimonialAutoplay();
  },

  startTestimonialAutoplay() {
    this.testimonialInterval = setInterval(() => {
      this.currentTestimonialIndex = (this.currentTestimonialIndex + 1) % TESTIMONIALS.length;
      this.updateTestimonials();
    }, 6000);
  },

  resetTestimonialAutoplay() {
    clearInterval(this.testimonialInterval);
    this.startTestimonialAutoplay();
  },

  // --- HOME VIEW RENDER ---
  renderHome() {
    const container = document.getElementById("trending-products-container");
    container.innerHTML = "";
    
    // Grab first 4 products for trending home section
    const trendingList = PRODUCTS.slice(0, 4);
    
    trendingList.forEach(prod => {
      const card = this.createProductCardHtml(prod);
      container.appendChild(card);
    });
  },

  // --- SHOP VIEW RENDER & FILTER ---
  renderShop() {
    const productsGrid = document.getElementById("shop-products-grid");
    const categoryFilterList = document.getElementById("category-filter-list");
    productsGrid.innerHTML = "";
    
    // Get unique categories
    const categories = [...new Set(PRODUCTS.map(p => p.category))];
    
    // Render Category sidebar checkboxes if empty
    if (categoryFilterList.innerHTML.trim() === "") {
      categories.forEach(cat => {
        const li = document.createElement("li");
        const isChecked = state.filters.categories.includes(cat);
        li.innerHTML = `
          <label class="filter-checkbox-item">
            <input type="checkbox" value="${cat}" class="sidebar-cat-checkbox" ${isChecked ? "checked" : ""}>
            <span>${cat}</span>
          </label>
        `;
        // Listen to change
        li.querySelector("input").addEventListener("change", (e) => {
          if (e.target.checked) {
            state.filters.categories.push(e.target.value);
          } else {
            state.filters.categories = state.filters.categories.filter(c => c !== e.target.value);
          }
          this.renderShop();
        });
        categoryFilterList.appendChild(li);
      });
    }

    // Filter Products
    let filtered = PRODUCTS.filter(prod => {
      // Category filter
      if (state.filters.categories.length > 0 && !state.filters.categories.includes(prod.category)) {
        return false;
      }
      // Price filters
      if (state.filters.priceMin !== null && prod.price < state.filters.priceMin) {
        return false;
      }
      if (state.filters.priceMax !== null && prod.price > state.filters.priceMax) {
        return false;
      }
      // Stock filter
      if (state.filters.stockOnly && !prod.inStock) {
        return false;
      }
      // AI Recommended filter
      if (state.filters.aiRecommended && !prod.isAiRec) {
        return false;
      }
      return true;
    });

    // Sorting
    const sortVal = document.getElementById("shop-sort-select").value;
    if (sortVal === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    } // 'featured' keeps original database order

    // Render results
    document.getElementById("results-count").textContent = `Showing ${filtered.length} products`;

    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1; width: 100%;">
          <div class="empty-state-icon">🔍</div>
          <h3 class="empty-state-title">No Products Found</h3>
          <p class="empty-state-desc">Try resetting your filter parameters or widening your search ranges.</p>
        </div>
      `;
    } else {
      filtered.forEach(prod => {
        const card = this.createProductCardHtml(prod);
        productsGrid.appendChild(card);
      });
    }
  },

  // --- PRODUCT DETAIL VIEW RENDER ---
  renderProductDetail(id) {
    const container = document.getElementById("product-detail-container");
    const prod = PRODUCTS.find(p => p.id === id);
    
    if (!prod) {
      container.innerHTML = `<div class="empty-state"><p class="empty-state-title">Product not found</p></div>`;
      return;
    }

    const isWishlisted = state.wishlist.includes(prod.id);
    const specRows = Object.entries(prod.specs).map(([name, value]) => `
      <div class="spec-row">
        <span class="spec-name">${name}</span>
        <span class="spec-value">${value}</span>
      </div>
    `).join("");

    container.innerHTML = `
      <div class="product-detail-grid">
        <div class="product-detail-gallery">
          <div class="product-detail-img-large">
            <img id="detail-main-img" src="${prod.image}" alt="${prod.name}">
          </div>
          <div class="product-detail-gallery-thumbs">
            <div class="product-thumb active" onclick="document.getElementById('detail-main-img').src = '${prod.image}'; document.querySelectorAll('.product-thumb').forEach(t=>t.classList.remove('active')); this.classList.add('active');">
              <img src="${prod.image}" alt="Primary preview">
            </div>
            <div class="product-thumb" onclick="document.getElementById('detail-main-img').src = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400'; document.querySelectorAll('.product-thumb').forEach(t=>t.classList.remove('active')); this.classList.add('active');">
              <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400" alt="Workspace angle">
            </div>
          </div>
        </div>

        <div class="product-detail-info">
          <span class="product-detail-category">${prod.category}</span>
          <h2 class="product-detail-title">${prod.name}</h2>
          
          <div class="product-detail-meta">
            <div class="stars">${"★".repeat(Math.round(prod.rating))}${"☆".repeat(5-Math.round(prod.rating))}</div>
            <span class="review-count">(${prod.reviews} engineering reviews)</span>
          </div>

          <div class="product-detail-price" style="margin-bottom: 24px;">
            ${prod.oldPrice ? `<span class="product-price-old">$${prod.oldPrice.toFixed(2)}</span>` : ""}
            $${prod.price.toFixed(2)}
          </div>

          <p class="product-detail-desc">${prod.desc}</p>

          <h4 style="margin-bottom: 12px; font-weight: 700;">Specifications</h4>
          <div class="product-specs">
            ${specRows}
          </div>

          <div class="product-detail-actions">
            <div class="quantity-picker">
              <button class="quantity-btn" onclick="const q = document.getElementById('detail-qty'); if(parseInt(q.textContent)>1) q.textContent = parseInt(q.textContent)-1;">-</button>
              <div class="quantity-value" id="detail-qty">1</div>
              <button class="quantity-btn" onclick="const q = document.getElementById('detail-qty'); q.textContent = parseInt(q.textContent)+1;">+</button>
            </div>
            
            <button class="btn-primary" onclick="app.addToCart(${prod.id}, parseInt(document.getElementById('detail-qty').textContent));">
              Add to Workspace Cart
            </button>

            <button class="wishlist-btn-large ${isWishlisted ? "active" : ""}" id="detail-wishlist-btn" onclick="app.toggleWishlist(${prod.id}); this.classList.toggle('active');">
              ❤
            </button>
          </div>
        </div>
      </div>
    `;
  },

  // --- WISHLIST VIEW RENDER ---
  renderWishlist() {
    const grid = document.getElementById("wishlist-products-grid");
    grid.innerHTML = "";
    
    const items = PRODUCTS.filter(p => state.wishlist.includes(p.id));
    
    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1; width: 100%;">
          <div class="empty-state-icon">❤</div>
          <h3 class="empty-state-title">Wishlist is Empty</h3>
          <p class="empty-state-desc">Tap the heart icon on any product cards to save them to your active collection.</p>
          <a href="#shop" class="btn-primary">Browse Collections</a>
        </div>
      `;
    } else {
      items.forEach(prod => {
        const card = this.createProductCardHtml(prod);
        grid.appendChild(card);
      });
    }
  },

  // --- CART VIEW RENDER ---
  renderCart() {
    const root = document.getElementById("cart-layout-container");
    root.innerHTML = "";

    if (state.cart.length === 0) {
      root.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🛒</div>
          <h3 class="empty-state-title">Your Cart is Empty</h3>
          <p class="empty-state-desc">You haven't added any professional gear to your workspace shopping cart yet.</p>
          <a href="#shop" class="btn-primary">Shop Professional Gear</a>
        </div>
      `;
      return;
    }

    // Render cart items
    let rowsHtml = "";
    let subtotal = 0;

    state.cart.forEach(item => {
      const itemTotal = item.product.price * item.qty;
      subtotal += itemTotal;
      
      rowsHtml += `
        <div class="cart-item-row" data-id="${item.product.id}">
          <img class="cart-item-img" src="${item.product.image}" alt="${item.product.name}">
          
          <div class="cart-item-info">
            <span class="cart-item-category">${item.product.category}</span>
            <span class="cart-item-name">${item.product.name}</span>
          </div>

          <div class="quantity-picker">
            <button class="quantity-btn" onclick="app.updateCartQty(${item.product.id}, -1)">-</button>
            <div class="quantity-value">${item.qty}</div>
            <button class="quantity-btn" onclick="app.updateCartQty(${item.product.id}, 1)">+</button>
          </div>

          <div class="cart-item-price">$${itemTotal.toFixed(2)}</div>
          
          <button class="cart-item-remove" onclick="app.removeFromCart(${item.product.id})">×</button>
        </div>
      `;
    });

    const tax = subtotal * 0.08; // 8% estimated VAT/Sales tax
    const grandTotal = subtotal + tax;

    root.innerHTML = `
      <div class="cart-layout">
        <div class="cart-items-panel">
          ${rowsHtml}
        </div>
        
        <aside class="cart-summary-panel">
          <h3 class="summary-title">Order Cost</h3>
          <div class="summary-row">
            <span>Subtotal</span>
            <span>$${subtotal.toFixed(2)}</span>
          </div>
          <div class="summary-row">
            <span>Shipping</span>
            <span style="color: var(--accent-blue); font-weight:600;">FREE Express</span>
          </div>
          <div class="summary-row">
            <span>Estimated VAT (8%)</span>
            <span>$${tax.toFixed(2)}</span>
          </div>
          <div class="summary-row total">
            <span>Estimated Total</span>
            <span class="summary-total-price">$${grandTotal.toFixed(2)}</span>
          </div>
          
          <a href="#checkout" class="btn-primary btn-checkout-summary">
            Proceed to Checkout
          </a>
        </aside>
      </div>
    `;
  },

  // --- CHECKOUT PROCESS SYSTEMS ---
  renderCheckout() {
    if (state.cart.length === 0 && state.checkout.step !== 3) {
      window.location.hash = "#cart";
      return;
    }

    // Populate checkout order items sidebar summary
    const summaryList = document.getElementById("checkout-order-summary-items");
    summaryList.innerHTML = "";
    
    let subtotal = 0;
    state.cart.forEach(item => {
      const itemTotal = item.product.price * item.qty;
      subtotal += itemTotal;

      const mini = document.createElement("div");
      mini.className = "checkout-order-item-mini";
      mini.innerHTML = `
        <img src="${item.product.image}" alt="${item.product.name}">
        <div class="checkout-order-item-mini-info">
          <span class="checkout-order-item-mini-name">${item.product.name}</span>
          <span class="checkout-order-item-mini-qty">Qty: ${item.qty}</span>
        </div>
        <span class="checkout-order-item-mini-price">$${itemTotal.toFixed(2)}</span>
      `;
      summaryList.appendChild(mini);
    });

    const tax = subtotal * 0.08;
    const total = subtotal + tax;
    state.checkout.totalPrice = total;

    document.getElementById("checkout-summary-subtotal").textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById("checkout-summary-tax").textContent = `$${tax.toFixed(2)}`;
    document.getElementById("checkout-summary-total").textContent = `$${total.toFixed(2)}`;
    
    // Setup initial fields from profile or default
    document.getElementById("shipping-first").value = "Alex";
    document.getElementById("shipping-last").value = "Architect";
    document.getElementById("shipping-address").value = "456 Main Frame Loop";
    document.getElementById("shipping-city").value = "Palo Alto";
    document.getElementById("shipping-zip").value = "94301";
  },

  nextCheckoutStep() {
    if (state.checkout.step === 1) {
      // Capture shipping details
      state.checkout.shipping = {
        first: document.getElementById("shipping-first").value,
        last: document.getElementById("shipping-last").value,
        address: document.getElementById("shipping-address").value,
        city: document.getElementById("shipping-city").value,
        zip: document.getElementById("shipping-zip").value,
        country: document.getElementById("shipping-country").value,
        phone: document.getElementById("shipping-phone").value
      };

      state.checkout.step = 2;
      this.updateCheckoutUi();
    }
  },

  prevCheckoutStep() {
    if (state.checkout.step === 2) {
      state.checkout.step = 1;
      this.updateCheckoutUi();
    }
  },

  updateCheckoutUi() {
    // Toggles active forms
    document.getElementById("checkout-step-1-form").classList.remove("active");
    document.getElementById("checkout-step-2-form").classList.remove("active");
    document.getElementById("checkout-step-3-form").classList.remove("active");
    
    document.getElementById(`checkout-step-${state.checkout.step}-form`).classList.add("active");

    // Timeline step updates
    document.getElementById("step-node-1").className = "checkout-step-node completed";
    document.getElementById("step-node-2").className = "checkout-step-node";
    document.getElementById("step-node-3").className = "checkout-step-node";

    if (state.checkout.step === 2) {
      document.getElementById("step-node-2").className = "checkout-step-node active";
      document.getElementById("checkout-progress-bar").style.width = "50%";
    } else if (state.checkout.step === 3) {
      document.getElementById("step-node-2").className = "checkout-step-node completed";
      document.getElementById("step-node-3").className = "checkout-step-node completed active";
      document.getElementById("checkout-progress-bar").style.width = "100%";
    } else {
      document.getElementById("step-node-1").className = "checkout-step-node active";
      document.getElementById("checkout-progress-bar").style.width = "0%";
    }
  },

  submitPayment() {
    const isPaypal = document.getElementById("rad-paypal").checked;
    
    // Simulate loading
    const payBtn = document.getElementById("btn-complete-checkout");
    payBtn.disabled = true;
    payBtn.textContent = "Processing payment...";

    setTimeout(() => {
      // Build order record
      const orderId = `ZC-2026-${Math.floor(10000 + Math.random() * 90000)}`;
      const today = new Date();
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      const dateStr = today.toLocaleDateString("en-US", options);
      
      const deliveryDate = new Date();
      deliveryDate.setDate(today.getDate() + 3);
      const deliveryStr = deliveryDate.toLocaleDateString("en-US", options);

      const subtotal = state.cart.reduce((sum, item) => sum + (item.product.price * item.qty), 0);
      const tax = subtotal * 0.08;
      const total = subtotal + tax;

      const orderObj = {
        id: orderId,
        date: dateStr,
        items: state.cart.map(item => ({
          productId: item.product.id,
          name: item.product.name,
          price: item.product.price,
          qty: item.qty,
          image: item.product.image
        })),
        subtotal: subtotal,
        tax: tax,
        total: total,
        status: "Processing",
        timelineStep: 1 // Processing
      };

      // Save to history
      state.orders.unshift(orderObj);
      
      // Clear cart
      state.cart = [];
      
      this.saveState();

      // Show Success panel details
      document.getElementById("success-order-id").textContent = orderObj.id;
      document.getElementById("success-eta").textContent = deliveryStr;
      document.getElementById("success-total-price").textContent = `$${total.toFixed(2)}`;

      state.checkout.step = 3;
      this.updateCheckoutUi();
      this.showToast("Order placed successfully!", "success");
      
      // Reset button
      payBtn.disabled = false;
      payBtn.textContent = "Pay & Complete Order";
    }, 2000);
  },

  // --- PROFILE VIEW RENDER ---
  renderProfile() {
    const list = document.getElementById("profile-orders-list");
    list.innerHTML = "";

    if (state.orders.length === 0) {
      list.innerHTML = `<p style="color:var(--text-secondary);">No order history available.</p>`;
      return;
    }

    state.orders.forEach(order => {
      const itemsHtml = order.items.map(item => `
        <div class="checkout-order-item-mini" style="margin-bottom: 8px;">
          <img src="${item.image}" alt="${item.name}">
          <div class="checkout-order-item-mini-info">
            <strong>${item.name}</strong>
            <span style="font-size:11px; color:var(--text-muted);">Qty: ${item.qty} @ $${item.price.toFixed(2)}</span>
          </div>
        </div>
      `).join("");

      // Status badges
      const statusClass = order.status === "Delivered" ? "status-delivered" : "status-processing";

      // Calculate timeline widths
      let timelineProgress = "0%";
      if (order.timelineStep === 2) timelineProgress = "33%";
      else if (order.timelineStep === 3) timelineProgress = "66%";
      else if (order.timelineStep === 4) timelineProgress = "100%";

      list.innerHTML += `
        <div class="order-card">
          <div class="order-card-header">
            <div class="order-id-date">
              <span class="order-id">Order ID: ${order.id}</span>
              <span class="order-date">Placed on ${order.date}</span>
            </div>
            <span class="order-status-badge ${statusClass}">${order.status}</span>
          </div>

          <div class="order-card-items" style="border-bottom: 1px solid var(--glass-border); padding-bottom: 16px;">
            ${itemsHtml}
          </div>

          <div style="display:flex; justify-content:space-between; margin-top: 12px; font-size:14px;">
            <span>Total: <strong>$${order.total.toFixed(2)}</strong> (tax included)</span>
            <span style="color:var(--accent-blue);">Express Tracked Shipment</span>
          </div>

          <!-- Timeline Tracker -->
          <div class="order-tracking-timeline">
            <div class="order-tracking-line" style="width: ${timelineProgress};"></div>
            
            <div class="tracking-node ${order.timelineStep >= 1 ? 'completed' : ''}">
              <div class="tracking-dot"></div>
              <span class="tracking-label">Confirmed</span>
            </div>
            <div class="tracking-node ${order.timelineStep >= 2 ? 'completed' : ''}">
              <div class="tracking-dot"></div>
              <span class="tracking-label">Packaging</span>
            </div>
            <div class="tracking-node ${order.timelineStep >= 3 ? 'completed' : ''}">
              <div class="tracking-dot"></div>
              <span class="tracking-label">Shipped</span>
            </div>
            <div class="tracking-node ${order.timelineStep >= 4 ? 'completed' : ''}">
              <div class="tracking-dot"></div>
              <span class="tracking-label">Delivered</span>
            </div>
          </div>
        </div>
      `;
    });
  },

  // --- AUTOCOMPLETE SEARCH ENGINE ---
  setupAutocomplete() {
    const input = document.getElementById("search-input");
    const dropdown = document.getElementById("search-dropdown");

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        dropdown.classList.remove("show");
        return;
      }

      // Filter matches
      const matches = PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q)
      ).slice(0, 5); // Limit 5

      dropdown.innerHTML = "";

      if (matches.length === 0) {
        dropdown.innerHTML = `<div style="padding: 12px 16px; font-size: 13px; color: var(--text-muted);">No items match query.</div>`;
      } else {
        dropdown.innerHTML = `<div class="autocomplete-section-title">Products</div>`;
        matches.forEach(p => {
          const item = document.createElement("div");
          item.className = "autocomplete-item";
          item.innerHTML = `
            <img class="autocomplete-item-img" src="${p.image}" alt="${p.name}">
            <div class="autocomplete-item-info">
              <span class="autocomplete-item-title">${p.name}</span>
              <span class="autocomplete-item-price">$${p.price.toFixed(2)}</span>
            </div>
          `;
          
          item.addEventListener("click", () => {
            input.value = "";
            dropdown.classList.remove("show");
            window.location.hash = `#product/${p.id}`;
          });

          dropdown.appendChild(item);
        });
      }

      dropdown.classList.add("show");
    });

    // Close when clicking outside
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-container")) {
        dropdown.classList.remove("show");
      }
    });
  },

  // --- AI RECOMMENDATIONS CHAT CURATOR ---
  sendAiProfile(profileName) {
    this.addChatMsg(profileName, "user");
    
    // Simulate AI loading typing
    this.addChatMsg("Curating recommendation list...", "ai loading");
    
    setTimeout(() => {
      // Remove loading message
      const chatBox = document.getElementById("ai-advisor-chat-box");
      const loading = chatBox.querySelector(".loading");
      if (loading) loading.remove();

      let recs = [];
      let responseText = "";

      if (profileName.includes("Architect")) {
        recs = [PRODUCTS.find(p=>p.id===1), PRODUCTS.find(p=>p.id===3)];
        responseText = "As a Software Architect, you need heavy structural desk dynamics and an incredibly tactile, acoustic typing tool. Here is my recommended setup:";
      } else if (profileName.includes("3D Creator")) {
        recs = [PRODUCTS.find(p=>p.id===2), PRODUCTS.find(p=>p.id===6)];
        responseText = "For 3D designs and render pipelines, low gesture latency and screen interfaces are critical. I suggest these workflow tools:";
      } else {
        recs = [PRODUCTS.find(p=>p.id===3), PRODUCTS.find(p=>p.id===7)];
        responseText = "For desk minimalism, compact components and rich textures create a clean mental canvas. Check these custom essentials:";
      }

      this.addChatMsg(responseText, "ai");

      // Inject custom items layout directly into chat box
      recs.forEach(p => {
        const row = document.createElement("div");
        row.className = "autocomplete-item";
        row.style.background = "rgba(255,255,255,0.02)";
        row.style.border = "1px solid var(--glass-border)";
        row.style.borderRadius = "var(--border-radius-md)";
        row.style.marginTop = "6px";
        row.style.padding = "10px";
        row.style.cursor = "pointer";
        row.innerHTML = `
          <img class="autocomplete-item-img" src="${p.image}" alt="${p.name}">
          <div class="autocomplete-item-info">
            <span class="autocomplete-item-title" style="font-size:12px; font-weight:700;">${p.name}</span>
            <span class="autocomplete-item-price" style="font-size:11px;">$${p.price.toFixed(2)}</span>
          </div>
        `;
        row.addEventListener("click", () => {
          document.getElementById("ai-advisor-chat-panel").classList.remove("show");
          window.location.hash = `#product/${p.id}`;
        });
        chatBox.appendChild(row);
      });

      chatBox.scrollTop = chatBox.scrollHeight;
    }, 1500);
  },

  sendAiCustomMessage() {
    const input = document.getElementById("ai-chat-input");
    const q = input.value.trim();
    if (!q) return;

    this.addChatMsg(q, "user");
    input.value = "";

    this.addChatMsg("Evaluating workflow constraints...", "ai loading");

    setTimeout(() => {
      const chatBox = document.getElementById("ai-advisor-chat-box");
      const loading = chatBox.querySelector(".loading");
      if (loading) loading.remove();

      let answer = "Interesting requirement. For tailored solutions, I advise checking our high-performance line: the Spectra mechanical keyboard features lubed switches that reduces finger joint strain, while the Neural Watch allows gesture macro-mapping. You can search these inside our search bar or access them via the Shop page!";
      
      const qLower = q.toLowerCase();
      if (qLower.includes("key") || qLower.includes("type") || qLower.includes("switch")) {
        answer = "I highly recommend the Spectra mechanical keyboard. It features Gasket mounts and lubed Linear Violet switches, offering a deep marbly acoustics, making typing comfortable.";
      } else if (qLower.includes("desk") || qLower.includes("stand")) {
        answer = "The Zhobi Pro Desk is custom-designed for this. With dual electric motors, built-in dual surface wireless charging and high support capacity, it optimizes desk spaces.";
      } else if (qLower.includes("watch") || qLower.includes("gesture") || qLower.includes("control")) {
        answer = "Our Neural Watch Controller offers gesture muscle control, converting wrist sweeps to timeline edits, code compiles, or canvas zooms.";
      }

      this.addChatMsg(answer, "ai");
    }, 1200);
  },

  addChatMsg(text, sender) {
    const chatBox = document.getElementById("ai-advisor-chat-box");
    const msg = document.createElement("div");
    msg.className = `chat-msg ${sender === 'user' ? 'chat-msg-user' : 'chat-msg-ai'} ${sender === 'ai loading' ? 'loading' : ''}`;
    msg.textContent = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
  },

  // --- ACTIONS SYSTEM: ADD/REMOVE FROM CART/WISHLIST ---
  addToCart(id, qty = 1) {
    const prod = PRODUCTS.find(p => p.id === id);
    if (!prod) return;

    const existing = state.cart.find(item => item.product.id === id);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ product: prod, qty: qty });
    }

    this.saveState();
    this.showToast(`Added ${qty}x ${prod.name} to Cart.`, "success");
    
    // Quick re-render if we are in cart page
    if (window.location.hash === "#cart") {
      this.renderCart();
    }
  },

  updateCartQty(id, change) {
    const item = state.cart.find(i => i.product.id === id);
    if (!item) return;

    item.qty += change;
    if (item.qty <= 0) {
      this.removeFromCart(id);
    } else {
      this.saveState();
      this.renderCart();
    }
  },

  removeFromCart(id) {
    const prod = PRODUCTS.find(p => p.id === id);
    state.cart = state.cart.filter(item => item.product.id !== id);
    this.saveState();
    this.renderCart();
    if (prod) {
      this.showToast(`Removed ${prod.name} from Cart.`, "warning");
    }
  },

  toggleWishlist(id) {
    const prod = PRODUCTS.find(p => p.id === id);
    if (!prod) return;

    const index = state.wishlist.indexOf(id);
    if (index > -1) {
      state.wishlist.splice(index, 1);
      this.showToast(`Removed ${prod.name} from Wishlist.`, "warning");
    } else {
      state.wishlist.push(id);
      this.showToast(`Saved ${prod.name} to Wishlist.`, "success");
    }
    this.saveState();

    // Toggle active state classes on any page matching ID
    document.querySelectorAll(`.wishlist-toggle[data-id="${id}"]`).forEach(btn => {
      btn.classList.toggle("active");
    });

    if (window.location.hash === "#wishlist") {
      this.renderWishlist();
    }
  },

  // --- MODAL: QUICK VIEW FUNCTION ---
  openQuickView(id) {
    const prod = PRODUCTS.find(p => p.id === id);
    if (!prod) return;

    const content = document.getElementById("modal-product-content");
    content.innerHTML = `
      <div class="product-detail-grid" style="gap: 30px; margin-top: 10px;">
        <div class="product-detail-img-large" style="height: 380px;">
          <img src="${prod.image}" alt="${prod.name}">
        </div>
        <div class="product-detail-info">
          <span class="product-detail-category">${prod.category}</span>
          <h2 class="product-detail-title" style="font-size: 28px;">${prod.name}</h2>
          
          <div class="product-detail-price" style="margin-bottom: 16px; font-size: 24px;">
            $${prod.price.toFixed(2)}
          </div>
          
          <p class="product-detail-desc" style="font-size: 14px; margin-bottom: 20px;">${prod.desc}</p>
          
          <div style="display:flex; gap: 12px;">
            <button class="btn-primary" onclick="app.addToCart(${prod.id}, 1); document.getElementById('quickview-modal-overlay').classList.remove('show');" style="flex-grow:1;">
              Add to Cart
            </button>
            <a href="#product/${prod.id}" class="btn-secondary" onclick="document.getElementById('quickview-modal-overlay').classList.remove('show');" style="padding: 14px 20px;">
              Full Details
            </a>
          </div>
        </div>
      </div>
    `;

    document.getElementById("quickview-modal-overlay").classList.add("show");
  },

  // --- HELPER: GENERATE HTML FOR PRODUCT CARD ---
  createProductCardHtml(prod) {
    const isWishlisted = state.wishlist.includes(prod.id);
    const card = document.createElement("div");
    card.className = "product-card";
    
    // Build badges
    let badgesHtml = "";
    if (prod.isAiRec) badgesHtml += `<span class="product-badge-ai">AI Choice</span>`;
    if (prod.isHot) badgesHtml += `<span class="product-badge-hot">Hot</span>`;

    card.innerHTML = `
      <div class="product-img-wrap">
        <div class="product-badges">${badgesHtml}</div>
        <button class="wishlist-toggle ${isWishlisted ? 'active' : ''}" data-id="${prod.id}" onclick="event.stopPropagation(); app.toggleWishlist(${prod.id});" aria-label="Add to Wishlist">
          ❤
        </button>
        <img class="product-img" src="${prod.image}" alt="${prod.name}">
        
        <div class="product-actions-hover">
          <button class="btn-icon-label btn-quickview" onclick="event.stopPropagation(); app.openQuickView(${prod.id});">
            <span>Quick View</span>
          </button>
        </div>
      </div>

      <div class="product-content" onclick="window.location.hash = '#product/${prod.id}'">
        <span class="product-category">${prod.category}</span>
        <h3 class="product-title">${prod.name}</h3>
        
        <div class="product-rating">
          <div class="stars">${"★".repeat(Math.round(prod.rating))}${"☆".repeat(5-Math.round(prod.rating))}</div>
          <span class="review-count">(${prod.reviews})</span>
        </div>

        <div class="product-footer">
          <div class="product-price">
            ${prod.oldPrice ? `<span class="product-price-old">$${prod.oldPrice.toFixed(2)}</span>` : ""}
            $${prod.price.toFixed(2)}
          </div>
          <button class="btn-add-cart-circle" onclick="event.stopPropagation(); app.addToCart(${prod.id}, 1);" aria-label="Add to Cart">
            +
          </button>
        </div>
      </div>
    `;
    return card;
  }
};

// --- RUN INITIALIZATION ON WINDOW LOAD ---
window.onload = () => {
  app.init();
};
