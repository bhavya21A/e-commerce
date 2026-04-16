const products = [
  {
    id: "tempo-watch",
    name: "Tempo Watch",
    category: "style",
    price: 128,
    rating: "4.9",
    badge: "Best seller",
    heat: 94,
    stock: 7,
    vibe: ["status", "gift", "creator"],
    description: "Minimal timepiece for daily wear, launch photos, and gifting.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "pulse-headphones",
    name: "Pulse Headphones",
    category: "tech",
    price: 174,
    rating: "4.8",
    badge: "New",
    heat: 87,
    stock: 11,
    vibe: ["status", "creator"],
    description: "Clean audio gear for focused work, travel, and quiet routines.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "field-runner",
    name: "Field Runner",
    category: "style",
    price: 96,
    rating: "4.7",
    badge: "Drop",
    heat: 91,
    stock: 5,
    vibe: ["status", "creator"],
    description: "Bold sneakers made for energetic campaigns and launch bundles.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "clarity-serum",
    name: "Clarity Serum",
    category: "care",
    price: 48,
    rating: "5.0",
    badge: "Clean",
    heat: 76,
    stock: 14,
    vibe: ["calm", "gift"],
    description: "A calm daily ritual for shelves, travel kits, and fresh starts.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "market-tote",
    name: "Market Tote",
    category: "style",
    price: 64,
    rating: "4.8",
    badge: "Giftable",
    heat: 82,
    stock: 9,
    vibe: ["gift", "creator"],
    description: "A flexible carryall for markets, studios, and weekend errands.",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "linen-lamp",
    name: "Linen Lamp",
    category: "home",
    price: 142,
    rating: "4.6",
    badge: "Warm",
    heat: 69,
    stock: 6,
    vibe: ["calm", "gift"],
    description: "A warm home accent for reading corners, counters, and desks.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "desk-set",
    name: "Desk Set",
    category: "home",
    price: 88,
    rating: "4.8",
    badge: "Curated",
    heat: 74,
    stock: 10,
    vibe: ["calm", "status"],
    description: "A focused workspace bundle for founders, studios, and operators.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "daily-cleanser",
    name: "Daily Cleanser",
    category: "care",
    price: 36,
    rating: "4.9",
    badge: "Fresh",
    heat: 79,
    stock: 18,
    vibe: ["calm", "gift"],
    description: "A simple replenishable item that keeps the catalog feeling active.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80"
  }
];

const state = {
  cart: new Map(),
  filter: "all",
  wishlist: new Set(),
  themeIndex: 0,
  spotlight: null,
  sort: "default",
  model: "petite",
  tone: "warm",
  size: "M-L"
};

const themes = [
  { id: "", label: "Electric pop" },
  { id: "fresh", label: "Fresh flash" },
  { id: "punch", label: "Punch mode" }
];

const productGrid = document.querySelector("[data-products]");
const filters = document.querySelectorAll("[data-filter]");
const cart = document.querySelector("[data-cart]");
const overlay = document.querySelector("[data-overlay]");
const cartItems = document.querySelector("[data-cart-items]");
const cartEmpty = document.querySelector("[data-cart-empty]");
const cartCount = document.querySelector("[data-cart-count]");
const mobileCartCount = document.querySelector("[data-cart-count-mobile]");
const cartTotal = document.querySelector("[data-cart-total]");
const toast = document.querySelector("[data-toast]");
const quizResult = document.querySelector("[data-quiz-result]");
const modelStage = document.querySelector("[data-model-stage]");
const modelImage = document.querySelector("[data-model-image]");
const analysisCard = document.querySelector("[data-analysis-card]");
const fitScore = document.querySelector("[data-fit-score]");
let toastTimer;

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

