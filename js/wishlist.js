// js/wishlist.js
class Wishlist {
  constructor() {
    this.items = JSON.parse(localStorage.getItem("wishlist")) || [];
    this.init();
  }

  init() {
    this.updateBadge();
    this.renderWishlist();
    this.setupEventListeners();
  }

  setupEventListeners() {
    if (window.location.pathname.includes("wishlist.html")) {
      this.renderWishlistPage();
    }
  }

  addToWishlist(productId) {
    const product = products.find((p) => p.id === productId);

    if (!product) return;

    if (this.items.some((item) => item.id === productId)) {
      this.showMessage(`${product.name} is already in wishlist`, "error");
      return;
    }

    this.items.push(product);
    this.saveWishlist();
    this.updateBadge();
    this.showMessage(`${product.name} added to wishlist`, "success");
  }

  removeFromWishlist(productId) {
    this.items = this.items.filter((item) => item.id !== productId);
    this.saveWishlist();
    this.updateBadge();
    this.renderWishlistPage();
    this.showMessage("Item removed from wishlist", "success");
  }

  saveWishlist() {
    localStorage.setItem("wishlist", JSON.stringify(this.items));
  }

  updateBadge() {
    const badges = document.querySelectorAll("#wishlistBadge");
    const count = this.items.length;

    badges.forEach((badge) => {
      badge.textContent = count;
      badge.style.display = count > 0 ? "block" : "none";
    });
  }

  renderWishlist() {
    this.updateBadge();
  }

  renderWishlistPage() {
    const wishlistContainer = document.getElementById("wishlistGrid");

    if (!wishlistContainer) return;

    if (this.items.length === 0) {
      wishlistContainer.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-heart"></i>
                    <h3>Your wishlist is empty</h3>
                    <p>Save items you love to your wishlist</p>
                    <a href="index.html" class="btn btn-primary">Explore Products</a>
                </div>
            `;
      return;
    }

    wishlistContainer.innerHTML = this.items
      .map(
        (item) => `
            <div class="product-card">
                <img src="${item.image}" alt="${item.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-name">${item.name}</h3>
                    <p class="product-price">₹${item.price}</p>
                    <p class="product-rating">
                        ${this.getRatingStars(item.rating)} (${item.rating})
                    </p>
                    <div class="product-actions">
                        <button class="btn btn-primary" onclick="cart.addToCart(${item.id})">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                        <button class="btn btn-outline" onclick="wishlist.removeFromWishlist(${item.id})">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `,
      )
      .join("");
  }

  getRatingStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
      "★".repeat(fullStars) + (halfStar ? "½" : "") + "☆".repeat(emptyStars)
    );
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

// Initialize wishlist
const wishlist = new Wishlist();
