// The braces keep these names separate from those in coffee.js
{
  // Made-up prices in Ghana cedis. Names must match the card headings.
  const prices = {
    'House Blend': 80,
    'Ethiopia Single Origin': 110,
    'Colombia Single Origin': 100,
    'Espresso machine': 2500,
    'French press': 250,
    'Pour-over dripper': 150,
    'Coffee grinder': 600
  };

  let cart = JSON.parse(localStorage.getItem('cart')) || {};

  function save() {
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  // Coffee and equipment pages: add a price and button to each card
  document.querySelectorAll('.card').forEach(function (card) {
    const name = card.querySelector('h2').textContent.trim();
    if (!prices[name]) return;

    const price = document.createElement('p');
    price.className = 'price';
    price.textContent = 'GH₵' + prices[name];

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'add';
    button.textContent = 'Add to cart';
    button.setAttribute('aria-label', 'Add to cart: ' + name);

    button.addEventListener('click', function () {
      cart[name] = (cart[name] || 0) + 1;
      save();
      button.textContent = 'Added (' + cart[name] + ' in cart)';
      button.setAttribute('aria-label', button.textContent + ': ' + name);
    });

    card.append(price, button);
  });

  // Cart page: list the items and total
  const list = document.querySelector('#items');

  function show() {
    let total = 0;
    list.textContent = '';

    Object.keys(cart).forEach(function (name) {
      const cost = prices[name] * cart[name];
      total += cost;

      const item = document.createElement('li');
      item.textContent = name + ' x ' + cart[name] + ': GH₵' + cost + ' ';

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + name);
      remove.addEventListener('click', function () {
        delete cart[name];
        save();
        show();
      });

      item.append(remove);
      list.append(item);
    });

    document.querySelector('#total').textContent =
      total ? 'Total: GH₵' + total : 'Your cart is empty.';
  }

  if (list) {
    show();
    document.querySelector('#checkout').addEventListener('click', function () {
      document.querySelector('#message').textContent =
        'Online payment is not available yet.';
    });
  }
}
