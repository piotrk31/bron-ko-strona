(function () {
  var slideIndex = 0;
  var slides = document.getElementsByClassName('mySlides-bronko');
  var dots = document.querySelectorAll('.slideshow-dots .dot');
  var autoplayDelay = 4000;
  var timerId = null;

  if (!slides.length) return;

  function showSlide(index) {
    var i;

    if (index >= slides.length) slideIndex = 0;
    else if (index < 0) slideIndex = slides.length - 1;
    else slideIndex = index;

    for (i = 0; i < slides.length; i++) {
      slides[i].classList.toggle('is-active', i === slideIndex);
    }

    for (i = 0; i < dots.length; i++) {
      dots[i].classList.toggle('active', i === slideIndex);
      dots[i].setAttribute('aria-selected', i === slideIndex ? 'true' : 'false');
    }
  }

  function scheduleNextSlide() {
    clearTimeout(timerId);
    timerId = setTimeout(function () {
      showSlide(slideIndex + 1);
      scheduleNextSlide();
    }, autoplayDelay);
  }

  dots.forEach(function (dot, index) {
    dot.addEventListener('click', function () {
      showSlide(index);
      scheduleNextSlide();
    });
  });

  showSlide(0);
  scheduleNextSlide();
})();
