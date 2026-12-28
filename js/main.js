// liujasontan.com — vanilla JS (rebuild, Dec 28, 2026). No dependencies.
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var header = document.querySelector('.site-header');
  var backToTop = document.getElementById('backToTop');

  // Header shadow + back-to-top visibility on scroll
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle('scrolled', y > 0);
    backToTop.classList.toggle('visible', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Mobile navigation
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');
  navToggle.addEventListener('click', function () {
    var open = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  siteNav.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Scrollspy: highlight the nav link for the section in view
  var navLinks = document.querySelectorAll('.site-nav ul a');
  var sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (section) { spy.observe(section); });

    // Reveal on scroll
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { revealer.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  // Dark mode toggle (theme class is applied pre-paint by the inline head script)
  var toggle = document.getElementById('darkModeToggle');
  toggle.addEventListener('click', function () {
    var dark = document.documentElement.classList.toggle('dark');
    try {
      window.localStorage.setItem('ljt-theme', dark ? 'dark' : 'light');
    } catch (e) { /* storage unavailable: toggle still applies for this visit */ }
  });

  // Copyright year
  document.getElementById('displayDate').textContent = new Date().getFullYear();
})();
