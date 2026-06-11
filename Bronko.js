(function () {
  var title = document.getElementById('title');
  if (!title) return;

  var ticking = false;
  var shrinkRange = 120;

  function updateHeader() {
    var progress = Math.min(window.scrollY / shrinkRange, 1);
    title.style.setProperty('--header-shrink', progress.toFixed(3));

    if (progress > 0.02) {
      title.classList.add('shrink');
    } else {
      title.classList.remove('shrink');
    }

    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateHeader);
  updateHeader();
})();
