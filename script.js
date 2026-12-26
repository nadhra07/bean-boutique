const slides = document.querySelectorAll('.slide');
const nextButton = document.querySelector('#next');
const pauseButton = document.querySelector('#pause');
let current = 0;
let timer = setInterval(showNext, 5000);

function showNext() {
  slides[current].hidden = true;
  current = (current + 1) % slides.length;
  slides[current].hidden = false;
}

function togglePause() {
  if (timer) {
    clearInterval(timer);
    timer = null;
    pauseButton.textContent = 'Play';
  } else {
    timer = setInterval(showNext, 5000);
    pauseButton.textContent = 'Pause';
  }
}

nextButton.addEventListener('click', showNext);
pauseButton.addEventListener('click', togglePause);
const offer = document.querySelector('#offer');

if (!localStorage.getItem('offerSeen')) {
  offer.showModal();
}

offer.addEventListener('close', function () {
  localStorage.setItem('offerSeen', 'yes');
});