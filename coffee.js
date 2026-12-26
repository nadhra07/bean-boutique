const search = document.querySelector('#search');
const cards = document.querySelectorAll('.card');
const result = document.querySelector('#result');

search.addEventListener('input', function () {
  const words = search.value.trim().toLowerCase();
  let count = 0;

  cards.forEach(function (card) {
    const match = card.textContent.toLowerCase().includes(words);
    card.hidden = !match;
    if (match) count++;
  });

  result.textContent = count + ' found';
});

GLightbox({ selector: '.glightbox' });