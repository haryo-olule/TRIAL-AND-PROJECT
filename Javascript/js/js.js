document.addEventListener("DOMContentLoaded", function () {
  // Category slider functionality
  const categorySlider = document.querySelector(".category-slider-wrapper");
  const prevButton = document.querySelector(".prev-button");
  const nextButton = document.querySelector(".next-button");
  const categoryItems = document.querySelectorAll(".category-item");

  // Set first category as active by default
  categoryItems[0].classList.add("active");

  // Add click functionality to categories
  categoryItems.forEach((item) => {
    item.addEventListener("click", function () {
      // Remove active class from all items
      categoryItems.forEach((cat) => cat.classList.remove("active"));
      // Add active class to clicked item
      this.classList.add("active");
    });
  });

  // Scroll functionality for category navigation
  const scrollAmount = 300;

  nextButton.addEventListener("click", function () {
    categorySlider.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });

    // Show/hide buttons based on scroll position
    updateNavigationVisibility();
  });

  prevButton.addEventListener("click", function () {
    categorySlider.scrollBy({
      left: -scrollAmount,
      behavior: "smooth",
    });

    // Show/hide buttons based on scroll position
    updateNavigationVisibility();
  });

  // Check scroll position to show/hide navigation buttons
  function updateNavigationVisibility() {
    // Hide prev button if at start
    if (categorySlider.scrollLeft <= 10) {
      prevButton.style.display = "none";
    } else {
      prevButton.style.display = "flex";
    }

    // Hide next button if at end
    const maxScrollLeft =
      categorySlider.scrollWidth - categorySlider.clientWidth - 10;
    if (categorySlider.scrollLeft >= maxScrollLeft) {
      nextButton.style.display = "none";
    } else {
      nextButton.style.display = "flex";
    }
  }

  // Initial check for button visibility
  updateNavigationVisibility();

  // Listen for scroll events to update button visibility
  categorySlider.addEventListener("scroll", updateNavigationVisibility);

  // Handle window resize to update navigation
  window.addEventListener("resize", updateNavigationVisibility);

  // Toggle switch functionality for price display
  const priceToggle = document.getElementById("priceToggle");

  priceToggle.addEventListener("change", function () {
    // Here you would implement the functionality to toggle between
    // displaying prices with or without taxes
    console.log("Price display preference changed:", this.checked);

    // For a real implementation, you might update a user preference setting
    // and refresh the property listings to show updated prices
  });

  // Mobile search functionality
  const searchBar = document.querySelector(".search-bar");

  searchBar.addEventListener("click", function () {
    // In a real implementation, this would open the expanded search interface
    console.log("Search bar clicked - would expand search interface on mobile");
  });

  // Profile menu functionality
  const profileMenu = document.querySelector(".profile-menu");

  profileMenu.addEventListener("click", function () {
    // In a real implementation, this would toggle the profile dropdown menu
    console.log("Profile menu clicked - would toggle dropdown");
  });
});

var swiper = new Swiper(".mySwiper", {
  cssMode: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
  },
  mousewheel: true,
  keyboard: true,
});

const filterButtons = document.querySelectorAll(".filter-btn");
const destinationcard = document.querySelectorAll(".destination-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    const filterbtn = button.dataset.filter;

    destinationcard.forEach((card) => {
      const cardbtn = card.dataset.category;

      if (cardbtn.includes(filterbtn)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});


window.addEventListener("scroll", function () {
  const showMapBtn = document.querySelector(".Show-Map");
  const scrollThreshold = 350; // you can adjust this value

  if (window.scrollY > scrollThreshold) {
    showMapBtn.classList.add("hidden");
  } else {
    showMapBtn.classList.remove("hidden");
  }
});

// Handle header transformation on scroll
window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  const originalSearch = document.getElementById('original-search');
  const stickySearch = document.getElementById('sticky-search');
  
  // Determine when to switch - adjust 50 to whatever scroll position you prefer
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
    originalSearch.classList.add('hidden');
    stickySearch.classList.remove('hidden');
  } else {
    header.classList.remove('scrolled');
    originalSearch.classList.remove('hidden');
    stickySearch.classList.add('hidden');
  }
});

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // Get references to the elements
  const filterNav = document.querySelector('.filter-nav');
  const detailedSearchRow = document.querySelector('.search-row');
  const condensedSearch = document.querySelector('.search-container:not(.search-row .search-container)');
  
  // Initially hide the condensed search bar
  condensedSearch.style.display = 'none';
  
  // Calculate 10% of the page height
  const tenPercentHeight = document.documentElement.scrollHeight * 0.1;
  
  // Add scroll event listener
  window.addEventListener('scroll', function() {
    // Get current scroll position
    const scrollPosition = window.scrollY;
    
    // Check if user has scrolled down 10% of the page
    if (scrollPosition > tenPercentHeight) {
      // Hide detailed search bar and show condensed search bar
      filterNav.style.opacity = '0';
      filterNav.style.height = '0';
      filterNav.style.overflow = 'hidden';
      
      detailedSearchRow.style.opacity = '0';
      detailedSearchRow.style.height = '0';
      detailedSearchRow.style.overflow = 'hidden';
      
      condensedSearch.style.display = 'flex';
      condensedSearch.style.opacity = '1';
    } else {
      // Show detailed search bar and hide condensed search bar
      filterNav.style.opacity = '1';
      filterNav.style.height = 'auto';
      filterNav.style.overflow = 'visible';
      
      detailedSearchRow.style.opacity = '1';
      detailedSearchRow.style.height = 'auto';
      detailedSearchRow.style.overflow = 'visible';
      
      condensedSearch.style.display = 'none';
    }
  });
});