const fitStudio = {
  models: {
    petite: {
      image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
      scale: 1.02,
      rotate: "-3deg",
      score: 94,
      note: "Cropped layers, visible ankles, and compact accessories keep the look balanced."
    },
    curvy: {
      image: "https://images.unsplash.com/photo-1554412933-514a83d2f3c8?auto=format&fit=crop&w=900&q=80",
      scale: 1.05,
      rotate: "3deg",
      score: 92,
      note: "Structured accessories and clean color contrast keep the silhouette intentional."
    },
    tall: {
      image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=80",
      scale: 1,
      rotate: "-5deg",
      score: 96,
      note: "Long lines, sporty shoes, and a statement watch make the outfit feel editorial."
    },
    athletic: {
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
      scale: 1.04,
      rotate: "2deg",
      score: 93,
      note: "Sharp sneakers, a practical tote, and clean metallic details match an active wardrobe."
    }
  },
  tones: {
    warm: {
      title: "Warm undertone match",
      palette: "coral, cream, bright green, and gold accents",
      glow: "rgba(255, 126, 72, 0.38)"
    },
    cool: {
      title: "Cool undertone match",
      palette: "icy blue, silver, optic white, and berry details",
      glow: "rgba(49, 215, 255, 0.34)"
    },
    neutral: {
      title: "Neutral undertone match",
      palette: "soft white, mint, charcoal, and balanced brights",
      glow: "rgba(127, 214, 183, 0.34)"
    },
    deep: {
      title: "Deep contrast match",
      palette: "black, hot pink, sharp white, and saturated green",
      glow: "rgba(255, 61, 127, 0.36)"
    }
  }
};

const fullLookIds = ["field-runner", "market-tote", "tempo-watch"];

