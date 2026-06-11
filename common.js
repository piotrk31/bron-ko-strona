(function () {
  function toggleMenu() {
    var nav = document.getElementById('myTopnav');
    if (!nav) return;
    var isOpen = nav.classList.toggle('responsive');
    var btn = nav.querySelector('.icon');
    if (btn) {
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
  }

  window.toggleMenu = toggleMenu;

  document.addEventListener('DOMContentLoaded', function () {
    var nav = document.getElementById('myTopnav');
    if (!nav) return;

    var currentPage = window.location.pathname.split('/').pop() || 'Bronko.html';
    nav.querySelectorAll('.topnav-links a[href]').forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href || href.indexOf('javascript') === 0) return;
      if (href === currentPage || (currentPage === '' && href === 'Bronko.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('responsive')) return;
      if (nav.contains(event.target)) return;
      nav.classList.remove('responsive');
      var btn = nav.querySelector('.icon');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  });
})();
