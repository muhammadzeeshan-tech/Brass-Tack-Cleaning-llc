(function () {
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });

  var form = document.getElementById('quote');
  var msg = document.getElementById('formMsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    if (!d.get('name') || !d.get('phone') || !d.get('email') || !d.get('zip')) {
      msg.textContent = 'Please fill in your name, phone, email and zip code.';
      return;
    }
    var body = [
      'Name: ' + d.get('name'),
      'Phone: ' + d.get('phone'),
      'Email: ' + d.get('email'),
      'ZipCode: ' + d.get('zip'),
      'Bedrooms: ' + d.get('bedrooms'),
      'Bathrooms: ' + d.get('bathrooms'),
      'Type of clean: ' + d.get('type')
    ].join('\n');
    window.location.href = 'mailto:info@brasstackcleaning.com?subject=' +
      encodeURIComponent('Free Quote Request') + '&body=' + encodeURIComponent(body);
    msg.textContent = 'Thanks! Your email app will open to send the request.';
  });

  var news = document.getElementById('newsForm');
  var nmsg = document.getElementById('newsMsg');
  news.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = news.elements.email.value.trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      nmsg.textContent = 'Enter a valid email address.';
      return;
    }
    nmsg.textContent = 'Subscribed. Thank you!';
    news.reset();
  });
})();