function renderProducts() {
  let visibleProducts = state.filter === "all"
    ? products
    : products.filter((product) => product.category === state.filter);

  visibleProducts = [...visibleProducts].sort((a, b) => {
    if (state.sort === "premium") return b.price - a.price;
    if (state.sort === "social") return b.heat - a.heat;
    if (state.sort === "value") return b.rating - a.rating || a.price - b.price;
    return 0;
  });

  productGrid.innerHTML = visibleProducts.map((product, index) => `
    <article class="product-card ${state.spotlight === product.id ? "spotlight" : ""}" data-product-id="${product.id}" style="animation-delay: ${index * 45}ms; --tilt: ${index % 2 === 0 ? "0.7deg" : "-0.7deg"}">
      <div class="product-media">
        <span class="badge">${product.badge}</span>
        <button class="wish-button ${state.wishlist.has(product.id) ? "active" : ""}" type="button" aria-label="Add ${product.name} to wishlist" data-wish="${product.id}">&hearts;</button>
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-body">
        <span class="product-meta">${product.category}</span>
        <div class="product-title-row">
          <h3>${product.name}</h3>
          <span class="price">${currency.format(product.price)}</span>
        </div>
        <p>${product.description}</p>
        <div class="product-proof">
          <span>${product.heat}K social heat</span>
          <span>Only ${product.stock} left</span>
        </div>
        <div class="product-actions">
          <span class="rating">&#9733; ${product.rating}</span>
          <button class="add-button" type="button" data-add="${product.id}">Add to cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const entries = [...state.cart.values()];
  const totalItems = entries.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = entries.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  cartCount.textContent = totalItems;
  mobileCartCount.textContent = totalItems;
  cartTotal.textContent = currency.format(subtotal);
  cartEmpty.hidden = entries.length > 0;
  cartItems.hidden = entries.length === 0;

  cartItems.innerHTML = entries.map(({ product, quantity }) => `
    <article class="cart-item">
      <img src="${product.image}" alt="${product.name}" />
      <div>
        <h3>${product.name}</h3>
        <div class="cart-row">
          <span>${currency.format(product.price)}</span>
          <div class="qty-controls" aria-label="Quantity controls for ${product.name}">
            <button type="button" data-qty="${product.id}" data-step="-1" aria-label="Decrease quantity">-</button>
            <strong>${quantity}</strong>
            <button type="button" data-qty="${product.id}" data-step="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="remove-button" type="button" data-remove="${product.id}">Remove</button>
      </div>
    </article>
  `).join("");
}

function updateFitStudio() {
  if (!modelStage || !modelImage || !analysisCard || !fitScore) return;

  const model = fitStudio.models[state.model];
  const tone = fitStudio.tones[state.tone];
  const sizeBoost = state.size === "M-L" ? 0 : state.size === "XS-S" ? -1 : state.size === "XL-2X" ? -2 : -3;
  const score = Math.max(86, model.score + sizeBoost);

  modelImage.src = model.image;
  modelStage.style.setProperty("--model-scale", model.scale);
  modelStage.style.setProperty("--model-rotate", model.rotate);
  modelStage.style.setProperty("--tone-glow", tone.glow);
  fitScore.textContent = `${score}%`;

  analysisCard.innerHTML = `
    <span>${tone.title}</span>
    <h3>Try ${tone.palette}.</h3>
    <p>${model.note} Your selected ${state.size} range keeps this as a styling preview, not a final size guarantee.</p>
  `;
}

function addToCart(productId, quantity = 1) {
  const product = products.find((item) => item.id === productId);
  const existing = state.cart.get(productId);
  state.cart.set(productId, {
    product,
    quantity: existing ? existing.quantity + quantity : quantity
  });
  renderCart();
  showToast(`${product.name} added to cart`);
  burstConfetti();
}

function updateQuantity(productId, step) {
  const item = state.cart.get(productId);
  if (!item) return;

  const nextQuantity = item.quantity + step;
  if (nextQuantity <= 0) {
    state.cart.delete(productId);
  } else {
    state.cart.set(productId, { ...item, quantity: nextQuantity });
  }

  renderCart();
}

function openCart() {
  document.body.classList.add("cart-open");
  cart.classList.add("open");
  overlay.classList.add("open");
  cart.setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.body.classList.remove("cart-open");
  cart.classList.remove("open");
  overlay.classList.remove("open");
  cart.setAttribute("aria-hidden", "true");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function createFlyDot(source) {
  const cartButton = document.querySelector("[data-cart-open]");
  const sourceRect = source.getBoundingClientRect();
  const targetRect = cartButton.getBoundingClientRect();
  const dot = document.createElement("span");

  dot.className = "fly-dot";
  dot.style.left = `${sourceRect.left + sourceRect.width / 2}px`;
  dot.style.top = `${sourceRect.top + sourceRect.height / 2}px`;
  dot.style.setProperty("--fly-x", `${targetRect.left - sourceRect.left}px`);
  dot.style.setProperty("--fly-y", `${targetRect.top - sourceRect.top}px`);
  document.body.append(dot);
  dot.addEventListener("animationend", () => dot.remove());
}

function burstConfetti() {
  const colors = ["#ff3d7f", "#00d6c9", "#efff42", "#2de36a", "#ffffff"];
  const centerX = window.innerWidth / 2;
  const centerY = Math.min(window.innerHeight - 120, window.innerHeight * 0.72);

  for (let index = 0; index < 18; index += 1) {
    const piece = document.createElement("span");
    const direction = index % 2 === 0 ? 1 : -1;
    piece.className = "confetti-piece";
    piece.style.left = `${centerX}px`;
    piece.style.top = `${centerY}px`;
    piece.style.setProperty("--piece-color", colors[index % colors.length]);
    piece.style.setProperty("--piece-x", `${direction * (50 + Math.random() * 170)}px`);
    piece.style.setProperty("--piece-y", `${-120 + Math.random() * 240}px`);
    document.body.append(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

function cycleTheme() {
  state.themeIndex = (state.themeIndex + 1) % themes.length;
  const theme = themes[state.themeIndex];
  if (theme.id) {
    document.body.dataset.theme = theme.id;
  } else {
    document.body.removeAttribute("data-theme");
  }
  showToast(`${theme.label} activated`);
  burstConfetti();
}

function spotlightRandomProduct() {
  state.filter = "all";
  filters.forEach((item) => item.classList.toggle("active", item.dataset.filter === "all"));
  const product = products[Math.floor(Math.random() * products.length)];
  state.spotlight = product.id;
  renderProducts();
  showToast(`${product.name} is your surprise pick`);

  requestAnimationFrame(() => {
    const card = document.querySelector(`[data-product-id="${product.id}"]`);
    card?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      state.spotlight = null;
      renderProducts();
    }, 2600);
  });
}

function recommendByMood(mood) {
  const match = products
    .filter((product) => product.vibe.includes(mood))
    .sort((a, b) => b.heat - a.heat)[0];

  const copy = {
    status: "A polished piece with strong social heat and a premium first impression.",
    calm: "A soft daily ritual that makes the brand feel useful, not just pretty.",
    creator: "A camera-ready product with instant short-form content energy.",
    gift: "A high-perceived-value pick that feels easy to wrap, share, and recommend."
  };

  state.spotlight = match.id;
  renderProducts();
  quizResult.innerHTML = `
    <span>Recommendation</span>
    <h3>${match.name}</h3>
    <p>${copy[mood]} ${match.heat}K social heat, ${currency.format(match.price)}, and only ${match.stock} left.</p>
    <button class="primary-button dark" type="button" data-add="${match.id}">Add recommended pick</button>
    <button class="light-button quiz-secondary" type="button" data-share="${match.name}">Share this pick</button>
  `;
  document.querySelector(`[data-product-id="${match.id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  showToast(`${match.name} matched your vibe`);
}

function addFullLook() {
  fullLookIds.forEach((id) => addToCart(id));
  openCart();
  showToast("Full styled look added");
}

async function shareDrop(label) {
  const message = `${label}: Clovis storefront preview with premium drops, creator proof, and a social-ready cart.`;
  if (navigator.share) {
    await navigator.share({ title: "Clovis Commerce Studio", text: message, url: window.location.href });
  } else if (navigator.clipboard) {
    await navigator.clipboard.writeText(`${message} ${window.location.href}`);
    showToast("Share link copied");
  } else {
    showToast("Share this page from your browser");
  }
}

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const wishButton = event.target.closest("[data-wish]");
  const scrollButton = event.target.closest("[data-scroll-target]");
  const qtyButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");
  const themeButton = event.target.closest("[data-theme-cycle]");
  const randomButton = event.target.closest("[data-random-pick]");
  const bundleButton = event.target.closest("[data-bundle]");
  const quizButton = event.target.closest("[data-quiz]");
  const sortButton = event.target.closest("[data-sort]");
  const shareButton = event.target.closest("[data-share]");
  const modelButton = event.target.closest("[data-model]");
  const toneButton = event.target.closest("[data-tone]");
  const sizeButton = event.target.closest("[data-size]");
  const lookButton = event.target.closest("[data-look-add]");

  if (addButton) {
    addToCart(addButton.dataset.add);
    createFlyDot(addButton);
  }

  if (wishButton) {
    const productId = wishButton.dataset.wish;
    if (state.wishlist.has(productId)) {
      state.wishlist.delete(productId);
      showToast("Removed from wishlist");
    } else {
      state.wishlist.add(productId);
      showToast("Saved to wishlist");
    }
    renderProducts();
  }

  if (scrollButton) {
    const target = document.querySelector(scrollButton.dataset.scrollTarget);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (qtyButton) {
    updateQuantity(qtyButton.dataset.qty, Number(qtyButton.dataset.step));
  }

  if (removeButton) {
    state.cart.delete(removeButton.dataset.remove);
    renderCart();
    showToast("Item removed");
  }

  if (themeButton) {
    cycleTheme();
  }

  if (randomButton) {
    spotlightRandomProduct();
  }

  if (bundleButton) {
    ["tempo-watch", "pulse-headphones", "clarity-serum"].forEach((id) => addToCart(id));
    openCart();
    showToast("Starter bundle added");
  }

  if (quizButton) {
    recommendByMood(quizButton.dataset.quiz);
  }

  if (sortButton) {
    state.sort = sortButton.dataset.sort;
    renderProducts();
    showToast("Products reordered");
  }

  if (shareButton) {
    shareDrop(shareButton.dataset.share).catch(() => showToast("Share was cancelled"));
  }

  if (modelButton) {
    state.model = modelButton.dataset.model;
    document.querySelectorAll("[data-model]").forEach((button) => button.classList.toggle("active", button === modelButton));
    updateFitStudio();
    showToast(`${state.model} model selected`);
  }

  if (toneButton) {
    state.tone = toneButton.dataset.tone;
    document.querySelectorAll("[data-tone]").forEach((button) => button.classList.toggle("active", button === toneButton));
    updateFitStudio();
    showToast("Color analysis updated");
  }

  if (sizeButton) {
    state.size = sizeButton.dataset.size;
    document.querySelectorAll("[data-size]").forEach((button) => button.classList.toggle("active", button === sizeButton));
    updateFitStudio();
    showToast(`${state.size} preview selected`);
  }

  if (lookButton) {
    addFullLook();
  }
});

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    state.filter = filter.dataset.filter;
    state.sort = "default";
    renderProducts();
  });
});

document.querySelector("[data-cart-open]").addEventListener("click", openCart);
document.querySelectorAll("[data-cart-close]").forEach((button) => button.addEventListener("click", closeCart));
overlay.addEventListener("click", closeCart);

document.querySelector("[data-checkout]").addEventListener("click", () => {
  showToast("Checkout preview ready.");
});

document.querySelector("[data-signup]").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.reset();
  document.querySelector("[data-form-message]").textContent = "You are on the launch list.";
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));

setInterval(() => {
  const meter = document.querySelector("[data-drop-meter]");
  if (!meter) return;
  const value = 72 + Math.floor(Math.random() * 24);
  meter.textContent = `${value}%`;
}, 1800);

setInterval(() => {
  const liveCount = document.querySelector("[data-live-count]");
  if (!liveCount) return;
  const value = 118 + Math.floor(Math.random() * 46);
  liveCount.textContent = value;
}, 2200);

renderProducts();
renderCart();
updateFitStudio();
