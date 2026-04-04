/* ============================================================
   THE KAFFEE NATION — MAIN JS
   Core Functionality
   ============================================================ */

'use strict';

// ============================================================
// PRELOADER
// ============================================================
class Preloader {
  constructor() {
    this.el = document.getElementById('preloader');
    if (!this.el) return;
    this.init();
  }

  init() {
    // Check if already visited this session
    if (sessionStorage.getItem('kn_loaded')) {
      this.el.style.display = 'none';
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    setTimeout(() => this.hide(), 2500);
  }

  hide() {
    if (!this.el) return;
    this.el.classList.add('fade-out');
    document.body.style.overflow = '';
    sessionStorage.setItem('kn_loaded', '1');
    setTimeout(() => {
      if (this.el) this.el.style.display = 'none';
      // Trigger hero animations
      document.dispatchEvent(new CustomEvent('preloader:done'));
    }, 600);
  }
}

// ============================================================
// NAVBAR
// ============================================================
class Navbar {
  constructor() {
    this.navbar = document.querySelector('.navbar');
    if (!this.navbar) return;
    this.hamburger = document.querySelector('.hamburger');
    this.mobileMenu = document.querySelector('.mobile-menu');
    this.init();
  }

  init() {
    // Scroll behavior
    this.handleScroll();
    window.addEventListener('scroll', () => this.handleScroll(), { passive: true });

    // Hamburger toggle
    if (this.hamburger && this.mobileMenu) {
      this.hamburger.addEventListener('click', () => this.toggleMobileMenu());
    }

    // Close on overlay link click
    this.mobileMenu?.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => this.closeMobileMenu());
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (this.mobileMenu?.classList.contains('open') &&
          !this.mobileMenu.contains(e.target) &&
          !this.hamburger?.contains(e.target)) {
        this.closeMobileMenu();
      }
    });

    // Branch dropdown
    const branchBtn = document.querySelector('.branch-dropdown-btn');
    const branchDrop = document.querySelector('.branch-dropdown');
    if (branchBtn && branchDrop) {
      branchBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        branchDrop.classList.toggle('open');
      });
      document.addEventListener('click', () => branchDrop.classList.remove('open'));
    }

    // Active link detection
    this.setActiveLink();
  }

  handleScroll() {
    const scrolled = window.scrollY > 80;
    this.navbar.classList.toggle('scrolled', scrolled);
    this.navbar.classList.toggle('transparent', !scrolled);

    // On dark hero sections, keep text light
    const hero = document.querySelector('.hero, .branch-hero');
    if (hero) {
      const heroBottom = hero.getBoundingClientRect().bottom;
      this.navbar.classList.toggle('on-dark', heroBottom > 60 && !scrolled);
    }
  }

  toggleMobileMenu() {
    const isOpen = this.mobileMenu?.classList.contains('open');
    if (isOpen) {
      this.closeMobileMenu();
    } else {
      this.openMobileMenu();
    }
  }

  openMobileMenu() {
    this.mobileMenu?.classList.add('open');
    this.hamburger?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  closeMobileMenu() {
    this.mobileMenu?.classList.remove('open');
    this.hamburger?.classList.remove('open');
    document.body.style.overflow = '';
  }

  setActiveLink() {
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href && (currentPath.endsWith(href) || currentPath.includes(href.replace('.html', '')))) {
        link.classList.add('active');
      }
    });
  }
}

// ============================================================
// CUSTOM CURSOR
// ============================================================
class CustomCursor {
  constructor() {
    this.dot = document.querySelector('.cursor-dot');
    this.ring = document.querySelector('.cursor-ring');
    this.label = document.querySelector('.cursor-label');
    if (!this.dot || window.matchMedia('(max-width: 768px)').matches) return;
    this.x = 0; this.y = 0;
    this.ringX = 0; this.ringY = 0;
    this.init();
  }

