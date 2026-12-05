/**
 * Freestyle Forum — site interactions
 * Mobile navigation, scroll effects, reveal animations, counters,
 * track pre-selection, join form (mailto), article table of contents.
 */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- Header */
  var header = document.getElementById('site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------ Mobile nav */
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });

    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      closeNav();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  /* ------------------------------------------------------- Reveal on scroll */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  // Subtle stagger for card grids
  ['.courses-grid', '.mentors-grid', '.notes-grid', '.testimonials-grid', '.why-list'].forEach(function (sel) {
    var group = document.querySelector(sel);
    if (!group) return;
    Array.prototype.slice.call(group.children).forEach(function (child, i) {
      if (child.classList.contains('reveal')) {
        child.style.transitionDelay = (i * 70) + 'ms';
      }
    });
  });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ------------------------------------------------------- Counter animation */
  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;
    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }
    var start = null;
    var duration = 1100;

    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) window.requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }

    window.requestAnimationFrame(step);
  }

  if (counters.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      counters.forEach(function (el) {
        el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || '');
      });
    } else {
      var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { counterObserver.observe(el); });
    }
  }

  /* --------------------------------------------------------------- Scrollspy */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link[href^="#"]'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    var linkById = {};
    navLinks.forEach(function (link) {
      linkById[link.getAttribute('href').slice(1)] = link;
    });

    var spySections = Object.keys(linkById)
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    if (spySections.length) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) { link.classList.remove('is-active'); });
          var link = linkById[entry.target.id];
          if (link) link.classList.add('is-active');
        });
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

      spySections.forEach(function (section) { spy.observe(section); });
    }
  }

  /* ------------------------------------------- Article table of contents */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc__list a'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var articles = tocLinks
      .map(function (link) { return document.querySelector(link.getAttribute('href')); })
      .filter(Boolean);

    var tocObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        tocLinks.forEach(function (link) { link.classList.remove('is-active'); });
        var active = tocLinks.find(function (link) {
          return link.getAttribute('href') === '#' + entry.target.id;
        });
        if (active) active.classList.add('is-active');
      });
    }, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });

    articles.forEach(function (article) { tocObserver.observe(article); });
  }

  /* -------------------------------------------------- Track pre-selection */
  var trackSelect = document.getElementById('track');
  document.querySelectorAll('[data-track]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var track = btn.getAttribute('data-track');
      if (trackSelect && track) trackSelect.value = track;
    });
  });

  /* ---------------------------------------------------- Join the forum form */
  var form = document.getElementById('join-form');
  var note = document.getElementById('form-note');

  function showNote(message, type) {
    if (!note) return;
    note.textContent = message;
    note.className = 'form-note ' + (type || '');
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      showNote('', '');

      var name = (document.getElementById('name').value || '').trim();
      var email = (document.getElementById('email').value || '').trim();
      var track = (document.getElementById('track').value || '').trim();
      var message = (document.getElementById('message').value || '').trim();

      if (!name) {
        showNote('Please enter your name.', 'error');
        document.getElementById('name').focus();
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showNote('Please enter a valid email address.', 'error');
        document.getElementById('email').focus();
        return;
      }
      if (!track) {
        showNote('Please choose a track — or “Other olympiad / not sure”.', 'error');
        document.getElementById('track').focus();
        return;
      }

      var subject = 'Training request: ' + track;
      var body = [
        'Hi Freestyle Forum,',
        '',
        'I would like to join the track: ' + track,
        '',
        'Name: ' + name,
        'Email: ' + email,
        message ? 'Preparing for: ' + message : '',
        '',
        'Thanks!'
      ].filter(Boolean).join('\n');

      var mailto = 'mailto:hello@freestyleforum.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);

      showNote('Opening your email app to send your request…', 'success');

      window.setTimeout(function () {
        window.location.href = mailto;
      }, 250);
    });
  }

  /* ------------------------------------------------------------ Footer year */
  var yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
