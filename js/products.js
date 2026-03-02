// js/products.js
class ProductManager {
  constructor() {
    this.products = products;
    this.filteredProducts = [...products];
    this.currentPage = 1;
    this.itemsPerPage = 6;
    this.init();
  }

  init() {
    this.setupFilters();
    this.renderProducts();
    this.setupEventListeners();
  }

  setupFilters() {
    // Populate category filter
    const categoryFilter = document.getElementById("categoryFilter");
    if (categoryFilter) {
      const categories = [
        "all",
        ...new Set(this.products.map((p) => p.category)),
      ];

      categories.forEach((category) => {
        const option = document.createElement("option");
        option.value = category === "all" ? "all" : category;
        option.textContent = category === "all" ? "All Categories" : category;
        categoryFilter.appendChild(option);
      });
    }

    // Search input
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
      searchInput.addEventListener("input", () => this.filterProducts());
    }

    // Category filter
    if (categoryFilter) {
      categoryFilter.addEventListener("change", () => this.filterProducts());
    }

    // Sort filter
    const sortSelect = document.getElementById("sortBy");
    if (sortSelect) {
      sortSelect.addEventListener("change", () => this.filterProducts());
    }
  }

  setupEventListeners() {
    // Product card clicks (delegation)
    document.addEventListener("click", (e) => {
      const productCard = e.target.closest(".product-card");
      if (productCard && !e.target.closest("button")) {
        const productId = productCard.dataset.productId;
        if (productId) {
          window.location.href = `product-detail.html?id=${productId}`;
        }
      }
    });
  }

  filterProducts() {
    const searchTerm =
      document.getElementById("searchInput")?.value.toLowerCase() || "";
    const category = document.getElementById("categoryFilter")?.value || "all";
    const sortBy = document.getElementById("sortBy")?.value || "default";

    // Filter by search and category
    this.filteredProducts = this.products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm);
      const matchesCategory =
        category === "all" || product.category === category;
      return matchesSearch && matchesCategory;
    });

    // Sort products
    if (sortBy === "price-low") {
      this.filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      this.filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      this.filteredProducts.sort((a, b) => b.rating - a.rating);
    }

    this.currentPage = 1;
    this.renderProducts();
  }

  renderProducts() {
    const productsGrid = document.getElementById("productsGrid");
    if (!productsGrid) return;

    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    const paginatedProducts = this.filteredProducts.slice(startIndex, endIndex);

    if (paginatedProducts.length === 0) {
      productsGrid.innerHTML = `
                <div class="empty-state" style="grid-column: 1/-1;">
                    <i class="fas fa-search"></i>
                    <h3>No products found</h3>
                    <p>Try adjusting your search or filter</p>
                </div>
            `;
    } else {
      productsGrid.innerHTML = paginatedProducts
        .map(
          (product) => `
                <div class="product-card" data-product-id="${product.id}">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-category">${product.category}</p>
                        <p class="product-price">₹${product.price}</p>
                        <p class="product-rating">
                            ${this.getRatingStars(product.rating)} (${product.rating})
                        </p>
                        <div class="product-actions">
                            <button class="btn btn-primary" onclick="cart.addToCart(${product.id}); event.stopPropagation();">
                                <i class="fas fa-shopping-cart"></i> Add to Cart
                            </button>
                            <button class="btn btn-outline" onclick="wishlist.addToWishlist(${product.id}); event.stopPropagation();">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `,
        )
        .join("");
    }

    this.renderPagination();
  }

  getRatingStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
      "★".repeat(fullStars) + (halfStar ? "½" : "") + "☆".repeat(emptyStars)
    );
  }

  renderPagination() {
    const paginationContainer = document.getElementById("pagination");
    if (!paginationContainer) return;

    const totalPages = Math.ceil(
      this.filteredProducts.length / this.itemsPerPage,
    );

    if (totalPages <= 1) {
      paginationContainer.innerHTML = "";
      return;
    }

    let paginationHTML = "";

    // Previous button
    paginationHTML += `
            <button class="page-btn" onclick="productManager.changePage(${this.currentPage - 1})" 
                ${this.currentPage === 1 ? "disabled" : ""}>
                <i class="fas fa-chevron-left"></i>
            </button>
        `;

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= this.currentPage - 2 && i <= this.currentPage + 2)
      ) {
        paginationHTML += `
                    <button class="page-btn ${i === this.currentPage ? "active" : ""}" 
                        onclick="productManager.changePage(${i})">
                        ${i}
                    </button>
                `;
      } else if (i === this.currentPage - 3 || i === this.currentPage + 3) {
        paginationHTML += `<span class="page-dots">...</span>`;
      }
    }

    // Next button
    paginationHTML += `
            <button class="page-btn" onclick="productManager.changePage(${this.currentPage + 1})"
                ${this.currentPage === totalPages ? "disabled" : ""}>
                <i class="fas fa-chevron-right"></i>
            </button>
        `;

    paginationContainer.innerHTML = paginationHTML;
  }

  changePage(page) {
    const totalPages = Math.ceil(
      this.filteredProducts.length / this.itemsPerPage,
    );

    if (page >= 1 && page <= totalPages) {
      this.currentPage = page;
      this.renderProducts();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }
}

// Initialize product manager
const productManager = new ProductManager();
