// Modern JavaScript for Basilica Enterprises Website

class BasilicaWebsite {
  constructor() {
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.setupScrollAnimations();
    this.setupMobileMenu();
    this.setupSmoothScrolling();
    this.setupFormHandling();
    this.setupImageFallbacks();
    this.setupHeaderScroll();
    this.setupGallery();
  }

  setupEventListeners() {
    // Wait for DOM to be fully loaded
    document.addEventListener("DOMContentLoaded", () => {
      console.log("Basilica Enterprises website loaded successfully");
    });

    // Window resize handling
    window.addEventListener("resize", this.handleResize.bind(this));

    // Scroll handling
    window.addEventListener("scroll", this.handleScroll.bind(this));
  }

  setupMobileMenu() {
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    const navLinks = document.querySelectorAll(".header__nav-link");

    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");
        this.toggleMenuAnimation(menuToggle);
      });

      // Close menu when clicking on nav links
      navLinks.forEach((link) => {
        link.addEventListener("click", () => {
          mobileMenu.classList.remove("active");
          this.resetMenuAnimation(menuToggle);
        });
      });

      // Close menu when clicking outside
      document.addEventListener("click", (e) => {
        if (!menuToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
          mobileMenu.classList.remove("active");
          this.resetMenuAnimation(menuToggle);
        }
      });
    }
  }

  toggleMenuAnimation(toggle) {
    const spans = toggle.querySelectorAll("span");
    spans.forEach((span, index) => {
      if (index === 0)
        span.style.transform = "rotate(45deg) translate(6px, 6px)";
      if (index === 1) span.style.opacity = "0";
      if (index === 2)
        span.style.transform = "rotate(-45deg) translate(6px, -6px)";
    });
  }

  resetMenuAnimation(toggle) {
    const spans = toggle.querySelectorAll("span");
    spans.forEach((span) => {
      span.style.transform = "none";
      span.style.opacity = "1";
    });
  }

  setupSmoothScrolling() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href");
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          const headerHeight = document.querySelector(".header").offsetHeight;
          const targetPosition = targetElement.offsetTop - headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        }
      });
    });
  }

  setupScrollAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in-up");
        }
      });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
      ".service-card, .about__feature, .why-choose__item, .testimonial, .portfolio__item"
    );

    animatedElements.forEach((el) => {
      observer.observe(el);
    });
  }

  setupHeaderScroll() {
    let lastScrollTop = 0;
    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;

      // Add background to header when scrolling
      if (scrollTop > 100) {
        header.style.background = "rgba(255, 255, 255, 0.98)";
        header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
      } else {
        header.style.background = "rgba(255, 255, 255, 0.95)";
        header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
      }

      lastScrollTop = scrollTop;
    });
  }

  setupFormHandling() {
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleFormSubmission(contactForm);
      });
    }
  }

  handleFormSubmission(form) {
    // Collect form data
    const formData = new FormData(form);
    const data = {};

    for (let [key, value] of formData.entries()) {
      data[key] = value;
    }

    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    // Simulate form submission (replace with actual implementation)
    setTimeout(() => {
      this.showFormSuccess();
      form.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 2000);

    // Log form data (for development)
    console.log("Form submitted with data:", data);
  }

  showFormSuccess() {
    // Create and show success message
    const successMessage = document.createElement("div");
    successMessage.className = "form-success";
    successMessage.innerHTML = `
            <div style="
                background: #28a745;
                color: white;
                padding: 1rem 2rem;
                border-radius: 8px;
                position: fixed;
                top: 100px;
                right: 20px;
                z-index: 1001;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
                animation: slideInRight 0.3s ease;
            ">
                <i class="fas fa-check-circle" style="margin-right: 8px;"></i>
                Thank you! We'll contact you soon.
            </div>
        `;

    document.body.appendChild(successMessage);

    // Remove message after 5 seconds
    setTimeout(() => {
      successMessage.remove();
    }, 5000);
  }

  setupImageFallbacks() {
    // Handle image loading errors with fallbacks
    const images = document.querySelectorAll("img");

    images.forEach((img) => {
      img.addEventListener("error", () => {
        // Set a placeholder or hide the image container
        img.style.display = "none";
        const parent = img.closest(
          ".hero__image-container, .about__image, .portfolio__image"
        );
        if (parent) {
          parent.style.background = "linear-gradient(135deg, #f8f9fa, #e9ecef)";
          parent.style.display = "flex";
          parent.style.alignItems = "center";
          parent.style.justifyContent = "center";
          parent.innerHTML = `
                        <div style="text-align: center; color: #6c757d;">
                            <i class="fas fa-image" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                            <p>Image Coming Soon</p>
                        </div>
                    `;
        }
      });
    });
  }

  setupGallery() {
    const lightbox = document.querySelector(".lightbox");
    const content = lightbox.querySelector(".lightbox__content");
    const imgContainer = lightbox.querySelector(".lightbox__img-container");
    const img = lightbox.querySelector(".lightbox__img");
    const closeBtn = lightbox.querySelector(".lightbox__close");
    const prevBtn = lightbox.querySelector(".lightbox__prev");
    const nextBtn = lightbox.querySelector(".lightbox__next");
    const counter = lightbox.querySelector(".lightbox__counter");
    const title = lightbox.querySelector(".lightbox__title");
    const category = lightbox.querySelector(".lightbox__category");

    let currentIndex = 0;
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    let scale = 1;

    const updateImage = () => {
      const image = galleryImages[currentIndex];
      img.src = image.src;
      img.alt = image.title;
      counter.textContent = `${currentIndex + 1}/${galleryImages.length}`;
      title.textContent = image.title;
      category.textContent = image.category;
      scale = 1;
      img.style.transform = `scale(${scale})`;
    };

    // Touch and mouse events
    const handleDragStart = (e) => {
      isDragging = true;
      startX = e.type === "mousedown" ? e.clientX : e.touches[0].clientX;
      currentX = 0;
      img.style.transition = "none";
    };

    const handleDragMove = (e) => {
      if (!isDragging) return;
      const x = e.type === "mousemove" ? e.clientX : e.touches[0].clientX;
      currentX = x - startX;
      img.style.transform = `translate3d(${currentX}px, 0, 0) scale(${scale})`;
    };

    const handleDragEnd = () => {
      if (!isDragging) return;
      isDragging = false;
      img.style.transition = "transform 0.3s";

      if (Math.abs(currentX) > 100) {
        if (currentX > 0 && currentIndex > 0) {
          currentIndex--;
        } else if (currentX < 0 && currentIndex < galleryImages.length - 1) {
          currentIndex++;
        }
      }

      updateImage();
    };

    // Zoom functionality
    imgContainer.addEventListener("wheel", (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      scale = Math.min(Math.max(1, scale + delta), 3);
      img.style.transform = `scale(${scale})`;
    });

    // Event listeners
    document.querySelector(".gallery__grid").addEventListener("click", (e) => {
      const item = e.target.closest(".gallery__item");
      if (!item) return;

      currentIndex = parseInt(item.dataset.index);
      updateImage();
      lightbox.classList.add("active");
      document.body.style.overflow = "hidden";
    });

    [closeBtn, content].forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target === el) {
          lightbox.classList.remove("active");
          document.body.style.overflow = "";
        }
      });
    });

    prevBtn.addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateImage();
      }
    });

    nextBtn.addEventListener("click", () => {
      if (currentIndex < galleryImages.length - 1) {
        currentIndex++;
        updateImage();
      }
    });

    // Touch and mouse event listeners
    imgContainer.addEventListener("mousedown", handleDragStart);
    imgContainer.addEventListener("touchstart", handleDragStart);
    window.addEventListener("mousemove", handleDragMove);
    window.addEventListener("touchmove", handleDragMove);
    window.addEventListener("mouseup", handleDragEnd);
    window.addEventListener("touchend", handleDragEnd);

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("active")) return;

      switch (e.key) {
        case "Escape":
          lightbox.classList.remove("active");
          document.body.style.overflow = "";
          break;
        case "ArrowLeft":
          prevBtn.click();
          break;
        case "ArrowRight":
          nextBtn.click();
          break;
      }
    });
  }

  handleResize() {
    // Handle window resize events
    const mobileMenu = document.getElementById("mobileMenu");
    if (window.innerWidth > 768 && mobileMenu) {
      mobileMenu.classList.remove("active");
    }
  }

  handleScroll() {
    // Update active navigation link based on scroll position
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".header__nav-link");

    let current = "";
    const scrollPosition = window.pageYOffset + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }

  static createElement(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.innerHTML = content;
    return element;
  }

  static initGoogleCarousel() {
    const carousel = document.querySelector(".google-carousel");
    if (!carousel) return;

    const track = carousel.querySelector(".google-carousel__track");
    const reviews = [
      {
        name: "Sajesh Rajagopal",
        initial: "S",
        date: "2 months ago",
        text: "Very professional service. Understood the problem statement and worked towards a proper resolution. Will always recommend them for the services they provide. Appreciate their hard work and honesty.",
      },
      {
        name: "kunal kandhari",
        initial: "K",
        date: "1 month ago",
        text: "Amazing job done by the team, they were very Co-operative from start to finish and patient as well in explaining the kind of materials used and how it's going to help in the long run. Would definitely recommend them in case you are looking for a permanent solution.",
      },
      {
        name: "Maximus Meridius",
        initial: "M",
        date: "3 months ago",
        text: "Very much satisfied with three services in three different places. Very reliable service. Zero complaints post fix. Thanks for the wonderful work.",
      },
      {
        name: "Theresia Suresh",
        initial: "T",
        date: "2 weeks ago",
        text: "Good service. Provide good solutions and suggestions. Prompt and reciprocate to calls",
      },
    ];

    // Clear existing content and generate review cards
    track.innerHTML = reviews
      .map(
        (review) => `
      <div class="google-review-card">
        <div class="google-review-card__header">
          <div class="google-review-card__avatar">${review.initial}</div>
          <div class="google-review-card__user-info">
            <div class="google-review-card__user">${review.name}</div>
            <div class="google-review-card__date">${review.date}</div>
          </div>
        </div>
        <div class="google-review-card__stars">
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
        </div>
        <div class="google-review-card__content">
          <p class="google-review-card__text">${review.text}</p>
          <button class="google-review-card__read-more">
            Read more <i class="fas fa-chevron-down"></i>
          </button>
        </div>
      </div>
    `
      )
      .join("");

    // Setup read more functionality
    document
      .querySelectorAll(".google-review-card__read-more")
      .forEach((button) => {
        const content = button.previousElementSibling;
        const originalText = content.textContent;

        if (content.scrollHeight > content.clientHeight) {
          button.style.display = "inline-flex";
        } else {
          button.style.display = "none";
        }

        button.addEventListener("click", () => {
          const isExpanded = content.classList.contains("expanded");
          content.classList.toggle("expanded");
          button.innerHTML = isExpanded
            ? 'Read more <i class="fas fa-chevron-down"></i>'
            : 'Show less <i class="fas fa-chevron-up"></i>';
        });
      });

    // Setup carousel navigation
    const prevBtn = carousel.querySelector(".google-carousel__btn--prev");
    const nextBtn = carousel.querySelector(".google-carousel__btn--next");
    const cards = track.children;
    let currentIndex = 0;

    function updateCarousel() {
      const cardWidth =
        cards[0].offsetWidth + parseInt(getComputedStyle(track).gap);
      track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
      updateDots();
    }

    function updateDots() {
      document.querySelectorAll(".google-carousel__dot").forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentIndex);
      });
    }

    prevBtn.addEventListener("click", () => {
      currentIndex = Math.max(currentIndex - 1, 0);
      updateCarousel();
    });
    nextBtn.addEventListener("click", () => {
      currentIndex = Math.min(currentIndex + 1, cards.length - 1);
      updateCarousel();
    });

    // Create dots
    const dotsContainer = document.querySelector(".google-carousel__dots");
    dotsContainer.innerHTML = Array.from(cards)
      .map(
        (_, idx) =>
          `<button class="google-carousel__dot${
            idx === 0 ? " active" : ""
          }" aria-label="Go to review ${idx + 1}"></button>`
      )
      .join("");

    // Add dot click handlers
    document.querySelectorAll(".google-carousel__dot").forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        currentIndex = idx;
        updateCarousel();
      });
    });

    // Handle window resize
    window.addEventListener("resize", updateCarousel);
  }
}

