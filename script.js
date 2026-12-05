/**
 * Freestyle Forum - small interactions
 * - Mobile nav toggle
 * - Course preselect from "Enroll" buttons
 * - Enrollment form mailto fallback
 * - Footer year
 */
(function () {
  'use strict';

  // Mobile navigation
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('main-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close menu when a nav link is clicked (mobile)
    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      });
    });

    // Reset nav state when resizing to desktop
    var mq = window.matchMedia('(min-width: 861px)');
    function handleResize(e) {
      if (e.matches) {
        nav.classList.remove('is-open');
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    }
    if (mq.addEventListener) {
      mq.addEventListener('change', handleResize);
    } else if (mq.addListener) {
      mq.addListener(handleResize);
    }
  }

  // Preselect course when an enroll button on a card is clicked
  var courseSelect = document.getElementById('course');
  document.querySelectorAll('[data-course]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var course = btn.getAttribute('data-course');
      if (courseSelect && course) {
        courseSelect.value = course;
      }
    });
  });

  // Enrollment form: simple validation + mailto fallback
  var form = document.getElementById('enroll-form');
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
      var course = (document.getElementById('course').value || '').trim();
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
      if (!course) {
        showNote('Please select a course.', 'error');
        document.getElementById('course').focus();
        return;
      }

      var subject = 'Course Enrollment: ' + course;
      var body = [
        'Hi Freestyle Forum,',
        '',
        'I would like to enroll in: ' + course,
        '',
        'Name: ' + name,
        'Email: ' + email,
        message ? 'Message: ' + message : '',
        '',
        'Thanks!'
      ].filter(Boolean).join('\n');

      var mailto = 'mailto:hello@freestyleforum.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);

      showNote('Opening your email app to complete your enrollment request...', 'success');

      // Small delay so the user sees the message
      window.setTimeout(function () {
        window.location.href = mailto;
      }, 250);
    });
  }

  // Footer year
  var yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