  init() {
    document.addEventListener('mousemove', (e) => this.onMouseMove(e));
    document.addEventListener('mousedown', (e) => this.onClick(e));

    // Hover detection
    const hoverables = document.querySelectorAll('a, button, .branch-card, .menu-item-card, .bento-item, .specialty-card, .gallery-item');
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', () => this.onHoverEnter(el));
      el.addEventListener('mouseleave', () => this.onHoverLeave());
    });

    // Image hover
    document.querySelectorAll('img, .branch-card-bg, .gallery-item').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-image'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-image'));
    });

    this.animateCursor();
  }

  onMouseMove(e) {
    this.x = e.clientX;
    this.y = e.clientY;
    if (this.dot) {
      this.dot.style.left = `${this.x}px`;
      this.dot.style.top = `${this.y}px`;
    }
    if (this.label) {
      this.label.style.left = `${this.x}px`;
      this.label.style.top = `${this.y + 28}px`;
    }
  }

  animateCursor() {
    this.ringX += (this.x - this.ringX) * 0.12;
    this.ringY += (this.y - this.ringY) * 0.12;
    if (this.ring) {
      this.ring.style.left = `${this.ringX}px`;
      this.ring.style.top = `${this.ringY}px`;
    }
    requestAnimationFrame(() => this.animateCursor());
  }

  onHoverEnter(el) {
    document.body.classList.add('cursor-hover');
    const label = el.dataset.cursorLabel || 'Explore';
    if (this.label) this.label.textContent = label;
  }

  onHoverLeave() {
    document.body.classList.remove('cursor-hover');
    document.body.classList.remove('cursor-image');
  }

  onClick(e) {
    const ripple = document.createElement('div');
    ripple.className = 'cursor-click-ripple';
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 400);
  }
}

// ============================================================
// COOKIE CONSENT
// ============================================================
class CookieConsent {
  constructor() {
    this.banner = document.getElementById('cookieBanner');
    if (!this.banner) return;
    this.init();
  }

  init() {
    if (!localStorage.getItem('kn_cookie_consent')) {
      setTimeout(() => this.banner.classList.add('show'), 1500);
    }

    document.getElementById('cookieAccept')?.addEventListener('click', () => this.accept());
    document.getElementById('cookieManage')?.addEventListener('click', () => {
      alert('Manage preferences — full GDPR modal would appear here.');
    });
  }

  accept() {
    localStorage.setItem('kn_cookie_consent', 'accepted');
    this.banner.classList.remove('show');
  }
}

// ============================================================
// WHATSAPP BUTTON
// ============================================================
class WhatsAppButton {
  constructor() {
    this.btn = document.getElementById('whatsappBtn');
    if (!this.btn) return;
    // Branch-specific phone is set in HTML data attribute
    const phone = this.btn.dataset.phone || '918689847120';
    const branch = this.btn.dataset.branch || 'Kaffee Nation';
    const msg = encodeURIComponent(`Hi! I'd like to visit The Kaffee Nation (${branch}). Can you help me?`);
    this.btn.href = `https://wa.me/${phone}?text=${msg}`;
  }
}

// ============================================================
// OFFERS BANNER
// ============================================================
class OffersBanner {
  constructor() {
    this.banner = document.getElementById('offersBanner');
    this.closeBtn = document.querySelector('.offers-close');
    if (!this.banner) return;
    this.offers = [
      '🎉 Festival Special: Buy 2 Get 1 Free on all Mocktails this weekend!',
      '☕ Morning Rush: 20% off all coffees before 11 AM — Daily!',
      '🍩 Combo Deal: Any Cold Coffee + Garlic Bread = Just ₹199!',
      '🎂 Birthday Month: Free dessert on your special day — Show ID!'
    ];
    this.current = 0;
    this.init();
  }

  init() {
    this.update();
    setInterval(() => this.next(), 4000);
    this.closeBtn?.addEventListener('click', () => {
      this.banner.style.display = 'none';
    });
  }