// Initialize the website when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new BasilicaWebsite();
  BasilicaWebsite.initGoogleCarousel();
});

// Additional utility functions for animations and interactions
window.addEventListener("load", () => {
  // Hide loading spinner if any
  const loader = document.querySelector(".loader");
  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => loader.remove(), 300);
  }

  // Add loaded class to body for CSS animations
  document.body.classList.add("loaded");
});

// Handle phone number clicks for mobile
document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    // Analytics tracking could go here
    console.log("Phone number clicked:", link.href);
  });
});

// Handle email clicks
document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    // Analytics tracking could go here
    console.log("Email clicked:", link.href);
  });
});

// Performance optimization: Lazy loading for images
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.classList.remove("lazy");
          imageObserver.unobserve(img);
        }
      }
    });
  });

  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img);
  });
}

// Add CSS for additional animations
const additionalStyles = `
    <style>
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        .header__nav-link.active {
            color: var(--primary-blue);
        }
        
        .header__nav-link.active::after {
            width: 100%;
        }
        
        .lazy {
            opacity: 0;
            transition: opacity 0.3s;
        }
        
        .loaded .lazy {
            opacity: 1;
        }
        
        .service-card {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .service-card.fade-in-up {
            opacity: 1;
            transform: translateY(0);
        }

        .lightbox {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: none;
            align-items: center;
            justify-content: center;
            z-index: 1000;
        }
        
        .lightbox.active {
            display: flex;
        }
        
        .lightbox__img {
            max-width: 90%;
            max-height: 80%;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }
        
        .lightbox__close,
        .lightbox__prev,
        .lightbox__next {
            position: absolute;
            top: 20px;
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.8);
            border: none;
            border-radius: 50%;
            cursor: pointer;
            transition: background 0.3s;
        }
        
        .lightbox__close {
            right: 20px;
        }
        
        .lightbox__prev {
            left: 20px;
        }
        
        .lightbox__next {
            right: 80px;
        }
        
        .lightbox__close:hover,
        .lightbox__prev:hover,
        .lightbox__next:hover {
            background: rgba(255, 255, 255, 1);
        }
        
        .gallery__grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 16px;
        }
        
        .gallery__item {
            position: relative;
            overflow: hidden;
            border-radius: 8px;
            cursor: pointer;
            transition: transform 0.3s;
        }
        
        .gallery__img {
            width: 100%;
            height: auto;
            display: block;
            border-radius: 8px;
        }
        
        .gallery__item:hover {
            transform: scale(1.05);
        }
    </style>
`;

document.head.insertAdjacentHTML("beforeend", additionalStyles);
document.head.insertAdjacentHTML("beforeend", additionalStyles);
