// js/cart.js
class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem("cart")) || [];
    this.init();
  }

  init() {
    this.updateBadge();
    this.renderCart();
    this.setupEventListeners();
  }

  setupEventListeners() {
    // Cart page specific listeners
    if (window.location.pathname.includes("cart.html")) {
      this.renderCartPage();
    }
  }

  addToCart(productId, quantity = 1) {
    const product = products.find((p) => p.id === productId);

    if (!product) return;

    const existingItem = this.items.find((item) => item.id === productId);

    if (existingItem) {
      if (existingItem.quantity + quantity <= product.stock) {
        existingItem.quantity += quantity;
        this.showMessage(`Added another ${product.name} to cart`, "success");
      } else {
        this.showMessage("Cannot add more than available stock", "error");
        return;
      }
    } else {
      this.items.push({
        ...product,
        quantity,
      });
      this.showMessage(`${product.name} added to cart`, "success");
    }

    this.saveCart();
    this.updateBadge();
  }

  removeFromCart(productId) {
    this.items = this.items.filter((item) => item.id !== productId);
    this.saveCart();
    this.updateBadge();
    this.renderCartPage();
    this.showMessage("Item removed from cart", "success");
  }

  updateQuantity(productId, newQuantity) {
    const item = this.items.find((item) => item.id === productId);
    const product = products.find((p) => p.id === productId);

    if (item) {
      if (newQuantity <= 0) {
        this.removeFromCart(productId);
        return;
      }

      if (newQuantity <= product.stock) {
        item.quantity = newQuantity;
        this.saveCart();
        this.renderCartPage();
      } else {
        this.showMessage(`Only ${product.stock} items available`, "error");
      }
    }
  }

  getCartTotal() {
    return this.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  }

  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }

  saveCart() {
    localStorage.setItem("cart", JSON.stringify(this.items));
  }

  updateBadge() {
    const badges = document.querySelectorAll("#cartBadge");
    const count = this.getItemCount();

    badges.forEach((badge) => {
      badge.textContent = count;
      badge.style.display = count > 0 ? "block" : "none";
    });
  }

  renderCart() {
    // Update cart badge wherever it appears
    this.updateBadge();
  }

  renderCartPage() {
    const cartContainer = document.getElementById("cartItems");
    const summaryContainer = document.getElementById("cartSummary");

    if (!cartContainer) return;

    if (this.items.length === 0) {
      cartContainer.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-shopping-cart"></i>
                    <h3>Your cart is empty</h3>
                    <p>Looks like you haven't added anything to your cart yet</p>
                    <a href="index.html" class="btn btn-primary">Continue Shopping</a>
                </div>
            `;
      if (summaryContainer) {
        summaryContainer.innerHTML = "";
      }
      return;
    }

    cartContainer.innerHTML = this.items
      .map(
        (item) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p class="cart-item-price">₹${item.price}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="cart.decreaseQuantity(${item.id})">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="cart.increaseQuantity(${item.id})">+</button>
                    </div>
                </div>
                <div class="cart-item-actions">
                    <button class="remove-btn" onclick="cart.removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `,
      )
      .join("");

    if (summaryContainer) {
      const subtotal = this.getCartTotal();
      const shipping = subtotal > 5000 ? 0 : 99;
      const total = subtotal + shipping;

      summaryContainer.innerHTML = `
                <h3>Order Summary</h3>
                <div class="summary-row">
                    <span>Subtotal</span>
                    <span>₹${subtotal}</span>
                </div>
                <div class="summary-row">
                    <span>Shipping</span>
                    <span>${shipping === 0 ? "Free" : "₹" + shipping}</span>
                </div>
                <div class="summary-row total">
                    <span>Total</span>
                    <span>₹${total}</span>
                </div>
                <button class="checkout-btn" onclick="cart.checkout()">Proceed to Checkout</button>
            `;
    }
  }

  increaseQuantity(productId) {
    const item = this.items.find((item) => item.id === productId);
    if (item) {
      this.updateQuantity(productId, item.quantity + 1);
    }
  }

  decreaseQuantity(productId) {
    const item = this.items.find((item) => item.id === productId);
    if (item) {
      this.updateQuantity(productId, item.quantity - 1);
    }
  }

  checkout() {
    if (!auth.isAuthenticated()) {
      this.showMessage("Please login to checkout", "error");
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1500);
      return;
    }

    this.showMessage(
      "Order placed successfully! Thank you for shopping!",
      "success",
    );
    this.items = [];
    this.saveCart();
    this.updateBadge();
    this.renderCartPage();
  }

  showMessage(message, type) {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  }
}

// Initialize cart
const cart = new Cart();
