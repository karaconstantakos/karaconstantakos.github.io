(function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---- Career slide deck ----
    (function () {
      var deck = document.getElementById('deck'); if (!deck) return;
      var slides = deck.querySelectorAll('.slide');
      var count = deck.querySelector('.count');
      var btns = deck.querySelectorAll('.deck-controls button');
      var i = 0;
      function show(n) {
        i = Math.max(0, Math.min(slides.length - 1, n));
        slides.forEach(function (s, k) { s.classList.toggle('on', k === i); });
        count.textContent = (i + 1) + ' / ' + slides.length;
        btns[0].disabled = i === 0; btns[1].disabled = i === slides.length - 1;
      }
      btns.forEach(function (b) { b.addEventListener('click', function () { show(i + Number(b.dataset.dir)); }); });
      deck.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { show(i + 1); e.preventDefault(); }
        if (e.key === 'ArrowLeft') { show(i - 1); e.preventDefault(); }
      });
      show(0);
    })();

    // ---- Barn doors: open on the full Higher Horses page ----
    (function () {
      var barn = document.querySelector('.barn-full');
      if (!barn) return;
      if (reduce) { barn.classList.add('open'); return; }
      setTimeout(function () { barn.classList.add('open'); }, 600);
    })();

    // ---- Photo book ----
    (function () {
      if (!window.PHOTOS) return;
      var pages = [BOOK_TITLE].concat(PHOTOS.map(function (p, i) {
        return '<div class="pc has-cap"><img src="' + p.src + '" alt="Photo taken in ' + p.place + '"><span class="cap"><span class="place">' + p.place + '</span><span class="when">' + (p.date || '') + '</span></span><span class="folio">' + (i + 1) + '</span></div>';
      }));
      if (pages.length % 2) pages.push('<div class="pc"></div>');
      var book = document.getElementById('book');
      var L = document.getElementById('pg-l'), R = document.getElementById('pg-r');
      var prev = document.getElementById('bk-prev'), next = document.getElementById('bk-next');
      var count = document.getElementById('bk-count');
      var mobile = window.matchMedia('(max-width: 860px)');
      var spread = 0, single = 0, busy = false;
      pages.forEach(function (h) { var m = h.match(/src="([^"]+)"/); if (m) { var im = new Image(); im.src = m[1]; } });

      function render() {
        if (mobile.matches) {
          R.innerHTML = pages[single];
          prev.disabled = single === 0; next.disabled = single === pages.length - 1;
          count.textContent = 'Page ' + (single + 1) + ' of ' + pages.length;
        } else {
          L.innerHTML = pages[spread * 2]; R.innerHTML = pages[spread * 2 + 1];
          var last = pages.length / 2 - 1;
          prev.disabled = spread === 0; next.disabled = spread === last;
          count.textContent = 'Pages ' + (spread * 2 + 1) + '–' + (spread * 2 + 2) + ' of ' + pages.length;
        }
      }
      function flip(dir) {
        if (busy) return;
        if (mobile.matches) {
          var n = single + dir; if (n < 0 || n >= pages.length) return;
          single = n; render(); return;
        }
        var n2 = spread + dir; if (n2 < 0 || n2 >= pages.length / 2) return;
        if (reduce) { spread = n2; render(); return; }
        busy = true;
        var leaf = document.createElement('div');
        leaf.className = 'leaf ' + (dir > 0 ? 'fwd' : 'back');
        var front = dir > 0 ? pages[spread * 2 + 1] : pages[spread * 2];
        var back = dir > 0 ? pages[n2 * 2] : pages[n2 * 2 + 1];
        leaf.innerHTML = '<div class="face f">' + front + '</div><div class="face b">' + back + '</div>';
        if (dir > 0) R.innerHTML = pages[n2 * 2 + 1]; else L.innerHTML = pages[n2 * 2];
        book.appendChild(leaf);
        leaf.getBoundingClientRect();
        leaf.classList.add('go');
        leaf.addEventListener('transitionend', function () {
          spread = n2; render(); leaf.remove(); busy = false;
        }, { once: true });
      }
      prev.addEventListener('click', function () { flip(-1); });
      next.addEventListener('click', function () { flip(1); });
      book.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { flip(1); e.preventDefault(); }
        if (e.key === 'ArrowLeft') { flip(-1); e.preventDefault(); }
      });
      book.addEventListener('click', function (e) {
        var r = book.getBoundingClientRect();
        flip(e.clientX > r.left + r.width / 2 ? 1 : -1);
      });
      mobile.addEventListener('change', function () { single = spread * 2; render(); });
      render();
    })();

    // ---- Home panel: photo changes as you scroll ----
    (function () {
      var slides = document.querySelectorAll('.rot div');
      var place = document.querySelector('.credit-place');
      if (slides.length < 2) return;
      var cur = 0;
      function update() {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var f = max > 0 ? window.scrollY / max : 0;
        var i = Math.min(slides.length - 1, Math.floor(f * slides.length));
        if (i === cur) return;
        slides[cur].classList.remove('on'); slides[i].classList.add('on'); cur = i;
        if (place) place.textContent = ', ' + slides[i].getAttribute('data-cap');
      }
      window.addEventListener('scroll', update, { passive: true });
      update();
    })();
})();
