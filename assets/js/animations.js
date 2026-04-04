/* ============================================================
   THE KAFFEE NATION — ANIMATIONS JS
   Scroll Animations & Visual Effects
   ============================================================ */

'use strict';

// ============================================================
// SCROLL REVEAL (INTERSECTION OBSERVER)
// ============================================================
class ScrollReveal {
  constructor() {
    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('[data-animate]').forEach(el => {
      this.observer.observe(el);
    });
  }

  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay ? parseInt(el.dataset.delay) * 100 : 0;
        setTimeout(() => {
          el.classList.add('animated');
        }, delay);
        this.observer.unobserve(el);
      }
    });
  }
}

// ============================================================
// PARALLAX IMAGE EFFECT (mouse-follow)
// ============================================================
class MouseParallax {
  constructor() {
    this.containers = document.querySelectorAll('.parallax-container');
    if (!this.containers.length) return;
    if (window.matchMedia('(max-width: 768px)').matches) return;
    this.init();
  }

  init() {
    this.containers.forEach(container => {
      container.addEventListener('mousemove', (e) => this.onMove(e, container));
      container.addEventListener('mouseleave', () => this.onLeave(container));
    });
  }

  onMove(e, container) {
    const rect = container.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;

    container.querySelectorAll('.parallax-img').forEach((img, i) => {
      const factor = (i + 1) * 8;
      img.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
    });
  }

  onLeave(container) {
    container.querySelectorAll('.parallax-img').forEach(img => {
      img.style.transform = '';
      img.style.transition = 'transform 0.5s ease';
      setTimeout(() => img.style.transition = '', 500);
    });
  }
}

// ============================================================
// TESTIMONIAL SLIDER
// ============================================================
class TestimonialSlider {
  constructor() {
    this.container = document.querySelector('.testimonial-carousel');
    if (!this.container) return;
    this.track = this.container.querySelector('.testimonial-track');
    this.cards = this.container.querySelectorAll('.testimonial-card');
    this.prevBtn = document.getElementById('testimonialPrev');
    this.nextBtn = document.getElementById('testimonialNext');
    this.dots = document.querySelectorAll('.testimonial-dot');
    this.current = 0;
    this.autoInterval = null;
    this.cardsVisible = this.getCardsVisible();
    this.maxIndex = Math.max(0, this.cards.length - this.cardsVisible);

    if (!this.track || !this.cards.length) return;
    this.init();
  }

  getCardsVisible() {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  init() {
    this.prevBtn?.addEventListener('click', () => { this.prev(); this.resetAuto(); });
    this.nextBtn?.addEventListener('click', () => { this.next(); this.resetAuto(); });

    this.dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { this.goTo(i); this.resetAuto(); });
    });

    // Touch/swipe support
    let startX = 0;
    this.container.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    this.container.addEventListener('touchend', (e) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? this.next() : this.prev();
      }
    });

    window.addEventListener('resize', () => {
      this.cardsVisible = this.getCardsVisible();
      this.maxIndex = Math.max(0, this.cards.length - this.cardsVisible);
      this.goTo(0);
    });

    this.startAuto();
    this.updateDots();
  }

  startAuto() {
    this.autoInterval = setInterval(() => this.next(), 5000);
  }

  resetAuto() {
    clearInterval(this.autoInterval);
    this.startAuto();
  }

  next() {
    this.current = this.current >= this.maxIndex ? 0 : this.current + 1;
    this.update();
  }

  prev() {
    this.current = this.current <= 0 ? this.maxIndex : this.current - 1;
    this.update();
  }

  goTo(i) {
    this.current = Math.min(i, this.maxIndex);
    this.update();
  }

  update() {
    if (!this.cards.length) return;
    const cardWidth = this.cards[0].offsetWidth + 24; // gap
    this.track.style.transform = `translateX(-${this.current * cardWidth}px)`;
    this.updateDots();
  }

  updateDots() {
    this.dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === this.current);
    });
  }
}

// ============================================================
// MENU FILTER
// ============================================================
class MenuFilter {
  constructor() {
    this.container = document.querySelector('.menu-grid');
    this.pills = document.querySelectorAll('.filter-pill');
    if (!this.pills.length || !this.container) return;
    this.init();
  }

  init() {
    this.pills.forEach(pill => {
      pill.addEventListener('click', () => {
        this.pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const filter = pill.dataset.filter || 'all';
        this.filter(filter);
      });
    });
  }

  filter(category) {
    const items = this.container.querySelectorAll('[data-category]');
    items.forEach((item, i) => {
      const show = category === 'all' || item.dataset.category === category;
      item.style.transition = `opacity 0.3s ease ${i * 0.04}s, transform 0.3s ease ${i * 0.04}s`;
      if (show) {
        item.style.display = '';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'none';
        }, 10);
      } else {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.9)';
        setTimeout(() => item.style.display = 'none', 350);
      }
    });
  }
}

