/* ============================================================
   FlowPro Plumbing Co. — main JavaScript
   Mobile menu, scroll reveal, counters, FAQ, review slider,
   service filter, cost estimator and booking form validation.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky header shadow + back to top ---------- */
  var header = document.getElementById("header");
  var backToTop = document.getElementById("backToTop");

  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
    if (backToTop) backToTop.classList.toggle("show", window.scrollY > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.getElementById("menuToggle");
  var nav = document.getElementById("nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuToggle.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", open);
      menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") &&
          !nav.contains(e.target) &&
          !menuToggle.contains(e.target)) {
        nav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Animated counters ---------- */
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var duration = 1600;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString("en-US");
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var question = item.querySelector(".faq-question");
    var answer = item.querySelector(".faq-answer");
    if (!question || !answer) return;

    question.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");

      document.querySelectorAll(".faq-item.open").forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".faq-answer").style.maxHeight = null;
        other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("open");
        answer.style.maxHeight = answer.scrollHeight + "px";
        question.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- Review slider ---------- */
  var track = document.getElementById("reviewTrack");
  if (track) {
    var cards = track.children.length;
    var dotsWrap = document.getElementById("reviewDots");
    var index = 0;
    var autoTimer = null;

    function perView() { return window.innerWidth >= 861 ? 2 : 1; }
    function maxIndex() { return Math.max(0, cards - perView()); }

    function buildDots() {
      dotsWrap.innerHTML = "";
      for (var i = 0; i <= maxIndex(); i++) {
        var dot = document.createElement("button");
        dot.className = "slider-dot" + (i === index ? " active" : "");
        dot.setAttribute("aria-label", "Go to review set " + (i + 1));
        (function (n) {
          dot.addEventListener("click", function () { goTo(n); restartAuto(); });
        })(i);
        dotsWrap.appendChild(dot);
      }
    }

    function goTo(n) {
      index = Math.max(0, Math.min(n, maxIndex()));
      var cardWidth = track.children[0].getBoundingClientRect().width;
      track.style.transform = "translateX(-" + index * cardWidth + "px)";
      buildDots();
    }

    function next() { goTo(index >= maxIndex() ? 0 : index + 1); }
    function prev() { goTo(index <= 0 ? maxIndex() : index - 1); }

    function restartAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(next, 5500);
    }

    var nextBtn = document.getElementById("nextReview");
    var prevBtn = document.getElementById("prevReview");
    if (nextBtn) nextBtn.addEventListener("click", function () { next(); restartAuto(); });
    if (prevBtn) prevBtn.addEventListener("click", function () { prev(); restartAuto(); });

    var slider = document.getElementById("reviewSlider");
    slider.addEventListener("mouseenter", function () { clearInterval(autoTimer); });
    slider.addEventListener("mouseleave", restartAuto);

    /* Touch swipe */
    var touchStartX = null;
    slider.addEventListener("touchstart", function (e) {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    slider.addEventListener("touchend", function (e) {
      if (touchStartX === null) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) { dx < 0 ? next() : prev(); restartAuto(); }
      touchStartX = null;
    }, { passive: true });

    window.addEventListener("resize", function () { goTo(index); });
    goTo(0);
    restartAuto();
  }

  /* ---------- Service filter (services page) ---------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  if (filterBtns.length) {
    var serviceCards = document.querySelectorAll("#servicesGrid .service-card");
    var emptyMsg = document.getElementById("filterEmpty");

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");

        var filter = btn.getAttribute("data-filter");
        var visible = 0;

        serviceCards.forEach(function (card) {
          var categories = (card.getAttribute("data-category") || "").split(" ");
          var show = filter === "all" || categories.indexOf(filter) !== -1;
          card.classList.toggle("hidden", !show);
          if (show) {
            visible++;
            card.classList.add("visible");
          }
        });

        if (emptyMsg) emptyMsg.hidden = visible !== 0;
      });
    });
  }

  /* ---------- Cost estimator (home page) ---------- */
  var estService = document.getElementById("estService");
  if (estService) {
    var estProperty = document.getElementById("estProperty");
    var estUrgency = document.getElementById("estUrgency");
    var estimateValue = document.getElementById("estimateValue");
    var estimateNote = document.getElementById("estimateNote");

    var basePrices = {
      drain:        { low: 99,   high: 179,  label: "drain cleaning" },
      leak:         { low: 199,  high: 449,  label: "leak detection & repair" },
      toilet:       { low: 129,  high: 349,  label: "toilet repair / installation" },
      faucet:       { low: 149,  high: 329,  label: "faucet repair / installation" },
      heater:       { low: 249,  high: 549,  label: "water heater repair" },
      heaterInstall:{ low: 1450, high: 2400, label: "water heater installation" },
      sewer:        { low: 899,  high: 2600, label: "sewer line repair" },
      repipe:       { low: 4500, high: 9500, label: "whole-home repiping" }
    };

    function money(n) {
      return "$" + (Math.round(n / 10) * 10 - 1).toLocaleString("en-US");
    }

    function updateEstimate() {
      var base = basePrices[estService.value];
      var multiplier = parseFloat(estProperty.value) * parseFloat(estUrgency.value);
      var propertyLabel = estProperty.options[estProperty.selectedIndex].text.toLowerCase();
      var urgencyLabel = estUrgency.value === "1"
        ? "scheduled visit"
        : estUrgency.value === "1.2" ? "same-day visit" : "emergency visit";

      estimateValue.textContent =
        money(base.low * multiplier) + " – " + money(base.high * multiplier);
      estimateNote.textContent =
        "Typical " + base.label + ", " + propertyLabel + " property, " + urgencyLabel +
        ". Final price confirmed on site before work begins.";
    }

    [estService, estProperty, estUrgency].forEach(function (el) {
      el.addEventListener("change", updateEstimate);
    });
    updateEstimate();
  }

  /* ---------- Toast ---------- */
  var toast = document.getElementById("toast");
  var toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 4200);
  }

  /* ---------- Booking form (contact page) ---------- */
  var form = document.getElementById("bookingForm");
  if (form) {
    var dateInput = document.getElementById("fieldDate");
    if (dateInput) {
      dateInput.min = new Date().toISOString().split("T")[0];
    }

    function setError(input, message) {
      var errorEl = input.closest("label").querySelector(".field-error");
      input.classList.toggle("invalid", !!message);
      if (errorEl) {
        errorEl.textContent = message || "";
        errorEl.classList.toggle("show", !!message);
      }
      return !message;
    }

    function validate() {
      var name = document.getElementById("fieldName");
      var phone = document.getElementById("fieldPhone");
      var email = document.getElementById("fieldEmail");
      var service = document.getElementById("fieldService");
      var message = document.getElementById("fieldMessage");
      var valid = true;

      valid = setError(name,
        name.value.trim().length >= 2 ? "" : "Please enter your full name.") && valid;

      var digits = phone.value.replace(/\D/g, "");
      valid = setError(phone,
        digits.length >= 7 ? "" : "Please enter a valid phone number so we can confirm.") && valid;

      if (email.value.trim()) {
        valid = setError(email,
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
            ? "" : "That email address does not look right.") && valid;
      } else {
        setError(email, "");
      }

      valid = setError(service,
        service.value ? "" : "Please choose the service you need.") && valid;

      valid = setError(message,
        message.value.trim().length >= 10
          ? "" : "Tell us a little about the problem (at least 10 characters).") && valid;

      return valid;
    }

    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      field.addEventListener("input", function () {
        field.classList.remove("invalid");
        var errorEl = field.closest("label") &&
                      field.closest("label").querySelector(".field-error");
        if (errorEl) errorEl.classList.remove("show");
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) {
        showToast("Please check the highlighted fields and try again.");
        var firstInvalid = form.querySelector(".invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var name = document.getElementById("fieldName").value.trim().split(" ")[0];
      var service = document.getElementById("fieldService").value;
      var emergency = document.getElementById("fieldEmergency").checked;
      var submitBtn = document.getElementById("submitBtn");

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";

      /* Simulated submission — connect this to your backend / form service
         (e.g. Formspree, Netlify Forms, or your own API endpoint). */
      setTimeout(function () {
        form.hidden = true;
        var success = document.getElementById("formSuccess");
        var successText = document.getElementById("successText");
        successText.textContent = emergency
          ? "Thanks " + name + " — your emergency request for \"" + service +
            "\" is in. Keep your phone nearby; we will call within a few minutes. If water is actively flooding, call (555) 014-2860 now."
          : "Thanks " + name + " — your request for \"" + service +
            "\" is in. We will call you within 15 minutes during opening hours to confirm your appointment.";
        success.hidden = false;
        showToast("Booking request sent successfully.");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 900);
    });

    var sendAnother = document.getElementById("sendAnother");
    if (sendAnother) {
      sendAnother.addEventListener("click", function () {
        form.reset();
        form.hidden = false;
        document.getElementById("formSuccess").hidden = true;
        var submitBtn = document.getElementById("submitBtn");
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Booking Request";
      });
    }
  }
})();
