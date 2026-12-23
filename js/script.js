/* =========================================================
   SYAFGRAPHY CORPORATE WEBSITE - JAVASCRIPT (11 FUNCTIONS)
   ========================================================= */

// Nombor WhatsApp rasmi pemilik Syafgraphy (format: 601XXXXXXXX)
var WHATSAPP_NUMBER = "60137073016";

document.addEventListener("DOMContentLoaded", function () {
  initMobileMenu();
  initSlideshow();
  initGalleryFilter();
  initLightbox();
  initFormValidation();
  initPriceCalculator();
  initFaqAccordion();
  initBackToTop();
  initDynamicUpdates();
  initWhatsAppButtons();
  initAlbumGallery();
});

/* 1. Mobile Navigation Menu Toggle */
function initMobileMenu() {
  var toggleBtn = document.getElementById("menu-toggle");
  var navList = document.getElementById("nav-list");
  if (toggleBtn && navList) {
    toggleBtn.addEventListener("click", function () {
      navList.classList.toggle("show");
    });
  }
}

/* 2. Featured Portfolio Slideshow */
function initSlideshow() {
  var slides = document.querySelectorAll(".slide");
  var prevBtn = document.getElementById("prev-slide");
  var nextBtn = document.getElementById("next-slide");
  if (slides.length === 0) return;

  var currentIndex = 0;

  function showSlide(index) {
    if (index >= slides.length) currentIndex = 0;
    else if (index < 0) currentIndex = slides.length - 1;
    else currentIndex = index;

    for (var i = 0; i < slides.length; i++) {
      slides[i].classList.remove("active-slide");
    }
    slides[currentIndex].classList.add("active-slide");
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      showSlide(currentIndex - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      showSlide(currentIndex + 1);
    });
  }

  setInterval(function () {
    showSlide(currentIndex + 1);
  }, 5000);
}

/* 3. Portfolio Category Filter */
function initGalleryFilter() {
  var filterBtns = document.querySelectorAll(".filter-btn");
  var items = document.querySelectorAll(".gallery-item");
  if (filterBtns.length === 0 || items.length === 0) return;

  for (var i = 0; i < filterBtns.length; i++) {
    filterBtns[i].addEventListener("click", function () {
      var category = this.getAttribute("data-filter");

      for (var j = 0; j < filterBtns.length; j++) {
        filterBtns[j].classList.remove("active-filter");
      }
      this.classList.add("active-filter");

      for (var k = 0; k < items.length; k++) {
        var itemCat = items[k].getAttribute("data-category");
        if (category === "all" || itemCat === category) {
          items[k].style.display = "block";
        } else {
          items[k].style.display = "none";
        }
      }
    });
  }
}

/* 4. Lightbox Image Preview (Click outside / Escape supported) */
function initLightbox() {
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var closeBtn = document.getElementById("lightbox-close");
  var galleryImgs = document.querySelectorAll(".gallery-img");

  if (!lightbox || !lightboxImg) return;

  for (var i = 0; i < galleryImgs.length; i++) {
    galleryImgs[i].addEventListener("click", function () {
      lightbox.style.display = "flex";
      lightboxImg.src = this.src;
      lightboxImg.alt = this.alt;
      if (lightboxCaption) {
        lightboxCaption.textContent = this.alt;
      }
    });
  }

  function closeLightbox() {
    lightbox.style.display = "none";
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeLightbox);
  }

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox.style.display === "flex") {
      closeLightbox();
    }
  });
}

/* 5. Client-Side Validation (Booking Inquiry & Visitor Feedback Forms) */
function initFormValidation() {
  var bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("client-name").value.trim();
      var phone = document.getElementById("client-phone").value.trim();
      var date = document.getElementById("event-date").value.trim();
      var service = document.getElementById("service-type").value;
      var msgBox = document.getElementById("form-message");

      if (name === "" || phone === "" || date === "" || service === "") {
        msgBox.textContent = "Please complete all required fields before submitting.";
        msgBox.className = "form-msg error-msg";
        return;
      }

      if (phone.length < 9) {
        msgBox.textContent = "Please enter a valid WhatsApp / phone number.";
        msgBox.className = "form-msg error-msg";
        return;
      }

      msgBox.textContent =
        "Thank you, " +
        name +
        "! Your " +
        service +
        " enquiry for " +
        date +
        " has been recorded. A 20% deposit will confirm your slot via WhatsApp.";
      msgBox.className = "form-msg success-msg";
      bookingForm.reset();
    });
  }

  var feedbackForm = document.getElementById("feedback-form");
  if (feedbackForm) {
    feedbackForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var fbName = document.getElementById("fb-name").value.trim();
      var fbComment = document.getElementById("fb-comment").value.trim();
      var fbMsg = document.getElementById("fb-message");

      if (fbName === "" || fbComment === "") {
        fbMsg.textContent = "Please enter your name and review comment.";
        fbMsg.className = "form-msg error-msg";
        return;
      }

      fbMsg.textContent = "Thank you, " + fbName + "! Your feedback has been submitted.";
      fbMsg.className = "form-msg success-msg";
      feedbackForm.reset();
    });
  }
}

