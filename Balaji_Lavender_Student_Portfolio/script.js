// JavaScript and jQuery interactions used in this multi-page website.
$(document).ready(function () {
  // Show or hide the navigation menu on smaller screens.
  $(".menu-toggle").on("click", function () {
    $(".nav").toggleClass("open");
  });

  // Close the mobile navigation after a page link is selected.
  $(".nav a").on("click", function () {
    $(".nav").removeClass("open");
  });

  // Add a subtle entrance effect to the page content.
  $("main").hide().fadeIn(450);

  // Automatically update the footer year.
  $(".year").text(new Date().getFullYear());

  // Switch between lavender light mode and dark mode.
  $("#themeToggle").on("click", function () {
    $("body").toggleClass("dark");
    $(this).text($("body").hasClass("dark") ? "☀" : "☾");
  });

  // Validate the demo contact form using JavaScript and jQuery.
  $("#contactForm").on("submit", function (event) {
    event.preventDefault();
    const name = $("#visitorName").val().trim();
    const email = $("#visitorEmail").val().trim();
    const message = $("#visitorMessage").val().trim();

    if (!name || !email || !message) {
      $("#formMessage").text("Please fill in all the fields.").css("color", "#c04455");
      return;
    }

    $("#formMessage").text("Thank you, " + name + "! Your form is valid (demo only).")
      .css("color", "#39835b");
    this.reset();
  });
});