// ============================================================
// INSTAGRAM STRIP (auto-scroll)
// ============================================================
class InstaStrip {
  constructor() {
    this.strip = document.querySelector('.insta-strip');
    if (!this.strip) return;
    // Clone for infinite loop
    const clone = this.strip.cloneNode(true);
    this.strip.parentNode.appendChild(clone);
  }
}

// ============================================================
// SMOOTH SCROLL
// ============================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 80;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ============================================================
// LAZY LOAD IMAGES
// ============================================================
function initLazyImages() {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        const src = img.dataset.src;
        if (src) {
          img.src = src;
          img.removeAttribute('data-src');
          img.classList.add('loaded');
        }
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '200px 0px' });

  document.querySelectorAll('img[data-src]').forEach(img => {
    img.classList.add('img-blur-up');
    observer.observe(img);
  });
}

// ============================================================
// HERO TITLE WORD WRAP
// ============================================================
function initHeroTitle() {
  const title = document.querySelector('.hero-title[data-split]');
  if (!title) return;
  const text = title.textContent.trim();
  const words = text.split(' ');
  title.innerHTML = words.map(word =>
    `<span class="word"><span class="word-inner">${word}</span></span>`
  ).join(' ');
}

// ============================================================
// RATING BARS (branch pages)
// ============================================================
function initRatingBars() {
  const bars = document.querySelectorAll('.rating-bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const pct = bar.dataset.width || '0%';
        bar.style.width = pct;
        bar.classList.add('animated');
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

// ============================================================
// SPECIALTY SCROLL (drag to scroll)
// ============================================================
function initDragScroll() {
  document.querySelectorAll('.specialty-scroll-wrap').forEach(el => {
    let isDown = false;
    let startX;
    let scrollLeft;

    el.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
      el.style.cursor = 'grabbing';
    });

    ['mouseleave', 'mouseup'].forEach(evt => {
      el.addEventListener(evt, () => {
        isDown = false;
        el.style.cursor = 'grab';
      });
    });

    el.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      const walk = (x - startX) * 1.5;
      el.scrollLeft = scrollLeft - walk;
    });
  });
}

// ============================================================
// GETTING HERE TABS (branch pages)
// ============================================================
function initGettingHereTabs() {
  const tabs = document.querySelectorAll('.getting-here-tab');
  const contents = document.querySelectorAll('.getting-here-panel');
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.style.display = 'none');
      tab.classList.add('active');
      if (contents[i]) contents[i].style.display = 'block';
    });
  });
  // Set first active
  if (tabs[0]) tabs[0].classList.add('active');
  if (contents[0]) contents[0].style.display = 'block';
  if (contents[1]) contents[1].style.display = 'none';
  if (contents[2]) contents[2].style.display = 'none';
}

// ============================================================
// COPY ADDRESS BUTTON
// ============================================================
function initCopyAddress() {
  document.querySelectorAll('.copy-address-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.address || btn.closest('[data-address]')?.dataset.address || '';
      navigator.clipboard?.writeText(text).then(() => {
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => btn.textContent = original, 2000);
      });
    });
  });
}

// ============================================================
// GALLERY HEART (save to localStorage)
// ============================================================
function initGalleryHearts() {
  const saved = JSON.parse(localStorage.getItem('kn_saved_gallery') || '[]');

  document.querySelectorAll('.gallery-heart-btn').forEach(btn => {
    const id = btn.dataset.id || '';
    if (saved.includes(id)) btn.classList.add('saved');

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.classList.toggle('saved');
      const idx = saved.indexOf(id);
      if (idx === -1) saved.push(id);
      else saved.splice(idx, 1);
      localStorage.setItem('kn_saved_gallery', JSON.stringify(saved));
    });
  });
}

// ============================================================
// REVIEW READ MORE
// ============================================================
function initReviewExpand() {
  document.querySelectorAll('.review-read-more').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.previousElementSibling;
      if (text) {
        text.classList.toggle('truncated');
        btn.textContent = text.classList.contains('truncated') ? 'Read more' : 'Read less';
      }
    });
  });
}

// ============================================================
// SECTION TITLE ANIMATION (letter-spacing collapse)
// ============================================================
function initSectionTitles() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'letterCollapse 0.6s ease forwards';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.section-title[data-letteranim]').forEach(el => {
    el.style.opacity = '0';
    el.style.letterSpacing = '0.4em';
    observer.observe(el);
  });
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  new ScrollReveal();
  new MouseParallax();
  new TestimonialSlider();
  new MenuFilter();
  new InstaStrip();
  initHeroTitle();
  initSmoothScroll();
  initLazyImages();
  initRatingBars();
  initDragScroll();
  initGettingHereTabs();
  initCopyAddress();
  initGalleryHearts();
  initReviewExpand();
  initSectionTitles();
});
