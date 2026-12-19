//click any picture to see it full size, click again or press esc to close.
document.querySelectorAll('main figure img').forEach((img) => {
  img.addEventListener('click', () => {
    const box = document.createElement('div');
    box.className = 'lightbox';
    const big = document.createElement('img');
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    box.append(big);
    box.addEventListener('click', () => box.remove());
    document.body.append(box);
  });
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.querySelector('.lightbox')?.remove();
});

(function () {
  document.documentElement.classList.add('js');

  var bar = document.querySelector('.site-bar');
  var nav = document.getElementById('site-nav');
  var button = bar ? bar.querySelector('.menu-button') : null;
  if (!bar || !nav || !button) return;
  var list = nav.querySelector('ul');

  function pageName(path) {
    var name = path.split('/').pop().split('#')[0].split('?')[0].replace(/\.html$/, '');
    return name || 'index';
  }
  var here = pageName(window.location.pathname);
  nav.querySelectorAll('a').forEach(function (a) {
    if (pageName(a.getAttribute('href')) === here) a.setAttribute('aria-current', 'page');
  });

  function setOpen(open) {
    bar.classList.toggle('open', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.textContent = open ? 'Close' : 'Menu';
  }

  function fit() {
    var wasOpen = bar.classList.contains('open');
    bar.classList.remove('compact', 'open');
    var tooWide = list.scrollWidth > nav.clientWidth + 1;
    bar.classList.toggle('compact', tooWide);
    setOpen(tooWide && wasOpen);
  }

  button.addEventListener('click', function () {
    setOpen(!bar.classList.contains('open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && bar.classList.contains('open')) {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (bar.classList.contains('open') && !bar.contains(e.target)) setOpen(false);
  });

  window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  fit();
})();