/* 6. Interactive Package Price Calculator (Real Syafgraphy Rates) */
function initPriceCalculator() {
  var packageSelect = document.getElementById("calc-package");
  var addons = document.querySelectorAll(".calc-addon");
  var totalDisplay = document.getElementById("calc-total");
  var depositDisplay = document.getElementById("calc-deposit");

  if (!packageSelect || !totalDisplay) return;

  function calculatePrice() {
    var basePrice = parseFloat(packageSelect.value) || 0;
    var addonTotal = 0;

    for (var i = 0; i < addons.length; i++) {
      if (addons[i].checked) {
        addonTotal += parseFloat(addons[i].value) || 0;
      }
    }

    var grandTotal = basePrice + addonTotal;
    var deposit = Math.round(grandTotal * 0.2);

    totalDisplay.textContent = "RM " + grandTotal;
    if (depositDisplay) {
      depositDisplay.textContent = "RM " + deposit + " (20% Deposit)";
    }
  }

  packageSelect.addEventListener("change", calculatePrice);
  for (var i = 0; i < addons.length; i++) {
    addons[i].addEventListener("change", calculatePrice);
  }

  calculatePrice();
}

/* 7. FAQ Accordion */
function initFaqAccordion() {
  var questions = document.querySelectorAll(".faq-question");
  if (questions.length === 0) return;

  for (var i = 0; i < questions.length; i++) {
    questions[i].addEventListener("click", function () {
      var answer = this.nextElementSibling;
      this.classList.toggle("active-faq");
      if (answer.style.display === "block") {
        answer.style.display = "none";
      } else {
        answer.style.display = "block";
      }
    });
  }
}

