(function () {
  var c = window.NEXORA_CONFIG;
  if (!c) return;

  document.querySelectorAll('[data-price]').forEach(function (el) {
    if (c.price) el.textContent = 'السعر: ' + c.price;
  });

  var msg = 'مرحباً، أريد شراء كتاب «خطوة نحو الأفضل» PDF';
  var links = [];
  if (c.whatsapp) links.push(['اطلب عبر واتساب', 'https://wa.me/' + encodeURIComponent(c.whatsapp) + '?text=' + encodeURIComponent(msg)]);
  if (c.telegram) links.push(['اطلب عبر تيليغرام', 'https://t.me/' + encodeURIComponent(c.telegram)]);
  if (c.instagram) links.push(['اطلب عبر إنستغرام', 'https://ig.me/m/' + encodeURIComponent(c.instagram)]);
  if (c.email) links.push(['اطلب عبر البريد', 'mailto:' + c.email + '?subject=' + encodeURIComponent(msg)]);

  var box = document.getElementById('order');
  if (box && links.length && c.price) {
    box.textContent = '';
    links.forEach(function (l) {
      var a = document.createElement('a');
      a.className = 'btn';
      a.href = l[1];
      a.rel = 'noopener';
      a.textContent = l[0];
      box.appendChild(a);
    });
    if (c.email && document.getElementById('buy')) {
      var p = document.createElement('p');
      p.className = 'center';
      p.dir = 'ltr';
      p.textContent = c.email;
      box.appendChild(p);
    }
  }

  var intro = document.getElementById('intro-images');
  if (intro && c.introImages && c.introImages.length) {
    intro.textContent = '';
    c.introImages.forEach(function (src, i) {
      var img = document.createElement('img');
      img.src = src;
      img.alt = 'مقدمة الكتاب، صفحة ' + (i + 1);
      img.loading = 'lazy';
      intro.appendChild(img);
    });
    document.getElementById('intro').hidden = false;
  }
})();
