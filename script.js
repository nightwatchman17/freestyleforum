/**
 * Freestyle Forum — site interactions
 * Mobile navigation, reveal animations, counters, join form (mailto).
 */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header */
  var header = document.getElementById('site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Mobile nav */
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
      var open = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.querySelectorAll('a[href]').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeNav(); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !header.contains(e.target)) closeNav();
    });
  }

  /* Reveal */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reveals.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach(function (el) { revealObserver.observe(el); });
    }
  }

  /* Stagger */
  ['.courses-grid', '.mentors-grid', '.notes-grid', '.testimonials-grid', '.why-list', '.info-grid', '.overview-grid', '.steps-grid', '.notes-preview-grid', '.home-pillars'].forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (group) {
      Array.prototype.forEach.call(group.children, function (child, i) {
        if (child.classList.contains('reveal')) child.style.transitionDelay = Math.min(i * 90, 360) + 'ms';
      });
    });
  });

  /* Counters */
  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
  function formatCount(el, value) {
    return String(value) + (el.getAttribute('data-suffix') || '');
  }
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduceMotion) { el.textContent = formatCount(el, target); return; }
    var duration = 1400, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatCount(el, Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (counters.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      counters.forEach(function (el) { el.textContent = formatCount(el, parseInt(el.getAttribute('data-count'), 10) || 0); });
    } else {
      var countObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { animateCount(entry.target); countObserver.unobserve(entry.target); }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { countObserver.observe(el); });
    }
  }

  /* Course preview & Track pre-selection */
  var COURSES = {
    'Code Camp 1.0': {
      price: '৳1,499 (50% OFF)',
      desc: '4 modules: C++ Foundations, Programming Essentials, Problem-Solving Techniques, and Data Structures & STL.'
    },
    'Math Olympiad BaseCamp': {
      price: '৳999 (60% OFF)',
      desc: '4 modules: Number Theory, Algebra, Combinatorics, and Geometry & Proofs with weekly solution review.'
    },
    'Not sure yet': {
      price: 'Guidance included',
      desc: 'Share your current level and goals — we will recommend the right course and starter problem set.'
    }
  };

  var trackSelect = document.getElementById('track');
  var previewCard = document.getElementById('course-preview');
  var previewTitle = document.getElementById('preview-title');
  var previewPrice = document.getElementById('preview-price');
  var previewDesc = document.getElementById('preview-desc');

  function updateCoursePreview(value) {
    if (!previewCard || !previewTitle || !previewPrice || !previewDesc) return;
    var info = COURSES[value];
    if (!info) {
      previewCard.hidden = true;
      return;
    }
    previewTitle.textContent = value;
    previewPrice.textContent = info.price;
    previewDesc.textContent = info.desc;
    previewCard.hidden = false;
  }

  if (trackSelect) {
    try {
      var params = new URLSearchParams(window.location.search);
      var pre = params.get('track');
      if (pre) trackSelect.value = pre;
    } catch (e) { }
    updateCoursePreview(trackSelect.value);
    trackSelect.addEventListener('change', function () {
      updateCoursePreview(trackSelect.value);
    });
  }

  /* Join form (Google Sheets Apps Script webhook + mailto fallback) */
  var GOOGLE_SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwC508UPKHgGFjT3QvbfJnmz6d1vGf7jDcz6hCNptGtPwcfu-TnhltBhlF9y-pHKheQ/exec'; // Paste your deployed Apps Script Web App URL here
  var form = document.getElementById('join-form');
  var note = document.getElementById('form-note');
  var submitEnrollBtn = document.getElementById('submit-enroll-btn');
  var copyEnrollBtn = document.getElementById('copy-enroll-btn');

  function showNote(message, type) {
    if (!note) return;
    note.textContent = message;
    note.className = 'form-note' + (type ? ' is-' + type : '');
  }

  function setFieldError(el, errId, msg) {
    if (el) {
      el.classList.add('is-invalid');
      el.setAttribute('aria-invalid', 'true');
    }
    var errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = msg;
    showNote(msg, 'error');
    if (el) el.focus();
  }

  function clearFieldError(el, errId) {
    if (el) {
      el.classList.remove('is-invalid');
      el.removeAttribute('aria-invalid');
    }
    var errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = '';
  }

  function validateForm() {
    var nameEl = document.getElementById('name');
    var emailEl = document.getElementById('email');
    var trackEl = document.getElementById('track');
    var paymentEl = document.getElementById('payment-method');
    var trxEl = document.getElementById('transaction-id');
    var messageEl = document.getElementById('message');

    [
      [nameEl, 'err-name'],
      [emailEl, 'err-email'],
      [trackEl, 'err-track'],
      [paymentEl, 'err-payment-method'],
      [trxEl, 'err-transaction-id']
    ].forEach(function (pair) { clearFieldError(pair[0], pair[1]); });

    var name = (nameEl.value || '').trim();
    var email = (emailEl.value || '').trim();
    var track = (trackEl.value || '').trim();
    var paymentMethod = paymentEl ? (paymentEl.value || '').trim() : '';
    var transactionId = trxEl ? (trxEl.value || '').trim() : '';
    var message = (messageEl.value || '').trim();

    if (!name) {
      setFieldError(nameEl, 'err-name', 'Please enter your full name.');
      return null;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError(emailEl, 'err-email', 'Please enter a valid email address.');
      return null;
    }
    if (!track) {
      setFieldError(trackEl, 'err-track', 'Please select a course.');
      return null;
    }
    if (paymentEl && !paymentMethod) {
      setFieldError(paymentEl, 'err-payment-method', 'Please select bKash or Nagad.');
      return null;
    }
    if (trxEl && !transactionId) {
      setFieldError(trxEl, 'err-transaction-id', 'Please enter your Transaction ID.');
      return null;
    }

    var subject = 'Course enrollment: ' + track;
    var body = [
      'Hi Freestyle Forum,',
      '',
      'I would like to enroll in: ' + track,
      '',
      'Name: ' + name,
      'Email: ' + email,
      paymentMethod ? 'Payment Method: ' + paymentMethod : '',
      transactionId ? 'Transaction ID: ' + transactionId : '',
      message ? 'Preparing for: ' + message : '',
      '',
      'Thanks!'
    ].filter(Boolean).join('\n');

    return {
      name: name,
      email: email,
      track: track,
      paymentMethod: paymentMethod,
      transactionId: transactionId,
      message: message,
      subject: subject,
      body: body
    };
  }

  if (form) {
    [
      ['name', 'err-name'],
      ['email', 'err-email'],
      ['track', 'err-track'],
      ['payment-method', 'err-payment-method'],
      ['transaction-id', 'err-transaction-id']
    ].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (!el) return;
      el.addEventListener('input', function () { clearFieldError(el, pair[1]); });
      el.addEventListener('change', function () { clearFieldError(el, pair[1]); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var payload = validateForm();
      if (!payload) return;

      if (GOOGLE_SHEET_WEBHOOK_URL) {
        if (submitEnrollBtn) {
          submitEnrollBtn.disabled = true;
          submitEnrollBtn.textContent = 'Submitting…';
        }
        fetch(GOOGLE_SHEET_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            track: payload.track,
            paymentMethod: payload.paymentMethod,
            transactionId: payload.transactionId,
            message: payload.message
          })
        }).then(function () {
          showNote('Enrollment submitted! We will review and reply shortly.', 'success');
          form.reset();
          updateCoursePreview('');
        }).catch(function () {
          showNote('Network error. Please use Copy details or email munmahmud99@gmail.com.', 'error');
        }).finally(function () {
          if (submitEnrollBtn) {
            submitEnrollBtn.disabled = false;
            submitEnrollBtn.textContent = 'Submit enrollment';
          }
        });
        return;
      }

      var mailto = 'mailto:munmahmud99@gmail.com?subject=' + encodeURIComponent(payload.subject) + '&body=' + encodeURIComponent(payload.body);
      showNote('Opening your email app to send your request…', 'success');
      window.location.href = mailto;
    });

    if (copyEnrollBtn) {
      copyEnrollBtn.addEventListener('click', function () {
        var payload = validateForm();
        if (!payload) return;
        var text = 'To: munmahmud99@gmail.com\nSubject: ' + payload.subject + '\n\n' + payload.body;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            showNote('Enrollment details copied to clipboard. Email them to munmahmud99@gmail.com.', 'success');
          }, function () {
            showNote('Could not access clipboard. Please use Send via email app.', 'error');
          });
        } else {
          showNote('Clipboard unavailable in this browser. Please use Send via email app.', 'error');
        }
      });
    }
  }

  /* Footer year */
  var year = document.getElementById('footer-year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* Article TOC */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc__list a[href^="#"]'));
  if (tocLinks.length) {
    var tocTargets = tocLinks.map(function (link) {
      var id = link.getAttribute('href').slice(1);
      var section = document.getElementById(id);
      return { link: link, section: section };
    }).filter(function (item) { return item.section; });

    function setActiveToc(id) {
      tocLinks.forEach(function (link) {
        var isActive = link.getAttribute('href') === '#' + id;
        link.classList.toggle('is-active', isActive);
        if (isActive) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }
    var tocObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) setActiveToc(entry.target.id); });
    }, { rootMargin: '-18% 0px -65% 0px', threshold: 0 });
    tocTargets.forEach(function (item) { tocObserver.observe(item.section); });
    if (location.hash) setActiveToc(location.hash.slice(1));
  }

  /* Reading progress bar */
  var progressBar = document.getElementById('read-progress-bar');
  if (progressBar) {
    var updateProgress = function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(Math.max((window.scrollY / max) * 100, 0), 100) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
  }

  /* Copy buttons for code blocks */
  function attachCopyButton(container, codeEl) {
    if (!container || !codeEl || !navigator.clipboard || !navigator.clipboard.writeText) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy-btn';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy code snippet');
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(codeEl.textContent || '').then(function () {
        btn.textContent = 'Copied!';
        btn.classList.add('is-copied');
        window.setTimeout(function () {
          btn.textContent = 'Copy';
          btn.classList.remove('is-copied');
        }, 1800);
      });
    });
    container.appendChild(btn);
  }

  document.querySelectorAll('.code-window').forEach(function (win) {
    attachCopyButton(win.querySelector('.code-window__bar'), win.querySelector('.code-window__body code'));
  });

  document.querySelectorAll('.prose pre').forEach(function (pre) {
    attachCopyButton(pre, pre.querySelector('code') || pre);
  });

  /* Back to top button */
  var topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-to-top';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.appendChild(topBtn);

  var toggleTopBtn = function () {
    topBtn.classList.toggle('is-visible', window.scrollY > 420);
  };
  toggleTopBtn();
  window.addEventListener('scroll', toggleTopBtn, { passive: true });
  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* Syllabus expand/collapse all toggle */
  var toggleSyllabusBtn = document.getElementById('toggle-syllabus-btn');
  if (toggleSyllabusBtn) {
    var syllabusModules = Array.prototype.slice.call(document.querySelectorAll('.syllabus-module'));
    toggleSyllabusBtn.addEventListener('click', function () {
      var anyClosed = syllabusModules.some(function (el) { return !el.open; });
      syllabusModules.forEach(function (el) { el.open = anyClosed; });
      toggleSyllabusBtn.textContent = anyClosed ? 'Collapse all' : 'Expand all';
    });
  }
})();
