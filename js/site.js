(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    closeNav();
    document.querySelectorAll(".site-nav details[open]").forEach(function (item) {
      item.removeAttribute("open");
    });
  });

  document.addEventListener("click", function (event) {
    document.querySelectorAll(".site-nav details[open]").forEach(function (item) {
      if (!item.contains(event.target)) item.removeAttribute("open");
    });
  });

  var currentMallLink = document.querySelector('.mall-nav a[aria-current="page"]');
  if (currentMallLink && currentMallLink.scrollIntoView) {
    currentMallLink.scrollIntoView({ inline: "center", block: "nearest" });
  }

  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll(".hero-slide"));
    if (slides.length < 2) return;
    var index = 0;
    var timer;
    function show(next) {
      slides[index].classList.remove("is-active");
      index = (next + slides.length) % slides.length;
      slides[index].classList.add("is-active");
    }
    function play() {
      stop();
      timer = window.setInterval(function () {
        show(index + 1);
      }, 5500);
    }
    function stop() {
      if (timer) window.clearInterval(timer);
    }
    var prev = root.querySelector("[data-prev]");
    var next = root.querySelector("[data-next]");
    var pause = root.querySelector("[data-pause]");
    if (!pause) {
      pause = document.createElement("button");
      pause.type = "button";
      pause.setAttribute("data-pause", "");
      pause.setAttribute("aria-pressed", "false");
      pause.textContent = "Pause";
      var controls = root.querySelector(".hero-controls");
      if (controls) controls.appendChild(pause);
    }
    var paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prev) prev.addEventListener("click", function () { show(index - 1); if (!paused) play(); });
    if (next) next.addEventListener("click", function () { show(index + 1); if (!paused) play(); });
    if (pause) {
      pause.addEventListener("click", function () {
        paused = !paused;
        pause.setAttribute("aria-pressed", paused ? "true" : "false");
        pause.textContent = paused ? "Play" : "Pause";
        if (paused) stop();
        else play();
      });
    }
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", function () { if (!paused) play(); });
    if (!paused) play();
  });

  var lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    var picture = lightbox.querySelector("img");
    var closeBtn = lightbox.querySelector("button");
    function close() {
      lightbox.classList.remove("is-open");
      picture.removeAttribute("src");
    }
    document.querySelectorAll("[data-lightbox]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        picture.src = link.getAttribute("href");
        picture.alt = link.getAttribute("data-alt") || "";
        lightbox.classList.add("is-open");
        closeBtn.focus();
      });
    });
    closeBtn.addEventListener("click", close);
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) close();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close();
    });
  }

  var search = document.querySelector("[data-directory-search]");
  if (search) {
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-tenant]"));
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      var visible = 0;
      cards.forEach(function (card) {
        var hay = card.getAttribute("data-tenant").toLowerCase();
        var match = q === "" || hay.indexOf(q) !== -1;
        card.hidden = !match;
        if (match) visible += 1;
      });
      var empty = document.querySelector("[data-directory-empty]");
      if (empty) empty.hidden = visible !== 0;
    });
  }
})();

function MM_validateForm() {
  if (document.getElementById) {
    var i, p, nm, test, num, min, max, errors = "", args = MM_validateForm.arguments;
    for (i = 0; i < (args.length - 2); i += 3) {
      test = args[i + 2];
      var val = document.getElementById(args[i]);
      if (val) {
        nm = val.name;
        if ((val = val.value) !== "") {
          if (test.indexOf("isEmail") !== -1) {
            p = val.indexOf("@");
            if (p < 1 || p === (val.length - 1)) errors += "- " + nm + " must contain an e-mail address.\n";
          } else if (test !== "R") {
            num = parseFloat(val);
            if (isNaN(val)) errors += "- " + nm + " must contain a number.\n";
            if (test.indexOf("inRange") !== -1) {
              p = test.indexOf(":");
              min = test.substring(8, p);
              max = test.substring(p + 1);
              if (num < min || max < num) errors += "- " + nm + " must contain a number between " + min + " and " + max + ".\n";
            }
          }
        } else if (test.charAt(0) === "R") {
          errors += "- " + nm + " is required.\n";
        }
      }
    }
    if (errors) alert("The following error(s) occurred:\n" + errors);
    document.MM_returnValue = (errors === "");
  }
}
