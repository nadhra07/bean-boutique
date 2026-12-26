const signup = document.querySelector('#signup');

signup.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = document.querySelector('#first').value + ' ' + document.querySelector('#last').value;
  const email = document.querySelector('#email').value;
  const choice = document.querySelector('#event').value;

  const subject = encodeURIComponent('Sign up: ' + choice);
  const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email);

  window.location.href = 'mailto:hello@example.com?subject=' + subject + '&body=' + body;
});
