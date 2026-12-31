
document.addEventListener("DOMContentLoaded", function () {

  // MOBILE NAVIGATION

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".navigation");

  menuButton.addEventListener("click", function () {
    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  document.querySelectorAll(".navigation a").forEach(link => {
    link.addEventListener("click", function () {
      navigation.classList.remove("open");
      menuButton.textContent = "☰";
      menuButton.setAttribute("aria-expanded", "false");
    });
  });


  // SEARCH PANEL

  const searchButton = document.querySelector(".search-button");
  const searchPanel = document.querySelector(".search-panel");
  const closeSearch = document.querySelector(".close-search");

  searchButton.addEventListener("click", function () {
    searchPanel.classList.toggle("open");

    if (searchPanel.classList.contains("open")) {
      searchPanel.querySelector("input").focus();
    }
  });

  closeSearch.addEventListener("click", function () {
    searchPanel.classList.remove("open");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      searchPanel.classList.remove("open");
    }
  });


  // SCROLL REVEAL ANIMATION

  const revealElements = document.querySelectorAll(
    ".section, .category-card, .product-card, .story-content, .story-image, .benefit, .final-section"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      observer.observe(element);
    });

  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  // CATEGORY FILTERS

  const filterButtons = document.querySelectorAll(".filter");
  const products = document.querySelectorAll(".product-card");

  filterButtons.forEach(button => {

    button.addEventListener("click", function () {

      const selectedFilter = button.dataset.filter;

      filterButtons.forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      products.forEach(product => {

        const productType = product.dataset.type;

        if (
          selectedFilter === "all" ||
          selectedFilter === productType
        ) {
          product.classList.remove("hidden");
        } else {
          product.classList.add("hidden");
        }

      });

    });

  });


  // WISHLIST BUTTONS

  const wishlistButtons = document.querySelectorAll(".wishlist");
  const toast = document.querySelector(".toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  wishlistButtons.forEach(button => {

    button.addEventListener("click", function () {

      const liked = button.classList.toggle("liked");

      button.textContent = liked ? "♥" : "♡";

      const productName =
        button.closest(".product-card").querySelector("h3").textContent;

      showToast(
        liked
          ? productName + " added to favourites!"
          : productName + " removed from favourites!"
      );

    });

  });


  // BACK TO TOP BUTTON

  const backTop = document.querySelector(".back-top");

  window.addEventListener("scroll", function () {

    if (window.scrollY > 450) {
      backTop.classList.add("visible");
    } else {
      backTop.classList.remove("visible");
    }

  }, { passive: true });

  backTop.addEventListener("click", function () {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });


  // CATEGORY CLICK FEEDBACK

  document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", function () {

      const categoryName = card.querySelector("h3").textContent;

      showToast("Explore " + categoryName + " in store.");

    });

  });


  // AUTOMATIC FOOTER YEAR

  document.querySelector("#year").textContent =
    new Date().getFullYear();

});
