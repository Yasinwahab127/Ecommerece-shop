// js/slider.js
class HeroSlider {
  constructor() {
    this.currentSlide = 0;
    this.slides = document.querySelectorAll(".slide");
    this.totalSlides = this.slides.length;
    this.sliderWrapper = document.getElementById("sliderWrapper");
    this.autoSlideInterval = null;

    this.init();
  }

  init() {
    if (this.totalSlides === 0) return;

    this.setupEventListeners();
    this.startAutoSlide();
    this.updateDots();
  }

  setupEventListeners() {
    const prevBtn = document.getElementById("prevSlide");
    const nextBtn = document.getElementById("nextSlide");

    if (prevBtn) {
      prevBtn.addEventListener("click", () => this.prevSlide());
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => this.nextSlide());
    }

    // Dots navigation
    document.querySelectorAll(".dot").forEach((dot, index) => {
      dot.addEventListener("click", () => this.goToSlide(index));
    });

    // Pause auto-slide on hover
    const slider = document.querySelector(".slider-container");
    if (slider) {
      slider.addEventListener("mouseenter", () => this.stopAutoSlide());
      slider.addEventListener("mouseleave", () => this.startAutoSlide());
    }
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
    this.updateSlider();
  }

  prevSlide() {
    this.currentSlide =
      (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
    this.updateSlider();
  }

  goToSlide(index) {
    this.currentSlide = index;
    this.updateSlider();
  }

  updateSlider() {
    if (this.sliderWrapper) {
      this.sliderWrapper.style.transform = `translateX(-${this.currentSlide * 100}%)`;
    }
    this.updateDots();
  }

  updateDots() {
    document.querySelectorAll(".dot").forEach((dot, index) => {
      if (index === this.currentSlide) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }

  startAutoSlide() {
    this.stopAutoSlide();
    this.autoSlideInterval = setInterval(() => {
      this.nextSlide();
    }, 3000);
  }

  stopAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }
}

// Initialize slider when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new HeroSlider();
});