/* 8. Back-to-Top Button */
function initBackToTop() {
  var topBtn = document.getElementById("back-to-top");
  if (!topBtn) return;

  window.addEventListener("scroll", function () {
    if (window.scrollY > 250) {
      topBtn.style.display = "block";
    } else {
      topBtn.style.display = "none";
    }
  });

  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* 9. Dynamic Availability & Latest Shoots Cards */
function initDynamicUpdates() {
  var container = document.getElementById("updates-container");
  if (!container) return;

  var updatesData = [
    {
      badge: "OPEN BOOKING",
      title: "Penang & Northern Malaysia Slots",
      text: "Accepting Sports, Event, Convocation, Wedding, and Portrait bookings. Outstation shoots available by agreement."
    },
    {
      badge: "POPULAR PACKAGE",
      title: "Wedding Akad + Sanding (From RM850)",
      text: "Includes 4–6 hours coverage, Adobe Lightroom editing, and high-resolution Google Drive delivery within 14–21 days."
    },
    {
      badge: "SPORTS COVERAGE",
      title: "Football & Tournament Action (From RM150)",
      text: "90-minute match coverage with sharp candid action shots. Optional extra hour at RM100/hr."
    }
  ];

  var html = "";
  for (var i = 0; i < updatesData.length; i++) {
    html +=
      '<div class="update-card">' +
      '<span class="update-badge">' + updatesData[i].badge + "</span>" +
      "<h3>" + updatesData[i].title + "</h3>" +
      "<p>" + updatesData[i].text + "</p>" +
      "</div>";
  }
  container.innerHTML = html;
}

/* 10. Direct WhatsApp Floating CTA & Price Estimate Sender */
function initWhatsAppButtons() {
  var floatBtn = document.getElementById("whatsapp-float");
  if (floatBtn) {
    floatBtn.href =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent("Hello Syafgraphy, I would like to enquire about photography availability and packages.");
  }

  var sendEstimateBtn = document.getElementById("send-whatsapp-estimate");
  if (sendEstimateBtn) {
    sendEstimateBtn.addEventListener("click", function () {
      var packageSelect = document.getElementById("calc-package");
      var totalDisplay = document.getElementById("calc-total");
      var addons = document.querySelectorAll(".calc-addon:checked");

      var selectedPkg = packageSelect.options[packageSelect.selectedIndex].text;
      var addonNames = [];
      for (var i = 0; i < addons.length; i++) {
        addonNames.push(addons[i].getAttribute("data-label"));
      }

      var message =
        "Hello Syafgraphy! I checked your website calculator:\n" +
        "- Package: " + selectedPkg + "\n" +
        "- Add-Ons: " + (addonNames.length > 0 ? addonNames.join(", ") : "None") + "\n" +
        "- Estimated Total: " + totalDisplay.textContent + "\n" +
        "Could you check date availability?";

      window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank");
    });
  }
}

/* 11. Reusable Album Cover & Popup Gallery (All Service Pages) */
function initAlbumGallery() {
  var cards = document.querySelectorAll(".album-card");
  if (cards.length === 0) return;

  var modal = document.getElementById("album-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "album-modal";
    modal.innerHTML =
      '<button id="album-close" type="button">&times;</button>' +
      '<div class="album-stage">' +
        '<button id="album-prev" class="album-nav-btn" type="button">&#10094;</button>' +
        '<img id="album-main-img" alt="Portfolio preview" />' +
        '<button id="album-next" class="album-nav-btn" type="button">&#10095;</button>' +
      '</div>' +
      '<p id="album-meta"><span id="album-caption-text"></span><span id="album-counter"></span></p>' +
      '<div id="album-thumbs"></div>';
    document.body.appendChild(modal);
  }

  var stage = modal.querySelector(".album-stage");
  var mainImg = document.getElementById("album-main-img");
  var captionText = document.getElementById("album-caption-text");
  var counterText = document.getElementById("album-counter");
  var thumbsWrap = document.getElementById("album-thumbs");
  var closeBtn = document.getElementById("album-close");
  var prevBtn = document.getElementById("album-prev");
  var nextBtn = document.getElementById("album-next");

  var currentList = [];
  var currentIndex = 0;

  function showPhoto(index) {
    if (currentList.length === 0) return;
    if (index >= currentList.length) currentIndex = 0;
    else if (index < 0) currentIndex = currentList.length - 1;
    else currentIndex = index;

    var item = currentList[currentIndex];
    mainImg.src = item.src;
    mainImg.alt = item.caption;
    captionText.textContent = item.caption;
    counterText.textContent = " (" + (currentIndex + 1) + " / " + currentList.length + ")";

    prevBtn.style.display = currentList.length > 1 ? "flex" : "none";
    nextBtn.style.display = currentList.length > 1 ? "flex" : "none";

    var thumbs = thumbsWrap.getElementsByTagName("img");
    for (var i = 0; i < thumbs.length; i++) {
      thumbs[i].className = i === currentIndex ? "album-thumb active-thumb" : "album-thumb";
    }
  }

  function openAlbum(items) {
    if (!items || items.length === 0) return;
    currentList = items;
    thumbsWrap.innerHTML = "";

    for (var i = 0; i < currentList.length; i++) {
      var thumb = document.createElement("img");
      thumb.src = currentList[i].src;
      thumb.alt = currentList[i].caption;
      thumb.className = "album-thumb";
      (function (idx) {
        thumb.addEventListener("click", function () {
          showPhoto(idx);
        });
      })(i);
      thumbsWrap.appendChild(thumb);
    }

    showPhoto(0);
    modal.className = "open";
    document.body.style.overflow = "hidden";
  }

  function closeAlbum() {
    modal.className = "";
    document.body.style.overflow = "";
  }

  for (var c = 0; c < cards.length; c++) {
    (function (card) {
      var sourceImgs = card.querySelectorAll(".album-source img");
      var items = [];
      for (var j = 0; j < sourceImgs.length; j++) {
        items.push({
          src: sourceImgs[j].getAttribute("src"),
          caption: sourceImgs[j].getAttribute("alt") || ""
        });
      }

      var badge = card.querySelector(".album-badge");
      if (badge) {
        badge.textContent = items.length === 1 ? "1 Photo" : items.length + " Photos";
      }

      card.addEventListener("click", function () {
        openAlbum(items);
      });
    })(cards[c]);
  }

  closeBtn.addEventListener("click", closeAlbum);
  prevBtn.addEventListener("click", function () { showPhoto(currentIndex - 1); });
  nextBtn.addEventListener("click", function () { showPhoto(currentIndex + 1); });
  modal.addEventListener("click", function (e) {
    if (e.target === modal || e.target === stage) closeAlbum();
  });

  document.addEventListener("keydown", function (e) {
    if (modal.className !== "open") return;
    if (e.key === "Escape") closeAlbum();
    else if (e.key === "ArrowRight") showPhoto(currentIndex + 1);
    else if (e.key === "ArrowLeft") showPhoto(currentIndex - 1);
  });
}