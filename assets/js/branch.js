/* ============================================================
   THE KAFFEE NATION — BRANCH JS
   Branch Page Specific Functionality
   ============================================================ */

'use strict';

// ============================================================
// MENU GALLERY TABS
// ============================================================
class MenuGalleryTabs {
  constructor() {
    this.tabs = document.querySelectorAll('.menu-tab');
    this.grid = document.querySelector('.menu-gallery-grid');
    if (!this.tabs.length || !this.grid) return;
    this.init();
  }

  init() {
    this.tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        this.tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const category = tab.dataset.tab || 'all';
        this.filterItems(category);
      });
    });
    // Set first active
    if (this.tabs[0]) this.tabs[0].classList.add('active');
  }

  filterItems(category) {
    const items = this.grid.querySelectorAll('[data-menu-cat]');
    items.forEach((item, i) => {
      const show = category === 'all' || item.dataset.menuCat === category;
      item.style.transition = `opacity 0.3s ease ${i * 0.035}s, transform 0.3s ease ${i * 0.035}s`;
      if (show) {
        item.style.display = '';
        requestAnimationFrame(() => {
          item.style.opacity = '1';
          item.style.transform = 'none';
        });
      } else {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.88)';
        setTimeout(() => { item.style.display = 'none'; }, 350);
      }
    });
  }
}

// ============================================================
// GALLERY FILTER
// ============================================================
class GalleryFilter {
  constructor() {
    this.btns = document.querySelectorAll('.gallery-category-btn');
    this.masonry = document.querySelector('.gallery-masonry');
    if (!this.btns.length || !this.masonry) return;
    this.init();
  }

  init() {
    this.btns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.cat || 'all';
        this.filter(cat);
      });
    });
    if (this.btns[0]) this.btns[0].classList.add('active');
  }

  filter(cat) {
    const items = this.masonry.querySelectorAll('.gallery-item');
    items.forEach((item, i) => {
      const show = cat === 'all' || item.dataset.cat === cat;
      item.style.transition = `opacity 0.3s ease ${i * 0.04}s`;
      if (show) {
        item.style.display = '';
        setTimeout(() => item.style.opacity = '1', 10);
      } else {
        item.style.opacity = '0';
        setTimeout(() => item.style.display = 'none', 350);
      }
    });
  }
}

// ============================================================
// SPECIALTY HEART SAVE
// ============================================================
function initSpecialtyHearts() {
  const saved = JSON.parse(localStorage.getItem('kn_saved_items') || '[]');
  document.querySelectorAll('.specialty-heart').forEach(btn => {
    const id = btn.dataset.id || '';
    if (saved.includes(id)) {
      btn.classList.add('saved');
      btn.textContent = '♥';
    }
    btn.addEventListener('click', () => {
      const isSaved = btn.classList.toggle('saved');
      btn.textContent = isSaved ? '♥' : '♡';
      const idx = saved.indexOf(id);
      if (isSaved && idx === -1) saved.push(id);
      else if (!isSaved && idx !== -1) saved.splice(idx, 1);
      localStorage.setItem('kn_saved_items', JSON.stringify(saved));
    });
  });
}

// ============================================================
// BRANCH-SPECIFIC WHATSAPP
// ============================================================
function initBranchWhatsApp() {
  const btn = document.getElementById('whatsappBtn');
  if (!btn) return;
  const phone = btn.dataset.phone || '918689847120';
  const branch = btn.dataset.branch || 'The Kaffee Nation';
  const msg = encodeURIComponent(`Hi! I'd like to visit The Kaffee Nation – ${branch}. Can you help me?`);
  btn.href = `https://wa.me/${phone}?text=${msg}`;
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  new MenuGalleryTabs();
  new GalleryFilter();
  initSpecialtyHearts();
  initBranchWhatsApp();
});
