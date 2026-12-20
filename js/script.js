/* Shared interactions: navigation, theme, scrolling, and resume enhancements. */
$(function () {
  const $root = $("html");
  const storedTheme = window.localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = storedTheme || (prefersDark ? "dark" : "light");

  function applyTheme(theme) {
    $root.attr("data-theme", theme);
    window.localStorage.setItem("portfolio-theme", theme);
    $(".theme-toggle").each(function () {
      const isDark = theme === "dark";
      $(this).attr("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      $(this).find(".theme-icon").text(isDark ? "☀" : "☾");
      $(this).find(".theme-label").text(isDark ? "Light mode" : "Dark mode");
    });
  }

  applyTheme(initialTheme);

  $(".theme-toggle").on("click", function () {
    applyTheme($root.attr("data-theme") === "dark" ? "light" : "dark");
  });

  // Highlight the current document by matching the page filename.
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  $(".nav-link").each(function () {
    const linkPage = $(this).attr("href").split("/").pop();
    if (linkPage === currentPage) {
      $(this).addClass("active").attr("aria-current", "page");
    }
  });

  $(".menu-toggle").on("click", function () {
    const isOpen = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", String(!isOpen));
    $(this).attr("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    $("#primary-menu").toggleClass("is-open", !isOpen);
  });

  $(".nav-link").on("click", function () {
    $(".menu-toggle").attr("aria-expanded", "false").attr("aria-label", "Open navigation menu");
    $("#primary-menu").removeClass("is-open");
  });

  // Animate in-page links while retaining normal navigation to other documents.
  $('a[href^="#"]').on("click", function (event) {
    const target = $(this).attr("href");
    if (target.length > 1 && $(target).length) {
      event.preventDefault();
      $("html, body").animate({ scrollTop: $(target).offset().top - 78 }, 550);
    }
  });

  function updateScrollControls() {
    $(".back-to-top").stop(true, true).fadeToggle($(window).scrollTop() > 350);
    $(".skill-fill").each(function () {
      const $bar = $(this);
      if (!$bar.hasClass("is-animated") && $bar.offset().top < $(window).scrollTop() + $(window).height() - 40) {
        $bar.addClass("is-animated").css("width", `${$bar.data("level")}%`);
      }
    });
  }

  $(window).on("scroll", updateScrollControls);
  updateScrollControls();

  $(".back-to-top").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 550);
  });

  $(".project-toggle").on("click", function () {
    const $button = $(this);
    const $details = $(`#${$button.attr("aria-controls")}`);
    const isExpanded = $button.attr("aria-expanded") === "true";
    $button.attr("aria-expanded", String(!isExpanded));
    $button.find(".toggle-symbol").text(isExpanded ? "+" : "−");
    $button.contents().filter(function () { return this.nodeType === Node.TEXT_NODE; }).last().replaceWith(isExpanded ? " View project details" : " Hide project details");
    if (isExpanded) {
      $details.stop(true, true).slideUp(220, function () { $details.prop("hidden", true); });
    } else {
      $details.prop("hidden", false).hide().slideDown(220);
    }
  });

  $("#print-resume").on("click", function () {
    window.print();
  });

  $(".current-year").text(new Date().getFullYear());
});
