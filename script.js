'use strict';

/* ============================================
   1. Opening Hours Config
   ============================================ */
const OPENING_HOURS = {
  1: { open: '09:00', close: '18:00', label: 'Montag – Freitag' },
  2: { open: '09:00', close: '18:00', label: 'Montag – Freitag' },
  3: { open: '09:00', close: '18:00', label: 'Montag – Freitag' },
  4: { open: '09:00', close: '18:00', label: 'Montag – Freitag' },
  5: { open: '09:00', close: '18:00', label: 'Montag – Freitag' },
  6: { open: '10:00', close: '18:00', label: 'Samstag' },
  0: null,
};

function parseTime(str) {
  const [h, m] = str.split(':').map(Number);
  return h * 60 + m;
}

function isOpenNow() {
  const now  = new Date();
  const day  = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const hours = OPENING_HOURS[day];
  if (!hours) return false;
  return mins >= parseTime(hours.open) && mins < parseTime(hours.close);
}

/* ============================================
   2. DOMContentLoaded – main init
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  initHero();
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initMenuTabs();
  initHoursStatus();
  initMapLazy();
  initSmoothScroll();
  initScrollTop();
  initScrollIndicator();
  initLightbox();
});

/* ============================================
   3. Hero Load Animation
   ============================================ */
function initHero() {
  const hero = document.getElementById('hero');
  if (!hero) return;
  setTimeout(() => hero.classList.add('hero-loaded'), 100);
}

/* ============================================
   4. Navbar Scroll Behavior
   ============================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let ticking = false;
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        navbar.classList.toggle('scrolled', window.scrollY > 80);
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ============================================
   6. Mobile Menu
   ============================================ */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  const focusables = mobileMenu.querySelectorAll('a, button');
  let isOpen = false;

  function open() {
    isOpen = true;
    hamburger.classList.add('active');
    mobileMenu.classList.add('active');
    document.body.classList.add('menu-open');
    hamburger.setAttribute('aria-expanded', 'true');
    if (focusables.length) focusables[0].focus();
  }

  function close() {
    isOpen = false;
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.classList.remove('menu-open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.focus();
  }

  hamburger.addEventListener('click', () => isOpen ? close() : open());

  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen) close();
  });
}

/* ============================================
   7. Scroll Reveal (IntersectionObserver)
   ============================================ */
function initScrollReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.revealDelay || '0';
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('revealed');
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ============================================
   8. Menu Tab System
   ============================================ */
function initMenuTabs() {
  const tabs   = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');
  if (!tabs.length) return;

  function activate(index) {
    tabs.forEach((t, i) => {
      const active = i === index;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    panels.forEach((p, i) => {
      p.classList.toggle('active', i === index);
    });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => activate(i));
    tab.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); activate((i + 1) % tabs.length); tabs[(i + 1) % tabs.length].focus(); }
      if (e.key === 'ArrowLeft')  { e.preventDefault(); activate((i - 1 + tabs.length) % tabs.length); tabs[(i - 1 + tabs.length) % tabs.length].focus(); }
    });
  });
}

/* ============================================
   9. Live Hours Status + Today Highlight
   ============================================ */
function initHoursStatus() {
  const badge = document.getElementById('status-badge');
  if (!badge) return;

  const now = new Date();
  const day = now.getDay();

  // Highlight today row
  const rowMap = { 0: 'row-0', 1: 'row-1', 2: 'row-1', 3: 'row-1', 4: 'row-1', 5: 'row-1', 6: 'row-6' };
  const rowId = rowMap[day];
  if (rowId) {
    const row = document.getElementById(rowId);
    if (row) row.classList.add('today');
  }

  // Open/closed badge
  const open = isOpenNow();
  badge.textContent = open ? 'Jetzt geöffnet' : 'Jetzt geschlossen';
  badge.className = 'badge ' + (open ? 'badge-status-open' : 'badge-status-closed');
}

/* ============================================
   10. Lazy Map Loading
   ============================================ */
function initMapLazy() {
  const iframe = document.getElementById('map-iframe');
  if (!iframe) return;

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      iframe.src = iframe.dataset.src;
      observer.disconnect();
    }
  }, { rootMargin: '200px' });

  observer.observe(iframe);
}

/* ============================================
   11. Smooth Scroll for Anchor Links
   ============================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });
}

/* ============================================
   12. Scroll-to-top Button
   ============================================ */
function initScrollTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ============================================
   13. Hero Scroll Indicator Fade
   ============================================ */
function initScrollIndicator() {
  const indicator = document.getElementById('scroll-indicator');
  if (!indicator) return;

  window.addEventListener('scroll', () => {
    const opacity = Math.max(0, 1 - window.scrollY / 160);
    indicator.style.opacity = opacity;
    indicator.style.pointerEvents = opacity < 0.1 ? 'none' : 'auto';
  }, { passive: true });
}

/* ============================================
   14. Gallery Lightbox
   ============================================ */
function initLightbox() {
  const lightbox   = document.getElementById('lightbox');
  const lightImg   = document.getElementById('lightbox-img');
  const caption    = document.getElementById('lightbox-caption');
  const closeBtn   = document.getElementById('lightbox-close');
  const prevBtn    = document.getElementById('lightbox-prev');
  const nextBtn    = document.getElementById('lightbox-next');
  const items      = document.querySelectorAll('#lightbox-gallery .gallery-item');

  if (!lightbox || !items.length) return;

  let current = 0;

  const images = Array.from(items).map(item => ({
    src:   item.querySelector('img').src,
    alt:   item.querySelector('img').alt,
    label: item.querySelector('.gallery-item-label')?.textContent || '',
  }));

  function show(index) {
    current = (index + images.length) % images.length;
    lightImg.src = images[current].src;
    lightImg.alt = images[current].alt;
    if (caption) caption.textContent = images[current].label;
    lightbox.classList.add('active');
    document.body.classList.add('menu-open');
    closeBtn.focus();
  }

  function hide() {
    lightbox.classList.remove('active');
    document.body.classList.remove('menu-open');
    if (current < items.length) items[current].focus();
  }

  items.forEach((item, i) => {
    item.setAttribute('tabindex', '0');
    item.addEventListener('click', () => show(i));
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(i); } });
  });

  closeBtn?.addEventListener('click', hide);
  prevBtn?.addEventListener('click', () => show(current - 1));
  nextBtn?.addEventListener('click', () => show(current + 1));

  lightbox.addEventListener('click', e => { if (e.target === lightbox) hide(); });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape')     hide();
    if (e.key === 'ArrowLeft')  show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  // Touch swipe support
  let touchX = 0;
  lightbox.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', e => {
    const delta = e.changedTouches[0].clientX - touchX;
    if (Math.abs(delta) > 50) show(current + (delta < 0 ? 1 : -1));
  }, { passive: true });
}
