(function () {
  var html =
    '<div class="gd-contact-links">' +
    '<p>Questions or a project in mind? Reach out:</p>' +
    '<a href="mailto:robmclean1@hotmail.com">robmclean1@hotmail.com</a>' +
    '<a href="tel:+12042556673">204-255-6673</a>' +
    '</div>';
  function apply() {
    document.querySelectorAll('.layout-element__component--GridForm').forEach(function (el) {
      if (!el.querySelector('.gd-contact-links')) el.insertAdjacentHTML('beforeend', html);
    });
  }
  new MutationObserver(apply).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', apply);
})();