  update() {
    const textEl = this.banner.querySelector('.offers-text');
    if (textEl) textEl.textContent = this.offers[this.current];
  }

  next() {
    this.current = (this.current + 1) % this.offers.length;
    this.update();
  }
}

// ============================================================
// STATS COUNTER
// ============================================================
class StatsCounter {
  constructor() {
    this.counters = document.querySelectorAll('[data-count]');
    if (!this.counters.length) return;
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target);
          this.observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    this.counters.forEach(counter => this.observer.observe(counter));
  }

  animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const update = () => {
      current = Math.min(current + step, target);
      el.textContent = this.formatNumber(Math.round(current), el.dataset.format || '');
      if (current < target) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  formatNumber(n, format) {
    if (format === 'k+') return `${Math.floor(n / 1000)}K+`;
    if (format === '+') return `${n}+`;
    return n.toString();
  }
}

// ============================================================
// LOYALTY STAMP CARD
// ============================================================
class StampCard {
  constructor() {
    this.stamps = document.querySelectorAll('.stamp');
    if (!this.stamps.length) return;
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateStamps();
          this.observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    const container = document.querySelector('.stamp-card');
    if (container) this.observer.observe(container);
  }

  animateStamps() {
    this.stamps.forEach((stamp, i) => {
      if (i < 9) {
        setTimeout(() => stamp.classList.add('filled'), i * 120);
      }
    });
  }
}

// ============================================================
// EMAIL CAPTURE MODAL
// ============================================================
class EmailModal {
  constructor() {
    this.modal = document.getElementById('emailModal');
    this.openBtns = document.querySelectorAll('[data-modal="email"]');
    this.closeBtn = document.querySelector('.modal-close');
    if (!this.modal) return;
    this.init();
  }

  init() {
    this.openBtns.forEach(btn => btn.addEventListener('click', () => this.open()));
    this.closeBtn?.addEventListener('click', () => this.close());
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) this.close();
    });

    document.getElementById('emailModalForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = e.target.querySelector('input[type="email"]')?.value;
      if (email) {
        const form = e.target;
        form.style.display = 'none';
        const success = document.getElementById('emailModalSuccess');
        if (success) success.style.display = 'flex';
        setTimeout(() => this.close(), 3000);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.close();
    });
  }

  open() {
    this.modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// ============================================================
// PAGE TRANSITIONS
// ============================================================
class PageTransitions {
  constructor() {
    this.curtain = document.querySelector('.page-curtain');
    if (!this.curtain) return;
    this.init();
  }

  init() {
    // Intercept branch card links
    document.querySelectorAll('[data-transition]').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')) return;
        e.preventDefault();
        this.navigate(href);
      });
    });
  }

  navigate(url) {
    if (this.curtain) {
      this.curtain.classList.add('entering');
      setTimeout(() => {
        window.location.href = url;
      }, 500);
    } else {
      window.location.href = url;
    }
  }
}

// ============================================================
// NEWSLETTER FORM
// ============================================================
class Newsletter {
  constructor() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      const btn = form.querySelector('button');
      if (input?.value) {
        btn.textContent = '✓ Subscribed!';
        btn.style.background = 'var(--color-success)';
        btn.style.color = 'white';
        input.value = '';
        input.placeholder = 'You\'re on the list!';
        setTimeout(() => {
          btn.textContent = 'Join the Club';
          btn.style.background = '';
          btn.style.color = '';
        }, 4000);
      }
    });
  }
}

// ============================================================
// BUTTON RIPPLE EFFECT
// ============================================================
function initRipples() {
  document.querySelectorAll('.btn, .btn-primary, .btn-secondary').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
      `;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  new Preloader();
  new Navbar();
  new CustomCursor();
  new CookieConsent();
  new WhatsAppButton();
  new OffersBanner();
  new StatsCounter();
  new StampCard();
  new EmailModal();
  new PageTransitions();
  new Newsletter();
  initRipples();
});
