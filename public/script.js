// Fullstack 3D Portfolio — hero tilt, scroll reveal, contact form.
// Contact form keeps the existing IDs and POST /api/contact backend contract.

(function () {
  'use strict';

  /* Hero: code window + wireframe shapes lean toward the pointer. */
  var visual = document.getElementById('heroVisual');
  if (visual && window.matchMedia('(pointer: fine)').matches) {
    var win = visual.querySelector('.code-win');
    var shapes = visual.querySelectorAll('.shape');
    visual.addEventListener('mousemove', function (e) {
      var r = visual.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      if (win) {
        win.style.transform =
          'rotateY(' + (dx * 10).toFixed(2) + 'deg) rotateX(' + (-dy * 8).toFixed(2) + 'deg)';
      }
      shapes.forEach(function (s, i) {
        var depth = 10 + i * 7;
        s.style.transform =
          'translate(' + (dx * depth).toFixed(1) + 'px,' + (dy * depth).toFixed(1) + 'px)';
      });
    });
    visual.addEventListener('mouseleave', function () {
      if (win) win.style.transform = '';
      shapes.forEach(function (s) { s.style.transform = ''; });
    });
  }

  /* Project cards fade up as they enter the viewport. */
  var cards = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    cards.forEach(function (c) { io.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add('in'); });
  }

  /* Footer year. */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* Contact form -> existing backend endpoint. */
  var form = document.getElementById('contactForm');
  var statusText = document.getElementById('formStatus');
  if (form && statusText) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      statusText.textContent = '> sending...';
      var data = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        message: document.getElementById('message').value.trim()
      };
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (res) { return res.json(); })
        .then(function (result) {
          if (result.success) {
            statusText.textContent = '> message sent. thank you.';
            form.reset();
          } else {
            statusText.textContent = '> ' + (result.error || 'something went wrong');
          }
        })
        .catch(function () {
          statusText.textContent = '> backend not running — reach me on GitHub instead.';
        });
    });
  }
})();
