// Pi Network News — small site behaviors (mobile nav toggle, newsletter placeholder)

document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
  }

  var newsletterForm = document.querySelector(".newsletter form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = newsletterForm.querySelector("input");
      var msg = newsletterForm.querySelector(".form-msg");
      if (!msg) {
        msg = document.createElement("small");
        msg.className = "form-msg";
        newsletterForm.parentNode.appendChild(msg);
      }
      msg.textContent = "Thanks! (Placeholder form — connect an email service like Mailchimp or ConvertKit to make this live.)";
      if (input) input.value = "";
    });
  }
});
